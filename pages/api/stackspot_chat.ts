import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = { reply?: string; error?: string; language?: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") return res.status(405).end();
  const body = req.body || {};
  const message = typeof body.message === "string" ? body.message : "";
  const language = body.language === "en" ? "en" : "pt"; // default to pt

  const CLIENT_ID = process.env.STACKSPOT_CLIENT_ID;
  const CLIENT_SECRET = process.env.STACKSPOT_CLIENT_SECRET;
  const REALM = process.env.STACKSPOT_REALM || "stackspot-freemium";
  // Default to the agent id seen in the user's example if env not set
  const AGENT_ID = process.env.STACKSPOT_AGENT_ID || "01K7JGSXKRD7P1JTB6YX2659HB";
  const IDM_URL = process.env.STACKSPOT_IDM_URL || "https://idm.stackspot.com";
  const CHAT_BASE =
    process.env.STACKSPOT_CHAT_URL ||
    "https://genai-inference-app.stackspot.com";

  if (!CLIENT_ID || !CLIENT_SECRET || !AGENT_ID) {
    return res.status(500).json({
      error: "STACKSPOT client credentials or AGENT_ID not configured",
    });
  }

  try {
    const tokenResp = await fetch(`${IDM_URL}/${REALM}/oidc/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
      }),
    });

    if (!tokenResp.ok) {
      const t = await tokenResp.text();
      console.error("IdM token error", tokenResp.status, t);
      return res.status(502).json({ error: "Failed to obtain JWT from IdM" });
    }

    const tokenJson = await tokenResp.json();
    const jwt = tokenJson.access_token;
    if (!jwt)
      return res.status(502).json({ error: "IdM did not return access_token" });

  const chatUrl = `${CHAT_BASE}/v1/agent/${AGENT_ID}/chat`;
  const streaming = !!body.streaming;
    // If a language is requested, add a brief instruction so the agent replies
    // in the correct language. Also ask the agent to start its answer with a
    // language tag on its own line like: [lang:en] or [lang:pt]
    const langInstruction =
      language === "en"
        ? "Please answer the user in English. Start your response with the tag [lang:en] on its own line, followed by the content. Example:\n\n[lang:en]\nYour answer here."
        : "Por favor, responda o usuário em Português. Comece sua resposta com a tag [lang:pt] em uma linha separada, seguida do conteúdo. Exemplo:\n\n[lang:pt]\nSua resposta aqui.";

    const userPrompt = `${langInstruction}\n\n${message}`;

    const chatResp = await fetch(chatUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify({
        streaming,
        user_prompt: userPrompt,
        stackspot_knowledge: false,
        return_ks_in_response: true,
      }),
    });

    if (!chatResp.ok) {
      const t = await chatResp.text();
      console.error("Agent chat error", chatResp.status, t);
      return res
        .status(502)
        .json({ error: "Upstream error from StackSpot agent" });
    }

    // If streaming requested, proxy chunks to the client
    if (streaming) {
      // Set SSE-like headers so the browser keeps the connection open
      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.status(200);

      const upstreamBody: any = (chatResp as any).body;

      try {
        // If upstream exposes a NodeJS stream, pipe it directly
        if (upstreamBody && typeof upstreamBody.pipe === "function") {
          upstreamBody.pipe(res as any);
          return;
        }

        // Otherwise treat as a WHATWG ReadableStream
        if (upstreamBody && typeof upstreamBody.getReader === "function") {
          const reader = upstreamBody.getReader();
          const decoder = new TextDecoder();
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value);
            // write raw chunk to the HTTP response
            res.write(chunk);
          }
          res.end();
          return;
        }

        // Fallback: read full text and send it
        const text = await chatResp.text();
        res.write(text);
        res.end();
        return;
      } catch (err: any) {
        console.error("Error proxying streaming response", err?.message || err);
        try {
          res.end();
        } catch (e) {}
        return;
      }
    }

    // Non-streaming: parse JSON like before
    const chatJson = await chatResp.json();
    let reply = "";
    if (typeof chatJson === "string") reply = chatJson;
    else if (chatJson.message && typeof chatJson.message === "string")
      reply = chatJson.message;
    else if (chatJson.output && typeof chatJson.output === "string")
      reply = chatJson.output;
    else if (chatJson.reply && typeof chatJson.reply === "string")
      reply = chatJson.reply;
    else if (
      chatJson.choices &&
      Array.isArray(chatJson.choices) &&
      chatJson.choices[0]?.text
    )
      reply = chatJson.choices[0].text;
    else if (
      chatJson.data &&
      typeof chatJson.data === "object" &&
      typeof chatJson.data.message === "string"
    )
      reply = chatJson.data.message;
    else reply = JSON.stringify(chatJson);

    // Try to extract a leading [lang:xx] tag from the reply (if present).
    // If found, remove it from the returned text and include `language` in
    // the response so the frontend can display a badge or rely on it.
    let detectedLanguage: string | null = null;
    try {
      const m = reply?.trim().match(/^\[lang:([a-z]{2})\]\s*\n?/i);
      if (m) {
        detectedLanguage = m[1].toLowerCase();
        // remove the tag from the reply text
        reply = reply.replace(m[0], "").trim();
      }
    } catch (e) {
      // ignore parsing errors
    }

    return res
      .status(200)
      .json({ reply, language: detectedLanguage || language });
  } catch (err: any) {
    console.error("StackSpot chat proxy error", err?.message || err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
