
import type { ServerResponse } from "node:http";

type ResponseProps = (
  res: ServerResponse,
  statusCode: number,
  res_type: string,
  payload: object,
) => void;

export const sendResponse: ResponseProps = (res, statusCode, res_type, payload) => {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', res_type);
  res.end(JSON.stringify(payload));
}