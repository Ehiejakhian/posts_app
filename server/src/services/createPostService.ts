

import pool from "../config/db_pool.js";

type CreatePostProps = {
  userId: string,
  title: string;
  excerpt: string | null;
  body: string;
  category: string | null;
};

export const createPost = async (postData: CreatePostProps) => {
  try {
    // Check if user exists
    const userResult = await pool.query(`
      SELECT id, username FROM users
      WHERE id = $1;
    `, [postData.userId]);

    const author = userResult.rows[0];

    // What if user doesn't exist?
    if (!author) {
      return null;
    }

    const insertResponse = await pool.query(`
      INSERT INTO posts (
        user_id,
        author_name,
        title,
        excerpt,
        body,
        category
      ) VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `, [author.id, author.username, postData.title, postData.excerpt, postData.body, postData.category]);

    return insertResponse.rows[0];

  } catch (err) {
    console.error("Post creation failed:", err);
    throw err;
  }
};