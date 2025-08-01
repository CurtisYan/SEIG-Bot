import { Bot, InlineKeyboard } from "grammy";
import { Menu } from "@grammyjs/menu";
import { MyContext } from "../global.types";
import type { CommandContext, CallbackQueryContext } from "grammy";

// 欢迎消息（添加表情符号）
const welcomeMessage = '😊 欢迎来到广软非官方 Telegram 交流群！\n\n 请注意：\n1. 📚 频道内容仅供参考，具体信息请以官方渠道为准。\n2. 🚫 本频道禁止涉及违禁品的买卖以及儿童色情等违法内容。\n3. 🗑 请勿在频道内发布广告或垃圾信息。\n4. 🔍 本频道不提供任何技术支持或咨询服务。\n\n🙏 感谢您的理解与支持！';

// Bot描述消息
export const botDescription = '👋 这里是广州软件学院的官方Bot，我叫广小软，我能为厂软学子提供更好的服务！\n\n💬 查看菜单请发送"广小软"';

// 消息自动删除时间（毫秒）
const MESSAGE_DELETE_TIMEOUT = 15000; // 15秒
const SUBMENU_MESSAGE_DELETE_TIMEOUT = 30000; // 30秒 - 点击二级菜单后的消息删除时间
const MENU_DELETE_TIMEOUT = 60000; // 1分钟 - 二级菜单的自动删除时间

// 创建主菜单
const mainMenu = new Menu("main-menu")
  .url("学校官网", "https://www.seig.edu.cn/")
  .url("广软官方频道", "https://t.me/seig999")
  .row()
  .submenu("菜单", "sub-menu", (ctx) => {
    console.log("用户点击了菜单按钮");
  });

// 创建子菜单
const subMenu = new Menu("sub-menu")
  .text("📚 介绍", async (ctx) => {
    await handleIntroduction(ctx);
  })
  .url("📅 课表", "https://ehall.seig.edu.cn/")
  .row()
  .text("😄 获取表情包", async (ctx) => {
    await handleStickers(ctx);
  })
  .url("📣 反馈", "https://t.me/CurtisYan")
  .row()
  .back("« 返回", async (ctx) => {
    console.log("用户点击了返回按钮");
  });

// 注册子菜单到主菜单
mainMenu.register(subMenu);

// 处理介绍按钮的回调
async function handleIntroduction(ctx: any) {
  try {
    console.log("用户点击了介绍按钮");
    
    if (!ctx.chat) {
      console.error("无法获取聊天信息");
      return;
    }
    
    // 发送介绍信息并30秒后删除（二级菜单）
    const introMessage = await ctx.reply(welcomeMessage);
    
    // 设置定时器自动删除消息
    setTimeout(async () => {
      try {
        await ctx.api.deleteMessage(ctx.chat.id, introMessage.message_id);
        console.log("介绍消息已自动删除");
      } catch (error) {
        console.error("删除介绍消息失败:", error);
      }
    }, SUBMENU_MESSAGE_DELETE_TIMEOUT);
  } catch (error) {
    console.error("发送介绍消息失败:", error);
  }
}

// 处理课表按钮的回调 - 不再使用，因为现在直接使用URL按钮
/*
async function handleSchedule(ctx: any) {
  try {
    console.log("用户点击了课表按钮");
    
    if (!ctx.chat) {
      console.error("无法获取聊天信息");
      return;
    }
    
    // 发送课表信息并30秒后删除（二级菜单）
    const scheduleMessage = await ctx.reply('📅 请访问以下链接查看课表：\nhttps://ehall.seig.edu.cn/');
    
    // 设置定时器自动删除消息
    setTimeout(async () => {
      try {
        await ctx.api.deleteMessage(ctx.chat.id, scheduleMessage.message_id);
        console.log("课表消息已自动删除");
      } catch (error) {
        console.error("删除课表消息失败:", error);
      }
    }, SUBMENU_MESSAGE_DELETE_TIMEOUT);
  } catch (error) {
    console.error("发送课表消息失败:", error);
  }
}
*/

