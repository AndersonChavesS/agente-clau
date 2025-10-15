import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = { error?: string };

// Stubbbed handler: the app uses /api/stackspot_chat.ts for the real proxy.
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  res.status(404).json({ error: "Use /api/stackspot_chat for the AI proxy" });
}
