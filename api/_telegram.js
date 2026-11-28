// Shared by the Vercel function (api/contact.js) and the Vite dev server (vite.config.js).
// Files in /api starting with "_" are not deployed as endpoints.

const LIMITS = { name: 100, email: 150, subject: 150, phone: 40, message: 3000 };

function clean(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

export async function sendContactMessage(body, { token, chatId }) {
  if (!token || !chatId) {
    return { status: 500, error: "Server is not configured" };
  }

  const form = Object.fromEntries(
    Object.entries(LIMITS).map(([key, max]) => [key, clean(body?.[key], max)])
  );
  if (!form.name || !form.email || !form.message) {
    return { status: 400, error: "Missing required fields" };
  }

  const time = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Tashkent",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const text =
    `Yangi xabar - Portfolio\n\n` +
    `Ism: ${form.name}\n` +
    `Email: ${form.email}\n` +
    `Telefon: ${form.phone || "Kiritilmagan"}\n` +
    `Mavzu: ${form.subject || "-"}\n` +
    `Vaqt: ${time} (Tashkent)\n\n` +
    `Xabar:\n${form.message}`;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data.ok) {
    return { status: 502, error: "Telegram API error" };
  }
  return { status: 200 };
}
