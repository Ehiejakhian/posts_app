
import type { ServerResponse } from "node:http";

type ResponseProps = (
  res: ServerResponse,
  res_type: string,
  payload: object,
) => void;

export const sendResponse: ResponseProps  = (res, res_type, payload) => {
  res.setHeader('Content-Type', "application/json");
  res.end(JSON.stringify(payload));
}