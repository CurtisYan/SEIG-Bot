export default interface Env {
  TELEGRAM_BOT_API_TOKEN: string;
  TELEGRAM_BOT_SECRET_TOKEN: string;
  
  // 添加频道ID环境变量
  CHANNEL_ID: string;

  // KV Namespaces
  // Declare your KV Namespaces here
  // The name of the variable must be the same as the KV Binding name
  //
  // BINDING_NAME_1: KVNamespace;
  // BINDING_NAME_2: KVNamespace;
  // ...
}
