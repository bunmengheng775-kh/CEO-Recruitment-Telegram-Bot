const FORM_LINK = "https://docs.google.com/forms/d/e/1FAIpQLSeh0MwDsbh3gVbv9dgz3INtHjf-bIChbhpxQFQM23Ywj2pDzA/viewform?usp=header";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET") {
      return new Response("CEO Recruitment Telegram Bot is running ✅", { status: 200 });
    }

    if (request.method !== "POST" || url.pathname !== "/webhook") {
      return new Response("Not Found", { status: 404 });
    }

    const receivedSecret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (!env.WEBHOOK_SECRET || receivedSecret !== env.WEBHOOK_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }

    let update;
    try {
      update = await request.json();
    } catch {
      return new Response("Bad JSON", { status: 400 });
    }

    const msg = update.message;
    if (!msg?.text || !msg.chat?.id) return new Response("OK");

    const chatId = msg.chat.id;
    const command = msg.text.trim().split(/\s+/)[0].split("@")[0];

    try {
      if (command === "/start") {
        await sendMessage(env.BOT_TOKEN, chatId,
          "👋 Welcome to CEO Recruitment Examination!\n\nPlease use the command /exam to begin your examination.\n\nGood luck! 🍀");
      } else if (command === "/exam") {
        const text = `<b>👑 CEO Recruitment Application</b>\n\nWe are now accepting applications for the Chief Executive Officer (CEO) position. If you have leadership skills, dedication, vision, and a passion for building a strong organization, we invite you to apply.\n\n📋 <b>Apply here:</b>\n${FORM_LINK}\n\n<i>Lead with vision. Build with purpose.</i>`;
        await sendMessage(env.BOT_TOKEN, chatId, text, { parse_mode: "HTML" });
      } else if (command === "/id") {
        await sendMessage(env.BOT_TOKEN, chatId,
          `🆔 Your Telegram Chat ID: ${chatId}\n\nCopy this ID and enter it in the CEO Recruitment Application form so we can send you application updates.`);
      } else if (command === "/help") {
        await sendMessage(env.BOT_TOKEN, chatId,
          "🤖 CEO Recruitment Bot\n\n/start — Start the bot\n/exam — CEO Recruitment Application\n/id — Get your Telegram Chat ID\n/help — Show help");
      }
    } catch (err) {
      console.error("Telegram send failed:", err?.message || err);
    }

    return new Response("OK");
  }
};


async function sendMessage(token, chatId, text, extra = {}) {
  if (!token) throw new Error("BOT_TOKEN secret is missing");
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, ...extra })
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`Telegram API error ${res.status}: ${body}`);
}
