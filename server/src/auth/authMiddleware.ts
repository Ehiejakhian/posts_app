

import type { IncomingMessage, ServerResponse } from "node:http";
import { verifyToken } from "./verifyToken.js";
import { sendResponse } from "../util/sendResponse.js";

export const authenticateRequest = (
  req: IncomingMessage,
  res: ServerResponse
): string | null => {
  // Retrieve the Authorization header
  const authHeader = req.headers.authorization;

  // Check whether the header contains a Bearer token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    sendResponse(res, 401, "application/json", {
      message: "Authentication required",
    });

    return null;
  }

  // Extract the actual token from the header
  const token = authHeader.slice(7).trim();

  if (!token) {
    sendResponse(res, 401, "application/json", {
      message: "Invalid authentication token",
    });

    return null;
  }

  try {
    // Verify the token and retrieve the user's ID
    const userId = verifyToken(token); // Returns null or a string

    if (!userId) {
      sendResponse(res, 401, "application/json", {
        message: "Invalid or expired token",
      });

      return null;
    }

    return userId;

  } catch (err) {
    // This could indicate a server configuration problem
    console.error("Authentication error:", err);

    sendResponse(res, 500, "application/json", {
      message: "Internal server error",
    });

    return null;
  }
};