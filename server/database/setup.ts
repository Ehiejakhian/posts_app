
import path from "node:path";
import { readFile } from "node:fs/promises";
import pool from "../src/config/db_pool.js";

const __dirname = import.meta.dirname

export async function setup_db() {
  const __sqlfilename = path.join(__dirname, 'schema.sql');
  try {
    const sql_data = await readFile(__sqlfilename, 'utf-8');
    const response = await pool.query(sql_data);
    console.log(response);
  } catch (err) {
    console.log(err);
    throw err;
    // Continue from here.
  }
}