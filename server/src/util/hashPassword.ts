
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

// Convert scrypt's callback-based API into a Promise-based function
const scryptAsync = promisify(scrypt);

export const hashPassword = async (password: string): Promise<string> => {
  // Generate a random 16-byte salt and convert it to hexadecimal
  const salt = randomBytes(16).toString("hex");

  // Derive a 64-byte hash from the password and salt
  const derivedKey = await scryptAsync(password, salt, 64) as Buffer;

  // Store both the salt and derived hash so we can verify the password during login
  return `${salt}:${derivedKey.toString("hex")}`;
};
