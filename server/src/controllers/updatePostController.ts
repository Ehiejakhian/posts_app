
import type { IncomingMessage, ServerResponse } from "node:http";
import { sendResponse } from "../util/sendResponse.js";
import { readRequestBody } from "../util/readRequestBody.js";
import { updatePost } from "../services/updatePostService.js";

export const handleUpdatePost = async (
  req: IncomingMessage,
  res: ServerResponse,
  postId: string,
  userId: string
) => {
  try {
    const completeBody = await readRequestBody(req);

    if (
      typeof completeBody !== "object" ||
      completeBody === null ||
      Array.isArray(completeBody)
    ) {
      sendResponse(res, 400, "application/json", {
        message: "Invalid request body",
      });
      return;
    }

    const { title, body, excerpt, category } =
      completeBody as Record<string, unknown>;

    // We'll collect only the fields the user wants to update.
    const updates: {
      title?: string;
      body?: string;
      excerpt?: string | null;
      category?: string | null;
    } = {};

    // Validate title, if supplied
    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        sendResponse(res, 400, "application/json", {
          message: "Invalid title",
        });
        return;
      }

      updates.title = title.trim();
    }

    // Validate body, if supplied
    if (body !== undefined) {
      if (typeof body !== "string" || !body.trim()) {
        sendResponse(res, 400, "application/json", {
          message: "Invalid body",
        });
        return;
      }

      updates.body = body.trim();
    }

    // Validate excerpt, if supplied
    if (excerpt !== undefined) {
      if (excerpt !== null && typeof excerpt !== "string") {
        sendResponse(res, 400, "application/json", {
          message: "Invalid excerpt",
        });
        return;
      }

      updates.excerpt =
        typeof excerpt === "string" ? excerpt.trim() || null : null;
    }

    // Validate category, if supplied
    if (category !== undefined) {
      if (category !== null && typeof category !== "string") {
        sendResponse(res, 400, "application/json", {
          message: "Invalid category",
        });
        return;
      }

      updates.category =
        typeof category === "string" ? category.trim() || null : null;
    }

    // Make sure at least one field was supplied
    if (Object.keys(updates).length === 0) {
      sendResponse(res, 400, "application/json", {
        message: "Provide at least one field to update",
      });
      return;
    }

    const updatedPost = await updatePost({
      ...updates,
      postId,
      userId,
    });

    if (!updatedPost) {
      sendResponse(res, 404, "application/json", {
        message: "Post not found",
      });
      return;
    }

    sendResponse(res, 200, "application/json", {
      message: "Post successfully updated",
      post: updatedPost,
    });

  } catch (err) {
    const statusCode = err instanceof SyntaxError ? 400 : 500;

    console.error("Server error updating post:", err);

    sendResponse(res, statusCode, "application/json", {
      message: statusCode === 400
        ? "Invalid JSON request body"
        : "Server error updating post",
    });
  }
};
