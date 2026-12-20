
import type { IncomingMessage, ServerResponse } from "node:http";
import { readRequestBody } from "../util/readRequestBody.js";
import { sendResponse } from "../util/sendResponse.js";
import { createPost } from "../services/createPostService.js";

export const handleCreateNewPost = async (req: IncomingMessage, res: ServerResponse) => {
  try {
    // Gather the request packets
    const completeBody = await readRequestBody(req);

    // Is completeBody an object?
    if (
      typeof completeBody !== "object" ||
      completeBody === null ||
      Array.isArray(completeBody)
    ) {
      sendResponse(res, 400, "application/json", {
        message: "Invalid request body",
      })
      return;
    }

    const { title, body, excerpt, category } = completeBody as Record<string, unknown>;

    // Field validation
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof body !== "string" ||
      !body.trim()
    ) {
      sendResponse(res, 400, "application/json", {
        message: "Title and body are required",
      });
      return;
    };

    // Excerpt and Category validation
    if (
      (typeof excerpt !== "string" && excerpt !== null && excerpt !== undefined) ||
      (typeof category !== "string" && category !== null && category !== undefined)
    ) {
      sendResponse(res, 400, "application/json", {
        message: "Excerpt and Category must be fields",
      });
      return;
    }

    const createdPost = await createPost({
      title: title.trim(),
      // is excerpt a string but of type unknown, use the trim() method to convert and clean it. or else set to a database accepted type, null
      excerpt: typeof excerpt === "string" ? excerpt.trim() || null: null,
      body: body.trim(),
      category: typeof category === "string" ? category.trim() || null: null,
    });

    if (!createdPost) {
      sendResponse(res, 404, "application/json", {
        message: "Author not found",
      });
      return;
    }

    console.log(createdPost);

    res.setHeader("Location", `/api/posts${createdPost.id}`);
    sendResponse(res, 201, "application/json", {
      message: "Post created sucessfully!",
      post: createdPost,
    });
    
  } catch (err) {
    const statusCode = err instanceof SyntaxError ? 400 : 500;

    sendResponse(res, statusCode, "application/json", {
      message: statusCode === 400
        ? "Invalid JSON request body"
        : "Create post request failed"
    });
  }
};