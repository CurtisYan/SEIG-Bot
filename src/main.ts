import { Bot } from "grammy";
import { MyContext } from "./global.types";
import { on_message } from "./msg/on.message";
import { bind_command_start } from "./cmd/start";
import { on_callback_query_inline } from "./callback/query.inline";
import { bind_command_stars } from "./stars/stars.payment";
import { menu_markup_demo } from "./menu/menu_markup";
import { bind_gifts } from "./gifts/gifts_demo";
import { bind_welcome_commands } from "./cmd/welcome";
import { on_new_members } from "./msg/new_member";
import { bind_keyboard_demo } from "./cmd/keyboard_demo";

export async function main_entry_point(bot: Bot<MyContext>) {
  // 绑定原有命令
  bind_command_start(bot);
  bind_command_stars(bot);
  menu_markup_demo(bot);
  bind_gifts(bot);
  
  // 绑定我们新增的欢迎消息相关命令
  bind_welcome_commands(bot);
  
  // 绑定键盘演示命令
  bind_keyboard_demo(bot);
  
  // 绑定事件处理
  on_callback_query_inline(bot);
  on_message(bot);
  on_new_members(bot);
  
  // 注释掉自动发送欢迎消息的代码，改为仅在明确需要时发送
  /*
  try {
    const channelId = process.env.CHANNEL_ID;
    if (channelId) {
      // 注意：确保在使用菜单之前先注册菜单到bot，这在bind_welcome_commands中已经完成
      // 延迟1秒后再发送欢迎消息，确保菜单已注册完成
      setTimeout(async () => {
        try {
          const { sendAndDeleteWelcomeMessage } = await import("./cmd/welcome");
          await sendAndDeleteWelcomeMessage(bot, channelId);
        } catch (error) {
          console.error('延迟发送欢迎消息失败:', error);
        }
      }, 1000);
    } else {
      console.error('启动时发送欢迎消息失败: 未设置频道ID环境变量');
    }
  } catch (error) {
    console.error('启动时发送欢迎消息失败:', error);
  }
  */
  
  console.log('机器人已启动，使用 /send 命令手动发送欢迎消息');
}
