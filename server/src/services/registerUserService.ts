

import pool from "../config/db_pool.js";
import { hashPassword } from "../util/hashPassword.js";

type RegisterUserProps = {
  username: string;
  email: string;
  password: string;
};

export const registerUser = async (userData: RegisterUserProps) => {
  try {
    // Hash the password before storing it
    const passwordHash = await hashPassword(userData.password);

    // Insert the new user into the database
    const result = await pool.query(
      `
        INSERT INTO users (username, email, password_hash)
        VALUES ($1, $2, $3)
        RETURNING id, username, email, created_at;
      `,
      [
        userData.username,
        userData.email,
        passwordHash
      ]
    );

    // Return the newly registered user's details
    return result.rows[0];

  } catch (err) {
    console.error("User registration failed:", err);
    throw err;
  }
};

