import { Bot, InlineKeyboard, InputMediaBuilder, Keyboard } from "grammy";
import { MyContext } from "../global.types";
import { botDescription } from "../cmd/welcome";

export function on_message(bot: Bot<MyContext>) {
  bot.on("message", async (ctx) => {
    let msg_text = ctx.message.text;
    
    // 捕获包含"广小软"关键词的消息
    if (msg_text && msg_text.includes("广小软")) {
      try {
        // 创建欢迎消息键盘
        const welcomeKeyboard = new InlineKeyboard()
          .url("学校官网", "https://www.seig.edu.cn/")
          .url("广软官方频道", "https://t.me/seig999")
          .row()
          .text("菜单", "more_options");
        
        // 回复消息
        const replyMsg = await ctx.reply(botDescription, {
          reply_to_message_id: ctx.message.message_id,
          reply_markup: welcomeKeyboard
        });
        
        // 15秒后自动删除消息
        setTimeout(async () => {
          try {
            if (ctx.chat) {
              await ctx.api.deleteMessage(ctx.chat.id, replyMsg.message_id);
              console.log('广小软关键词回复已自动删除');
            }
          } catch (error) {
            console.error('删除广小软关键词回复失败:', error);
          }
        }, 15000);
        
        return; // 已处理，不再继续执行后续代码
      } catch (error) {
        console.error('处理广小软关键词消息失败:', error);
      }
    }

    if (msg_text?.startsWith("test")) {
      await ctx.reply("Starts With 'test': " + msg_text);
    } else if (msg_text?.startsWith("markdown")) {
      await ctx.reply(
        "Markdown Msg\\. " +
          "*Hi\\!* _Welcome_ to [grammY](https://grammy.dev)\\. ",
        {
          parse_mode: "MarkdownV2",
        },
      );
    } else if (msg_text?.startsWith("html")) {
      await ctx.reply(
        'HTML Msg. <b>Hi!</b> <i>Welcome</i> to <a href="https://grammy.dev">grammY</a>. ',
        { parse_mode: "HTML" },
      );
    } else if (msg_text?.startsWith("force")) {
      await ctx.reply(
        "Hi! I can only read messages that explicitly reply to me!",
        {
          // Make Telegram clients automatically show a reply interface to the user.
          reply_markup: { force_reply: true },
        },
      );
    } else if (msg_text?.startsWith("inline")) {
      // inline keyboard button
      const inlineKeyboard = new InlineKeyboard()
        .text("Button 1", "inline_btn_1")
        .text("Button 2", "inline_btn_2")
        .row()
        .text("Next", "inline_btn_next_page");

      // Send inline keyboard with message.
      await ctx.reply("Inline Keyboard Demo", {
        reply_markup: inlineKeyboard,
      });

      // view query.inline.ts to find the callback logic
    } else if (msg_text?.startsWith("keyboard")) {
      // inline keyboard button
      const keyboard = new Keyboard()
        .text("Yes, they certainly are")
        .row()
        .text("I'm not quite sure")
        .row()
        .text("No. 😈")
        .resized();

      // Send inline keyboard with message.
      await ctx.reply("Keyboard Button Demo", {
        reply_markup: keyboard,
      });

      // view query.inline.ts to find the callback logic
    } else if (msg_text?.startsWith("media")) {
      const photo1 = InputMediaBuilder.photo(
        "https://ton.org/download/ton_logo_light_background.png",
        {
          caption: "TON is awesome",
        },
      );

      await ctx.replyWithMediaGroup([photo1, photo1, photo1]);
    } else {
      await ctx.reply("Echo: " + msg_text);
    }
  });
}
