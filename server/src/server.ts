
import http from "node:http";

const server = http.createServer(async (req, res) => {
  let req_obj = new URL(req, `https://${req.headers.host}`);

  console.log(req.url, req_obj);
});

function startServer() {

  server.listen(8000, () => console.log("Server Up and Running"));
}

// startServer();

