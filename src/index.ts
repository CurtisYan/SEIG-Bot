import { Bot, Context, webhookCallback } from "grammy";

export interface Env {
	BOT_INFO: string;
	BOT_TOKEN: string;
}

export default {
	async fetch(
		request: Request,
		env: Env,
		ctx: ExecutionContext,
	): Promise<Response> {

    // 这里新增了一个 get 方法的提示信息
		if (request.method.toLowerCase() === "get") {
			return new Response("{msg:'get method not allowed.'}", { status: 200 });
		}

		const bot = new Bot(env.BOT_TOKEN, { botInfo: JSON.parse(env.BOT_INFO) });

		bot.command("start", async (ctx: Context) => {
			await ctx.reply("Hello, world!");
		});

		bot.on("message", async (ctx: Context) => {
			await ctx.reply("Hello, world! message");
		});

		return webhookCallback(bot, "cloudflare-mod")(request);
	},
};