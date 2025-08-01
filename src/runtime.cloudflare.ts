import { Bot, webhookCallback } from "grammy/web";
import { MyContext } from "./global.types";
import Env from "./env.cloudflare";
import { main_entry_point } from "./main";

const SECRET_HEADER = "X-Telegram-Bot-Api-Secret-Token";
const SECRET_HEADER_LOWERCASE = SECRET_HEADER.toLowerCase();
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    // 使Cloudflare的环境变量可以通过process.env访问，与Node.js环境保持一致
    process.env.CHANNEL_ID = env.CHANNEL_ID;
    process.env.TELEGRAM_BOT_TOKEN = env.TELEGRAM_BOT_API_TOKEN;
    
    if (
      req.headers.get(SECRET_HEADER_LOWERCASE) === env.TELEGRAM_BOT_SECRET_TOKEN
    ) {
      const bot = new Bot<MyContext>(env.TELEGRAM_BOT_API_TOKEN);
      await main_entry_point(bot);
      return webhookCallback(bot, "cloudflare-mod", {
        secretToken: env.TELEGRAM_BOT_SECRET_TOKEN,
      })(req);
    } else {
      return new Response("{msg:'secret'}", { status: 200 });
    }
  },
};
