#!/bin/bash

# 蓝鹰AI网关 - curl调用示例
# BlueEagle AI Gateway - curl Usage Example

API_KEY="YOUR_API_KEY_HERE"
BASE_URL="https://ahg.codes/v1"

echo "=========================================="
echo "蓝鹰AI网关 - curl示例"
echo "=========================================="

# 1. 使用GPT-4o进行对话
echo -e "\n1. GPT-4o 对话示例:"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello, 蓝鹰AI网关!"}
    ],
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content'

# 2. 使用Claude进行对话
echo -e "\n2. Claude 3.5 Sonnet 对话示例:"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "Hello, Claude!"}
    ],
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content'

# 3. 使用Gemini进行对话
echo -e "\n3. Gemini Pro 对话示例:"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gemini-pro",
    "messages": [
      {"role": "user", "content": "Hello, Gemini!"}
    ],
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content'

# 4. 列出可用模型
echo -e "\n4. 可用模型列表:"
curl -s "$BASE_URL/models" \
  -H "Authorization: Bearer $API_KEY" | jq -r '.data[].id' | head -10

# 5. 流式输出 (Stream)
echo -e "\n5. 流式输出示例:"
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "讲一个短故事"}
    ],
    "stream": true,
    "max_tokens": 200
  }'

echo -e "\n\n请将 YOUR_API_KEY_HERE 替换为您的实际API密钥"
echo "访问 https://ahg.codes 获取API密钥"
