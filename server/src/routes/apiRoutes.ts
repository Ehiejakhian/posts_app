
import type { IncomingMessage, ServerResponse } from "node:http";
import { handleGetAllPosts, handleGetPostById } from "../controllers/getPostController.js";
import { sendResponse } from "../util/sendResponse.js";
import { handleCreateNewPost } from "../controllers/createPostController.js";
import { handleUserRegistration } from "../controllers/registerUserController.js";
import { handleUserLogin } from "../controllers/loginUserController.js";
import { authenticateRequest } from "../auth/authMiddleware.js";
import { handleDeletePost } from "../controllers/deletePostController.js";
import { handleUpdatePost } from "../controllers/updatePostController.js";

export const apiRoutes = (req: IncomingMessage, res: ServerResponse) => {

  const req_obj = new URL(req.url ?? "/", `http://${req.headers.host}`);
  const { pathname } = req_obj;

  /* ------------ GET routes ------------- */
  if (req.method === "GET" && req_obj.pathname === "/api/posts" ) {
    handleGetAllPosts(req, res);
    return;
  }

  const postMatch = pathname.match(/^\/api\/posts\/([^/]+)$/);
  if (req.method === "GET" && postMatch) {
    handleGetPostById(req, res, postMatch[1] ?? "");
    return;
  }


  /* ------------ POST routes ------------ */
  if (req.method === "POST" && req_obj.pathname === "/api/create-post") {
    const userId = authenticateRequest(req, res);

    if (!userId) return;
    
    handleCreateNewPost(req, res, userId);
    return;
  }

  if (req.method === "POST" && req_obj.pathname === "/api/auth/register") {
    handleUserRegistration(req, res);
    return;
  }

  if (req.method === "POST" && req.url === "/api/auth/login") {
    handleUserLogin(req, res);
    return;
  }

  /* ----------- DELETE routes ------------ */
  if (req.method === "DELETE" && postMatch) {
    const userId = authenticateRequest(req, res);

    if (!userId) return;

    // Note doesn't use "req"
    handleDeletePost(res, postMatch[1] ?? "", userId);
    return;
  }
  
  /* ----------- PATCH routes ------------ */
  if (req.method === "PATCH" && postMatch) {
    const userId = authenticateRequest(req, res);

    if (!userId) return;

    // Note doesn't use "req"
    handleUpdatePost(req, res, postMatch[1] ?? "", userId);
    return;
  }

  sendResponse(res, 404, "application/json", {
    message: "Route not found"
  });
};