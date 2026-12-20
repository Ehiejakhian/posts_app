
import type { IncomingMessage } from "node:http";

export const readRequestBody = async (req: IncomingMessage): Promise<unknown> => {
  const chunks: Buffer[] = [];

  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const rawData = Buffer.concat(chunks).toString("utf-8");

  if (!rawData.trim()) {
    throw new SyntaxError("Request body is empty");
  }

  return JSON.parse(rawData);
};