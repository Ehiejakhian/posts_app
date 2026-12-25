
import pool from "../config/db_pool.js";

type PostDataProps = {
  title?: string;
  body?: string;
  excerpt?: string | null;
  category?: string | null;
  userId: string;
  postId: string;
};

export const updatePost = async (postData: PostDataProps) => {
  try {
    const updatedPost = await pool.query(`
      UPDATE posts
      SET
        title = CASE WHEN $1 THEN $2 ELSE title END,
        body = CASE WHEN $3 THEN $4 ELSE body END,
        excerpt = CASE WHEN $5 THEN $6 ELSE excerpt END,
        category = CASE WHEN $7 THEN $8 ELSE category END
      WHERE id = $9 AND user_id = $10
      RETURNING *;
    `, [
      postData.title !== undefined,
      postData.title ?? null,

      postData.body !== undefined,
      postData.body ?? null,

      postData.excerpt !== undefined,
      postData.excerpt ?? null,

      postData.category !== undefined,
      postData.category ?? null,

      postData.postId,
      postData.userId,
    ]);

    return updatedPost.rows[0] ?? null;

  } catch (err) {
    console.error("Error updating post:", err);
    throw err;
  }
};
