

import jwt from "jsonwebtoken";

export const verifyToken = (token: string): string | null => {
  // Retrieve the secret used to sign our tokens
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  try {
    // Verify the token's signature and expiration
    const decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"],
    });

    // Make sure the decoded token contains a valid user ID
    if (typeof decoded === "string" || typeof decoded.sub !== "string") {
      return null;
    }

    // Return the authenticated user's ID
    return decoded.sub;

  } catch (err) {
    // Invalid, expired or tampered tokens are rejected
    return null;
  }
};