// 处理表情包按钮的回调
async function handleStickers(ctx: any) {
  try {
    console.log("用户点击了表情包按钮");
    
    if (!ctx.chat) {
      console.error("无法获取聊天信息");
      return;
    }
    
    // 发送表情包信息并30秒后删除（二级菜单）
    const stickerMessage = await ctx.reply('😄 您可以通过以下方式获取表情包：\n\n1. 在Telegram中搜索"@stickers"\n2. 使用 @stickers 机器人添加表情包\n3. 访问 https://t.me/addstickers/ 添加您喜欢的表情包');
    
    // 设置定时器自动删除消息
    setTimeout(async () => {
      try {
        await ctx.api.deleteMessage(ctx.chat.id, stickerMessage.message_id);
        console.log("表情包消息已自动删除");
      } catch (error) {
        console.error("删除表情包消息失败:", error);
      }
    }, SUBMENU_MESSAGE_DELETE_TIMEOUT);
  } catch (error) {
    console.error("发送表情包消息失败:", error);
  }
}

// 发送欢迎消息并设置自动删除
export async function sendAndDeleteWelcomeMessage(bot: Bot<MyContext>, channelId: string) {
  try {
    // 创建与主菜单相同布局的InlineKeyboard
    const welcomeKeyboard = new InlineKeyboard()
      .url("学校官网", "https://www.seig.edu.cn/")
      .url("广软官方频道", "https://t.me/seig999")
      .row()
      .text("菜单", "more_options"); // 使用与主菜单相同的callback_data
    
    // 发送欢迎消息
    const sentMsg = await bot.api.sendMessage(channelId, botDescription, {
      reply_markup: welcomeKeyboard
    });
    console.log('欢迎消息已发送，将在15秒后自动删除');
    
    // 15秒后删除消息
    setTimeout(async () => {
      try {
        await bot.api.deleteMessage(channelId, sentMsg.message_id);
        console.log('欢迎消息已自动删除');
      } catch (deleteError) {
        console.error('删除消息失败:', deleteError);
      }
    }, MESSAGE_DELETE_TIMEOUT);
    
    return sentMsg;
  } catch (error) {
    console.error('发送欢迎消息失败:', error);
    throw error;
  }
}

