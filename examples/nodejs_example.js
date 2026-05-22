/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 * 
 * 安装依赖: npm install openai
 */

import OpenAI from 'openai';

// 配置API密钥和基础URL
// Configure API key and base URL
const API_KEY = "YOUR_API_KEY_HERE";
const BASE_URL = "https://ahg.codes/v1";

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL
});

/**
 * 使用GPT-4o进行对话
 */
async function chatWithGPT() {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "你是一个有帮助的助手。" },
        { role: "user", content: "请介绍一下蓝鹰AI网关的优势" }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });
    
    console.log("GPT-4o 回复:");
    console.log(response.choices[0].message.content);
    console.log(`\n消耗tokens: ${response.usage.total_tokens}`);
  } catch (error) {
    console.error("错误:", error.message);
  }
}

/**
 * 使用Claude 3.5 Sonnet进行对话
 */
async function chatWithClaude() {
  try {
    const response = await client.chat.completions.create({
      model: "claude-3-5-sonnet-20241022",
      messages: [
        { role: "user", content: "请用一句话总结蓝鹰AI网关的核心卖点" }
      ],
      max_tokens: 1000
    });
    
    console.log("Claude 3.5 Sonnet 回复:");
    console.log(response.choices[0].message.content);
  } catch (error) {
    console.error("错误:", error.message);
  }
}

/**
 * 使用Gemini Pro进行对话
 */
async function chatWithGemini() {
  try {
    const response = await client.chat.completions.create({
      model: "gemini-pro",
      messages: [
        { role: "user", content: "什么是API网关？" }
      ],
      max_tokens: 1000
    });
    
    console.log("Gemini Pro 回复:");
    console.log(response.choices[0].message.content);
  } catch (error) {
    console.error("错误:", error.message);
  }
}

/**
 * 流式输出对话
 */
async function streamChat() {
  try {
    const stream = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "讲一个短故事" }],
      stream: true
    });
    
    console.log("流式输出:");
    for await (const chunk of stream) {
      if (chunk.choices[0]?.delta?.content) {
        process.stdout.write(chunk.choices[0].delta.content);
      }
    }
    console.log();
  } catch (error) {
    console.error("错误:", error.message);
  }
}

/**
 * 生成图片
 */
async function generateImage() {
  try {
    const response = await client.images.generate({
      model: "dall-e-3",
      prompt: "一只蓝色的鹰在云端翱翔，科技感，未来风格",
      size: "1024x1024",
      quality: "standard",
      n: 1
    });
    
    console.log(`图片URL: ${response.data[0].url}`);
  } catch (error) {
    console.error("错误:", error.message);
  }
}

/**
 * 列出可用模型
 */
async function listModels() {
  try {
    const models = await client.models.list();
    console.log("可用模型列表:");
    models.data.slice(0, 10).forEach(model => {
      console.log(`  - ${model.id}`);
    });
  } catch (error) {
    console.error("错误:", error.message);
  }
}

// 主函数
async function main() {
  console.log("=".repeat(50));
  console.log("蓝鹰AI网关 - Node.js示例");
  console.log("=".repeat(50));
  
  // 请取消注释想要测试的函数
  // Uncomment the function you want to test
  
  // await chatWithGPT();
  // await chatWithClaude();
  // await chatWithGemini();
  // await streamChat();
  // await generateImage();
  // await listModels();
  
  console.log("\n请将 YOUR_API_KEY_HERE 替换为您的实际API密钥");
  console.log("访问 https://ahg.codes 获取API密钥");
}

main();
