
import type { IncomingMessage, ServerResponse } from "node:http";
import { readRequestBody } from "../util/readRequestBody.js";
import { sendResponse } from "../util/sendResponse.js";
import { loginUser } from "../services/loginUserService.js";
import { generateToken } from "../auth/generateToken.js";


export const handleUserLogin = async (req: IncomingMessage, res: ServerResponse) => {
  try {
    const requestBody = await readRequestBody(req);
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

    // Extract the Login credentials
    const { identifier, password } =
      requestBody as Record<string, unknown>;

    // Validate required fields
    if (
      typeof identifier !== "string" ||
      !identifier.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      sendResponse(res, 400, "application/json", {
        message: "A valid Identifier(username or email) and password are required",
      });
      return;
    }

    // Prepare the user info
    const authenticatedUser = await loginUser({
      identifier: identifier.trim(),
      password,
    });

    if (authenticatedUser === null) {
      sendResponse(res, 401, "application/json", {
        message: "Unauthorised signin details",
      })
      return;
    }

    // Generate an authentication token for the logged-in user
    const token = generateToken(authenticatedUser.id);

    // Send the newly created user's details
    sendResponse(res, 200, "application/json", {
      message: "User login Successful",
      user: authenticatedUser,
      token,
    });
    
  } catch (err) {
    console.error("User Login failed: ", err);

    let statusCode = err instanceof SyntaxError ? 400 : 500;
    sendResponse(res, statusCode, "application/json", {
      message: statusCode === 400 ? "Syntax Error. Check login details" : "User Login server failure",
    });
  }
};