import { Bot, Keyboard } from "grammy";
import { MyContext } from "../global.types";

export function bind_keyboard_demo(bot: Bot<MyContext>) {
  // 处理 /keyboard 命令
  bot.command("keyboard", async (ctx) => {
    // 创建回复键盘
    const keyboard = new Keyboard()
      .text("👋 问好")
      .text("📋 菜单")
      .row()
      .text("❓ 帮助")
      .text("🔄 刷新")
      .row()
      .text("❌ 关闭键盘")
      .resized(true) // 调整键盘大小以适应按钮
      .oneTime(false); // 非一次性键盘，会一直存在
    
    await ctx.reply("请选择一个选项：", {
      reply_markup: keyboard
    });
  });
  
  // 处理键盘按钮的回复
  bot.hears("👋 问好", async (ctx) => {
    await ctx.reply("你好！很高兴见到你！");
  });
  
  bot.hears("📋 菜单", async (ctx) => {
    await ctx.reply("这是菜单选项列表：\n1. 选项A\n2. 选项B\n3. 选项C");
  });
  
  bot.hears("❓ 帮助", async (ctx) => {
    await ctx.reply("需要帮助吗？请发送 /help 获取更多信息。");
  });
  
  bot.hears("🔄 刷新", async (ctx) => {
    await ctx.reply("页面已刷新！");
  });
  
  bot.hears("❌ 关闭键盘", async (ctx) => {
    // 移除键盘
    await ctx.reply("键盘已关闭", {
      reply_markup: { remove_keyboard: true }
    });
  });
} 