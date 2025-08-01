import { Bot, InlineKeyboard } from "grammy";
import { MyContext } from "../global.types";
import { botDescription } from "../cmd/welcome";

export function on_new_members(bot: Bot<MyContext>) {
  // 监听新成员加入
  bot.on("chat_member", async (ctx) => {
    // 只处理新成员加入的情况
    if (ctx.chatMember.new_chat_member.status === "member" && 
        ctx.chatMember.old_chat_member.status !== "member") {
      
      try {
        // 获取新成员信息
        const newMember = ctx.chatMember.new_chat_member.user;
        const chatId = ctx.chat.id;
        
        // 创建欢迎消息键盘
        const welcomeKeyboard = new InlineKeyboard()
          .url("学校官网", "https://www.seig.edu.cn/")
          .url("广软官方频道", "https://t.me/seig999")
          .row()
          .text("菜单", "more_options");
        
        // 使用@方式提及新成员并发送欢迎消息
        const mentionName = newMember.username 
          ? `@${newMember.username}` 
          : `[${newMember.first_name}](tg://user?id=${newMember.id})`;
        
        const welcomeText = `👋 欢迎 ${mentionName} 加入我们！\n\n${botDescription}`;
        
        // 发送欢迎消息
        const sentMsg = await ctx.api.sendMessage(chatId, welcomeText, {
          reply_markup: welcomeKeyboard,
          parse_mode: "Markdown"
        });
        
        // 15秒后自动删除消息
        setTimeout(async () => {
          try {
            await ctx.api.deleteMessage(chatId, sentMsg.message_id);
            console.log('新成员欢迎消息已自动删除');
          } catch (error) {
            console.error('删除新成员欢迎消息失败:', error);
          }
        }, 15000);
        
      } catch (error) {
        console.error('处理新成员加入事件失败:', error);
      }
    }
  });
} 