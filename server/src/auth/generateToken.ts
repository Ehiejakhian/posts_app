


import jwt from "jsonwebtoken";

export const generateToken = (userId: string): string => {
  // Retrieve the JWT signing secret from environment variables
  const secret = process.env.JWT_SECRET;

  // Prevent token generation if the secret is missing
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  // Sign the user's ID into a JWT with a one-hour expiration
  const token = jwt.sign(
    { sub: userId },
    secret,
    { expiresIn: "1h", algorithm: "HS256" }
  );

  return token;
};
