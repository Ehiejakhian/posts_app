


import type { IncomingMessage, ServerResponse } from "node:http";
import { sendResponse } from "../util/sendResponse.js";
import { deletePost } from "../services/deletePostService.js";

export const handleDeletePost = async (res: ServerResponse, postId: string, userId: string) => {
  try {
    
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidRegex.test(postId)) {
      sendResponse(res, 400, "application/json", {
        message: "Invalid post ID",
      });
      return;
    }

    const postStatus = await deletePost(postId, userId);

    //Post may not be found by the query
    if (!postStatus) {
      sendResponse(res, 404, "application/json", {
        message: "Post not found",
      })
      return;
    }

    sendResponse(res, 200, "application/json", {
      message: "Post deleted sucessfully",
      post: postStatus,
    });
    
  } catch (err) {
    sendResponse(res, 500, "application/json", {
      message: "Server error deleting post."
    });
  }
};