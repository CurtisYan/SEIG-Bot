import { Bot } from "grammy";
import { MyContext } from "../global.types";

export function bind_command_start(bot: Bot<MyContext>) {
  // 移除冲突的/start处理，由welcome.ts处理
  // 保留函数结构以防有依赖
  console.log("Start command will be handled by welcome.ts");
}
