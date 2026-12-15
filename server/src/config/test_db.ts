
import pool from "./db_pool.js";

export default async function test_db_connection() {
  try {
    let response = await pool.query("SELECT now()");

    // I believe I need to check a response.certainMethod here
    console.log(`QUERY SUCESSFUL: ${response}`);
  } catch (err) {
    console.error("ERROR SUBMITING QUERY: ", err);
  }
}