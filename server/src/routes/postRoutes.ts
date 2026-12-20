
import type { IncomingMessage, ServerResponse } from "node:http";
import { handleGetAllPosts, handleGetPostById } from "../controllers/getPostController.js";
import { sendResponse } from "../util/sendResponse.js";
import { handleCreateNewPost } from "../controllers/createPostController.js";

export const postRoutes = (req: IncomingMessage, res: ServerResponse) => {

  const req_obj = new URL(req.url ?? "/", `http://${req.headers.host}`);
  const { pathname } = req_obj;

  
  if (req.method === "GET" && req_obj.pathname == "/api/posts" ) {
    handleGetAllPosts(req, res);
    return;
  }

  const postMatch = pathname.match(/^\/api\/posts\/([^/]+)$/);
  if (req.method === "GET" && postMatch) {
    handleGetPostById(req, res, postMatch[1] ?? "");
    return;
  }

  if (req.method === "POST" && req_obj.pathname === "/api/create-post") {
    handleCreateNewPost(req, res);
    return;
  }


  sendResponse(res, 404, "application/json", {
    message: "Route not found"
  });
};