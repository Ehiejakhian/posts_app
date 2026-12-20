
import "dotenv/config";
import pool from "../config/db_pool.js";

export const getAllPosts = async () => {

  try {
    const result = await pool.query(`
      SELECT 
        id,
        user_id,
        author_name AS author,
        title,
        excerpt,
        body,
        category,
        created_at
      FROM posts
      ORDER BY created_at DESC;
    `);
    
    return result.rows;
  } catch (err) {
    console.error("Post retrieval gone wrong: ", err);
    throw err;
  }
};

export const getPostById = async (id: string) => {
  try {
    const result = await pool.query(`
      SELECT * FROM posts
      WHERE id = $1
    `, [id]);

    return result.rows[0] ?? null;
  } catch (err) {
    console.error("Post retrieval failed: ", err);
    throw err;
  }
};
