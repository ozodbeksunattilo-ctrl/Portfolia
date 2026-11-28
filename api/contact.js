import { sendContactMessage } from "./_telegram.js";

// Vercel serverless function: POST /api/contact
// Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the Vercel project's Environment Variables.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }

  try {
    const result = await sendContactMessage(req.body, {
      token: process.env.TELEGRAM_BOT_TOKEN,
      chatId: process.env.TELEGRAM_CHAT_ID,
    });
    return res.status(result.status).json({ ok: result.status === 200, error: result.error });
  } catch {
    return res.status(500).json({ ok: false });
  }
}
