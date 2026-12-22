
import { promisify } from "node:util";
import { hashPassword } from "./hashPassword.js";
import { scrypt, timingSafeEqual } from "node:crypto";

const scryptAsync = promisify(scrypt);

export const verifyPassword = async (password: string, storedHash: string): Promise<boolean> => {
  const [storedSalt, originalHash] = storedHash.split(":");
  
  // Make sure both vlalues exist
  if (!storedSalt || !originalHash) {
    return false;
  }

  // Derive a new hash of the inputed password and storedSalt
  const scryptedPassword = await scryptAsync(password, storedSalt, 64) as Buffer;

  // Convert the originalHash into a buffer
  const bufferedOriginalHash = Buffer.from(originalHash, "hex");
  
  return timingSafeEqual(scryptedPassword, bufferedOriginalHash);
};