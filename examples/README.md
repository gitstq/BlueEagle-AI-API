# 蓝鹰AI网关 - 代码示例

本目录包含蓝鹰AI网关的各种调用示例代码。

## 文件说明

| 文件 | 说明 | 依赖安装 |
|------|------|----------|
| `python_example.py` | Python调用示例 | `pip install openai` |
| `nodejs_example.js` | Node.js调用示例 | `npm install openai` |
| `curl_example.sh` | curl命令示例 | `jq` (可选，用于格式化JSON) |

## 快速开始

### Python

```bash
pip install openai
python python_example.py
```

### Node.js

```bash
npm install openai
node nodejs_example.js
```

### curl

```bash
chmod +x curl_example.sh
./curl_example.sh
```

## 配置说明

在使用示例代码前，请将代码中的 `YOUR_API_KEY_HERE` 替换为您从 [ahg.codes](https://ahg.codes) 获取的实际API密钥。

## API基础信息

- **Base URL**: `https://ahg.codes/v1`
- **接口规范**: 完全兼容OpenAI API

## 支持的模型

- OpenAI: gpt-4o, gpt-4o-mini, gpt-4-turbo, gpt-3.5-turbo
- Anthropic: claude-3-5-sonnet, claude-3-opus, claude-3-sonnet, claude-3-haiku
- Google: gemini-pro, gemini-pro-vision
- 更多模型请查看官网文档
