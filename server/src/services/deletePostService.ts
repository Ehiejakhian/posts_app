

import pool from "../config/db_pool.js";

export const deletePost = async (postId: string, userId: string) => {
  try {
    const deletedPost = await pool.query(`
      DELETE FROM posts
      WHERE id = $id AND user_id = $2
      RETURNING *;
    `, [postId, userId]);

    return deletedPost.rows[0] ?? null;

  } catch (err) {
    console.error("Post Deletion failed: ", err);
    throw err;
  }
};