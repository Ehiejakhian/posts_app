
import pool from "./db_pool.js";

export default async function test_db_connection() {
  try {
    let response = await pool.query("SELECT now()");

    console.log(`QUERY SUCESSFUL: ${response.rows[0]}`);
  } catch (err) {
    console.error("ERROR SUBMITING QUERY: ", err);
  }
}