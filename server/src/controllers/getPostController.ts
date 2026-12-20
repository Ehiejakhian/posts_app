

import type { IncomingMessage, ServerResponse } from "node:http";
import { getAllPosts, getPostById } from "../services/getPostService.js";
import { sendResponse } from "../util/sendResponse.js";

type GetAllProps = (
  req: IncomingMessage,
  res: ServerResponse,
) => Promise<void>;

export const handleGetAllPosts: GetAllProps = async (req, res) => {
  try {
    const posts = await getAllPosts();

    sendResponse(res, 200, "application/json", {
      url: `GET ${req.url}`,
      posts,
    });

  } catch (err) {
    console.error("Error at handleGetAllPosts:", err);

    sendResponse(res, 500, "application/json", {
      message: "Failed to retrieve posts",
    });
  }
};

export const handleGetPostById = async (req: IncomingMessage, res: ServerResponse, id: string) => {
  try {
    const post = await getPostById(id);

    if (!post) {
      sendResponse(res, 404, "application/json", {
        message: "Post not found",
      });
      return;
    }

    sendResponse(res, 200, "application/json", {
      url: `GET ${req.url}`,
      post
    });
  } catch (err) {
    console.error("Error retrieving post: ", err);
    sendResponse(res, 500, "application/json", {
      message: "Failed to retrieve post",
    });
  }
};