// 绑定欢迎命令和回调
export function bind_welcome_commands(bot: Bot<MyContext>) {
  // 注册菜单到bot
  bot.use(mainMenu);
  
  // 处理 /start 命令
  bot.command("start", async (ctx: CommandContext<MyContext>) => {
    try {
      // 创建与主菜单相同布局的InlineKeyboard
      const startKeyboard = new InlineKeyboard()
        .url("学校官网", "https://www.seig.edu.cn/")
        .url("广软官方频道", "https://t.me/seig999")
        .row()
        .text("菜单", "more_options"); // 使用与主菜单相同的callback_data
      
      // 发送带有菜单的欢迎消息
      const startMessage = await ctx.reply(botDescription, {
        reply_markup: startKeyboard
      });
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          if (ctx.chat) {
            await ctx.api.deleteMessage(ctx.chat.id, startMessage.message_id);
            console.log('Start命令消息已自动删除');
          }
        } catch (error) {
          console.error('删除Start命令消息失败:', error);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error('处理/start命令失败:', error);
    }
  });

  // 处理 /help 命令
  bot.command("help", async (ctx: CommandContext<MyContext>) => {
    try {
      const helpKeyboard = new InlineKeyboard()
        .text("命令列表", "show_commands")
        .text("关于我们", "about_us");
        
      const helpMessage = await ctx.reply('😊 这是一个广软非官方 Telegram 交流群机器人。\n✨ 选择下方按钮获取更多信息：', {
        reply_markup: helpKeyboard
      });
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          if (ctx.chat) {
            await ctx.api.deleteMessage(ctx.chat.id, helpMessage.message_id);
            console.log('Help命令消息已自动删除');
          }
        } catch (error) {
          console.error('删除Help命令消息失败:', error);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("处理help命令失败:", error);
    }
  });
  
  // 处理命令列表回调
  bot.callbackQuery("show_commands", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      await ctx.answerCallbackQuery();
      
      if (!ctx.chat) {
        console.error("无法获取聊天信息");
        return;
      }
      
      const commandsMessage = await ctx.reply(
        "📋 可用命令列表：\n" +
        "/start - 开始使用机器人\n" +
        "/help - 获取帮助信息\n" +
        "/chatid - 获取当前聊天ID\n" +
        "/send - 发送欢迎消息到频道"
      );
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          if (ctx.chat) {
            await ctx.api.deleteMessage(ctx.chat.id, commandsMessage.message_id);
            console.log('命令列表消息已自动删除');
          }
        } catch (error) {
          console.error('删除命令列表消息失败:', error);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("发送命令列表失败:", error);
    }
  });
  
  // 处理关于我们回调
  bot.callbackQuery("about_us", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      await ctx.answerCallbackQuery();
      
      if (!ctx.chat) {
        console.error("无法获取聊天信息");
        return;
      }
      
      const aboutMessage = await ctx.reply("🏫 这是广软非官方Telegram交流群机器人，由社区成员开发维护。");
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          if (ctx.chat) {
            await ctx.api.deleteMessage(ctx.chat.id, aboutMessage.message_id);
            console.log('关于我们消息已自动删除');
          }
        } catch (error) {
          console.error('删除关于我们消息失败:', error);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("发送关于我们失败:", error);
    }
  });

  // 处理 /chatid 命令
  bot.command("chatid", async (ctx: CommandContext<MyContext>) => {
    try {
      const chatIdMessage = await ctx.reply(`🆔 当前聊天ID: ${ctx.chat.id}`);
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(ctx.chat.id, chatIdMessage.message_id);
          console.log('ChatID命令消息已自动删除');
        } catch (error) {
          console.error('删除ChatID命令消息失败:', error);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("处理chatid命令失败:", error);
    }
  });

  // 处理 /send 命令发送欢迎消息
  bot.command("send", async (ctx: CommandContext<MyContext>) => {
    try {
      const channelId = process.env.CHANNEL_ID;
      if (!channelId) {
        const errorMessage = await ctx.reply('错误: 未设置频道ID环境变量');
        
        // 设置定时器自动删除错误消息
        setTimeout(async () => {
          try {
            await ctx.api.deleteMessage(ctx.chat.id, errorMessage.message_id);
          } catch (error) {
            console.error('删除错误消息失败:', error);
          }
        }, MESSAGE_DELETE_TIMEOUT);
        return;
      }
      
      await sendAndDeleteWelcomeMessage(bot, channelId);
      const confirmMessage = await ctx.reply('欢迎消息已发送到频道并将在15秒后自动删除');
      
      // 设置定时器自动删除确认消息
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(ctx.chat.id, confirmMessage.message_id);
          console.log('Send命令确认消息已自动删除');
        } catch (error) {
          console.error('删除Send命令确认消息失败:', error);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("处理send命令失败:", error);
      
      const errorMessage = await ctx.reply(`发送失败: ${error instanceof Error ? error.message : String(error)}`);
      
      // 设置定时器自动删除错误消息
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(ctx.chat.id, errorMessage.message_id);
        } catch (delError) {
          console.error('删除错误消息失败:', delError);
        }
      }, MESSAGE_DELETE_TIMEOUT);
    }
  });

  // 处理菜单按钮回调 - 不自动删除二级菜单
  bot.callbackQuery("more_options", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      console.log("用户点击了菜单按钮");
      
      // 确认回调查询
      await ctx.answerCallbackQuery({
        text: "加载菜单选项..."
      });
      
      if (!ctx.callbackQuery.message) {
        console.error("无法获取消息信息");
        return;
      }
      
      const chatId = ctx.callbackQuery.message.chat.id;
      const messageId = ctx.callbackQuery.message.message_id;
      
      // 创建二级菜单键盘
      const subMenuKeyboard = new InlineKeyboard()
        .text("📚 介绍", "intro")
        .url("📅 课表", "https://ehall.seig.edu.cn/")
        .row()
        .text("😄 获取表情包", "stickers")
        .url("📣 反馈", "https://t.me/CurtisYan")
        .row()
        .text("« 返回", "back_to_main");
      
      // 编辑消息，显示二级菜单
      await ctx.api.editMessageText(
        chatId,
        messageId,
        "请选择以下选项：",
        {
          reply_markup: subMenuKeyboard
        }
      );
      
      console.log("二级菜单显示成功");
      
      // 二级菜单1分钟后自动删除
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(chatId, messageId);
          console.log("二级菜单消息已自动删除");
        } catch (error) {
          console.error("删除二级菜单消息失败:", error);
        }
      }, MENU_DELETE_TIMEOUT); // 使用1分钟的超时时间
    } catch (error) {
      console.error("处理菜单按钮失败:", error);
    }
  });
  
  // 处理返回按钮回调
  bot.callbackQuery("back_to_main", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      console.log("用户点击了返回按钮");
      
      // 确认回调查询
      await ctx.answerCallbackQuery({
        text: "返回主菜单..."
      });
      
      if (!ctx.callbackQuery.message) {
        console.error("无法获取消息信息");
        return;
      }
      
      const chatId = ctx.callbackQuery.message.chat.id;
      const messageId = ctx.callbackQuery.message.message_id;
      
      // 创建主菜单键盘
      const mainMenuKeyboard = new InlineKeyboard()
        .url("学校官网", "https://www.seig.edu.cn/")
        .url("广软官方频道", "https://t.me/seig999")
        .row()
        .text("菜单", "more_options");
      
      // 编辑消息，返回主菜单
      await ctx.api.editMessageText(
        chatId,
        messageId,
        botDescription,
        {
          reply_markup: mainMenuKeyboard
        }
      );
      
      console.log("返回主菜单成功");
      // 回到主菜单后也不自动删除
    } catch (error) {
      console.error("处理返回按钮失败:", error);
    }
  });
  
  // 处理介绍按钮回调
  bot.callbackQuery("intro", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      console.log("用户点击了介绍按钮");
      
      // 确认回调查询
      await ctx.answerCallbackQuery({
        text: "加载介绍信息..."
      });
      
      if (!ctx.chat && !ctx.callbackQuery.message?.chat) {
        console.error("无法获取聊天信息");
        return;
      }
      
      const chatId = ctx.chat?.id || ctx.callbackQuery.message!.chat.id;
      
      // 发送介绍信息并30秒后删除（二级菜单）
      const introMessage = await ctx.reply(welcomeMessage, {
        reply_to_message_id: ctx.callbackQuery.message?.message_id
      });
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(chatId, introMessage.message_id);
          console.log("介绍消息已自动删除");
        } catch (error) {
          console.error("删除介绍消息失败:", error);
        }
      }, SUBMENU_MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("处理介绍按钮失败:", error);
    }
  });
  
  // 处理表情包按钮回调
  bot.callbackQuery("stickers", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      console.log("用户点击了表情包按钮");
      
      // 确认回调查询
      await ctx.answerCallbackQuery({
        text: "加载表情包信息..."
      });
      
      if (!ctx.chat && !ctx.callbackQuery.message?.chat) {
        console.error("无法获取聊天信息");
        return;
      }
      
      const chatId = ctx.chat?.id || ctx.callbackQuery.message!.chat.id;
      
      // 创建带链接的键盘
      const stickerKeyboard = new InlineKeyboard()
        .url("浏览表情包商店", "https://t.me/addstickers/");
      
      // 发送表情包信息并30秒后删除（二级菜单）
      const stickerMessage = await ctx.reply('😄 您可以通过以下方式获取表情包：\n\n1. 在Telegram中搜索"@stickers"\n2. 使用 @stickers 机器人添加表情包\n3. 点击下方按钮浏览表情包', {
        reply_markup: stickerKeyboard,
        reply_to_message_id: ctx.callbackQuery.message?.message_id
      });
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(chatId, stickerMessage.message_id);
          console.log("表情包消息已自动删除");
        } catch (error) {
          console.error("删除表情包消息失败:", error);
        }
      }, SUBMENU_MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("处理表情包按钮失败:", error);
    }
  });

  // 删除课表按钮回调，因为现在直接使用URL按钮
  /*
  bot.callbackQuery("schedule", async (ctx: CallbackQueryContext<MyContext>) => {
    try {
      console.log("用户点击了课表按钮");
      
      // 确认回调查询
      await ctx.answerCallbackQuery({
        text: "加载课表信息..."
      });
      
      if (!ctx.chat && !ctx.callbackQuery.message?.chat) {
        console.error("无法获取聊天信息");
        return;
      }
      
      const chatId = ctx.chat?.id || ctx.callbackQuery.message!.chat.id;
      
      // 创建带链接的键盘
      const scheduleKeyboard = new InlineKeyboard()
        .url("点击查看课表", "https://ehall.seig.edu.cn/");
      
      // 发送课表信息并30秒后删除（二级菜单）
      const scheduleMessage = await ctx.reply('📅 请点击下方按钮查看课表：', {
        reply_markup: scheduleKeyboard,
        reply_to_message_id: ctx.callbackQuery.message?.message_id
      });
      
      // 设置定时器自动删除消息
      setTimeout(async () => {
        try {
          await ctx.api.deleteMessage(chatId, scheduleMessage.message_id);
          console.log("课表消息已自动删除");
        } catch (error) {
          console.error("删除课表消息失败:", error);
        }
      }, SUBMENU_MESSAGE_DELETE_TIMEOUT);
    } catch (error) {
      console.error("处理课表按钮失败:", error);
    }
  });
  */
} 