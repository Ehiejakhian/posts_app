
import "dotenv/config";
import http from "node:http";
import test_db_connection from "./config/test_db.js";
import { sendResponse } from "./util/sendResponse.js";
import { setup_db } from "../database/setup.js";

const server = http.createServer(async (req, res) => {
  let req_obj = new URL(req.url ?? "/", `http://${req.headers.host}`);

  sendResponse(res, 200, "application/json", { message: 'MonoJournal is running' });
});

async function startServer() {
  try {
    await test_db_connection();
    await setup_db();
    server.listen(8000, "127.0.0.1", () => {
      console.log("Server running at http://127.0.0.1:8000");
    });
  } catch (err) {
    console.error(`Failed to start server`, err);
    process.exit(1);
  }
}

startServer();

