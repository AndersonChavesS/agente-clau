// Simple test script to validate StackSpot IdM token exchange and chat call
// Usage (Windows cmd):
//   set STACKSPOT_CLIENT_ID=... && set STACKSPOT_CLIENT_SECRET=... && set STACKSPOT_AGENT_ID=... && node scripts/test_stackspot.js

const CLIENT_ID = process.env.STACKSPOT_CLIENT_ID;
const CLIENT_SECRET = process.env.STACKSPOT_CLIENT_SECRET;
const AGENT_ID = process.env.STACKSPOT_AGENT_ID;
const REALM = process.env.STACKSPOT_REALM || "stackspot-freemium";
const IDM_URL = process.env.STACKSPOT_IDM_URL || "https://idm.stackspot.com";
const CHAT_BASE =
  process.env.STACKSPOT_CHAT_URL || "https://genai-inference-app.stackspot.com";

if (!CLIENT_ID || !CLIENT_SECRET || !AGENT_ID) {
  console.error(
    "Missing required env vars. Provide STACKSPOT_CLIENT_ID, STACKSPOT_CLIENT_SECRET and STACKSPOT_AGENT_ID"
  );
  process.exit(1);
}

(async () => {
  try {
    console.log("Requesting IdM token...");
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
      process.exit(2);
    }

    const tokenJson = await tokenResp.json();
    const jwt = tokenJson.access_token;
    console.log("Got token:", jwt ? "yes" : "no");

    if (!jwt) {
      console.error("No access_token in response");
      process.exit(3);
    }

    const chatUrl = `${CHAT_BASE}/v1/agent/${AGENT_ID}/chat`;
    console.log("Calling chat endpoint:", chatUrl);

    const chatResp = await fetch(chatUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify({
        streaming: false,
        user_prompt:
          "Olá, este é um teste. Responda com uma linha contendo [lang:pt] antes do texto.",
        stackspot_knowledge: false,
        return_ks_in_response: true,
      }),
    });

    const text = await chatResp.text();
    console.log("Chat response status:", chatResp.status);
    console.log("Chat response body:\n", text);
  } catch (err) {
    console.error("Error during test", err);
    process.exit(10);
  }
})();
