
import "dotenv/config";
import http from "node:http";
import test_db_connection from "./config/test_db.js";
import { apiRoutes } from "./routes/apiRoutes.js";

const server = http.createServer((req, res) => {
  apiRoutes(req, res);
});

async function startServer() {
  try {
    await test_db_connection();
    // await setup_db();
    server.listen(8000, "127.0.0.1", () => {
      console.log("Server running at http://127.0.0.1:8000");
    });
  } catch (err) {
    console.error(`Failed to start server`, err);
    process.exit(1);
  }
}

startServer();

