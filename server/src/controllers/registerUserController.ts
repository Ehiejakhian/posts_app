
//////// Retype all this code by yourself. This is where you stipped

import type { IncomingMessage, ServerResponse } from "node:http";
import { readRequestBody } from "../util/readRequestBody.js";
import { sendResponse } from "../util/sendResponse.js";
import { registerUser } from "../services/registerUserService.js";

export const handleUserRegistration = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  try {
    // Read and parse the incoming request body
    const requestBody = await readRequestBody(req);

    // Make sure the request body is a valid object
    if (
      typeof requestBody !== "object" ||
      requestBody === null ||
      Array.isArray(requestBody)
    ) {
      sendResponse(res, 400, "application/json", {
        message: "Invalid request body",
      });
      return;
    }

    // Extract the registration fields
    const { username, email, password } =
      requestBody as Record<string, unknown>;

    // Validate required fields
    if (
      typeof username !== "string" ||
      !username.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      sendResponse(res, 400, "application/json", {
        message: "Username, email and password are required",
      });
      return;
    }

    // Apply basic password length validation
    if (password.length < 8) {
      sendResponse(res, 400, "application/json", {
        message: "Password must contain at least 8 characters",
      });
      return;
    }

    // Prepare and register the user
    const newUser = await registerUser({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    // Send the newly created user's details
    sendResponse(res, 201, "application/json", {
      message: "Account created successfully!",
      user: newUser,
    });

  } catch (err) {
    console.error("Registration controller error:", err);

    // PostgreSQL error code 23505 means a UNIQUE constraint was violated
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      err.code === "23505"
    ) {
      sendResponse(res, 409, "application/json", {
        message: "Username or email already exists",
      });
      return;
    }

    // Invalid JSON syntax should produce a 400 response
    const statusCode = err instanceof SyntaxError ? 400 : 500;

    sendResponse(res, statusCode, "application/json", {
      message: statusCode === 400
        ? "Invalid JSON request body"
        : "Registration failed",
    });
  }
};
