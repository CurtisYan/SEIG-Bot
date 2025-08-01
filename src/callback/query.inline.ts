import { Bot } from "grammy";
import { MyContext } from "../global.types";

// 注意区分 inline query https://grammy.dev/plugins/inline-query
export function on_callback_query_inline(bot: Bot<MyContext>) {
  // 仅处理特定前缀的回调查询
  bot.callbackQuery(/^inline_btn_/, async (ctx) => {
    console.info("收到内联按钮回调:", ctx.callbackQuery.data);

    await ctx.answerCallbackQuery({
      text: "🧚‍♀️: you clicked " + ctx.callbackQuery.data,
    });

    if (ctx.chat) {
      await ctx.api.sendMessage(ctx.chat.id, "you clicked " + ctx.callbackQuery.data);
    }
  });
}
