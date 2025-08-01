# Open TG Bot

这是一个 Telegram Bot 使用 grammY 开发框架的演示代码。

## 新增功能

- 自动欢迎消息：当新成员加入群组时，自动发送欢迎消息并在15秒后删除
- 欢迎消息管理：可以通过命令手动发送欢迎消息

## 本地环境执行

'pnpm run run_dev' 运行本地热加载环境。

本地运行需要安装 nodemon ，同时 nodemon 依赖 ts-node。

```bash
npm install -g nodemon
npm install -g ts-node
```

## 环境变量配置

在 wrangler.jsonc 文件中配置以下环境变量：

- `TELEGRAM_BOT_API_TOKEN`: Telegram Bot API令牌
- `TELEGRAM_BOT_SECRET_TOKEN`: Webhook安全令牌
- `CHANNEL_ID`: 频道或群组ID，用于发送欢迎消息

## Command

配置到 bot 中，用于生成命令菜单。

> 备注：bot 代码中可以定义任意的命令而不注册到菜单中。

```bash
start - 开始使用机器人
help - 获取帮助信息
chatid - 获取当前聊天ID
send - 发送欢迎消息到频道
pay - Pay with Stars
status - Status of Stars Payment
refund - Refund of Stars Payment
link - Generate a Invoice Link
```
