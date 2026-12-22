
import pool from "../config/db_pool.js";
import { verifyPassword } from "../util/verifyPassword.js";

type UserDataProps = {
  identifier: string,
  password: string
};

export const loginUser = async (userData: UserDataProps) => {
  
  try {
    const queryResult = (await pool.query(`
      SELECT id, username, email,  password_hash, created_at FROM users
      WHERE (username = $1 OR email = $1);
    `, [userData.identifier])).rows[0];

    if (!queryResult) {
      // No such user
      return null;
    }
  
    // Here user password verification.
    const isPasswordSame = await verifyPassword(
      userData.password,
      queryResult.password_hash
    );

    if (!isPasswordSame) {
      return null;
    }

    return {
      id: queryResult.id,
      username: queryResult.username,
      email: queryResult.email,
      created_at:  queryResult.created_at,
    };

  } catch (err) {
    console.error("Error Retrieving user Info");
    throw err;
  }
};