<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

### 全球顶尖大模型统一API网关 · 0.09x极致性价比 · 1:1充值

[![Cost Ratio](https://img.shields.io/badge/Cost-0.09x%20of%20Official-brightgreen?style=for-the-badge)](https://ahg.codes)
[![Top-up](https://img.shields.io/badge/Top--up-1:1%20Ratio-blue?style=for-the-badge)](https://ahg.codes)
[![Official Pool](https://img.shields.io/badge/Pool-100%25%20Official-orange?style=for-the-badge)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/API-OpenAI%20Compatible-9cf?style=for-the-badge)](https://ahg.codes)

[🌐 官方网站](https://ahg.codes) · [💰 立即充值](https://ahg.codes) · [📖 使用文档](https://ahg.codes)

</div>

---

## 🌟 项目简介 | Introduction

**蓝鹰AI网关**是一个全球顶尖大模型统一API网关，让您通过单一接口接入所有主流AI模型。我们提供**0.09x**的极致性价比（仅为官方定价的9%），采用**1:1**充值比例（1元人民币=1美元官方额度），让您以最低成本享受最优质的AI服务。

**BlueEagle AI Gateway** is a unified API gateway for top-tier AI models, allowing you to access all mainstream AI models through a single interface. We offer **0.09x** extreme cost-effectiveness (only 9% of official pricing) with a **1:1** top-up ratio (1 CNY = 1 USD official quota).

---

## ✨ 核心优势 | Key Advantages

| 特性 | 说明 | Feature | Description |
|------|------|---------|-------------|
| 💰 **0.09x 倍率** | 仅为官方定价的9%，极致省钱 | **0.09x Rate** | Only 9% of official pricing |
| 💵 **1:1 充值** | 1元=1美元额度，无隐藏费用 | **1:1 Top-up** | 1 CNY = 1 USD quota |
| 🏆 **原生号池** | 100%官方账号，无掺假无共享 | **Official Pool** | 100% authentic accounts |
| ⚡ **智能负载** | 多账号自动均衡，毫秒级故障切换 | **Smart Load** | Auto-balancing & failover |
| 🔌 **零迁移** | 完全兼容OpenAI接口规范 | **Zero Migration** | Full OpenAI API compatible |
| 🎁 **免费测试** | 注册即送测试额度 | **Free Trial** | Free credits on signup |
| ♾️ **永久有效** | 额度永不过期，不清零 | **Never Expires** | Credits never expire |

---

## 📋 支持模型 | Supported Models

| 提供商 | 模型 | 状态 | Provider | Models | Status |
|--------|------|------|----------|--------|--------|
| OpenAI | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo, DALL-E, Whisper | ✅ 已支持 | OpenAI | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo, DALL-E, Whisper | ✅ Available |
| Anthropic | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | ✅ 已支持 | Anthropic | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | ✅ Available |
| Google | Gemini Pro, Gemini Pro Vision, Gemini Ultra | ✅ 已支持 | Google | Gemini Pro, Gemini Pro Vision, Gemini Ultra | ✅ Available |
| Antigravity | 全系列模型 | ✅ 已支持 | Antigravity | All Models | ✅ Available |
| DeepSeek | DeepSeek-V2, DeepSeek-Coder | 🚧 即将上线 | DeepSeek | DeepSeek-V2, DeepSeek-Coder | 🚧 Coming Soon |
| 阿里云 | 通义千问 Qwen 全系列 | 🚧 即将上线 | Alibaba | Qwen Series | 🚧 Coming Soon |
| Meta | Llama 3 全系列 | 🚧 即将上线 | Meta | Llama 3 Series | 🚧 Coming Soon |

---

## 🚀 快速开始 | Quick Start

### API 基础信息 | API Base Info

```
Base URL: https://ahg.codes/v1
```

### 1. curl 示例 | curl Example

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

### 2. Python 示例 | Python Example

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)

print(response.choices[0].message.content)
```

### 3. Node.js 示例 | Node.js Example

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1'
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [{ role: 'user', content: 'Hello!' }]
});

console.log(response.choices[0].message.content);
```

### 4. 使用 Claude | Using Claude

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="claude-3-5-sonnet-20241022",
    messages=[{"role": "user", "content": "Hello Claude!"}]
)

print(response.choices[0].message.content)
```

---

## 💰 充值与计费 | Pricing & Billing

### 价格对比 | Price Comparison

| 官方价格 | 蓝鹰价格 | 节省比例 |
|----------|----------|----------|
| GPT-4o: $5/1M tokens | ¥0.45/1M tokens | **节省91%** |
| GPT-4o-mini: $0.15/1M tokens | ¥0.0135/1M tokens | **节省91%** |
| Claude 3.5 Sonnet: $3/1M tokens | ¥0.27/1M tokens | **节省91%** |

### 充值示例 | Top-up Example

```
充值 100元 → 获得 100美元 官方额度
实际成本 = 100元 / 100美元 = 1:1 汇率
实际倍率 = 0.09x (仅为官方价格的9%)
```

### 计费方式 | Billing Method

- ✅ **按量计费**：用多少付多少，无最低消费
- ✅ **永久有效**：额度永不过期，不清零
- ✅ **实时扣费**：调用时实时扣除，透明清晰

---

## ⚔️ 竞品对比 | Competitor Comparison

| 特性 | 蓝鹰AI网关 | 其他中转站A | 其他中转站B | 官方直连 |
|------|------------|-------------|-------------|----------|
| 价格倍率 | **0.09x** | 0.15x-0.25x | 0.2x-0.3x | 1.0x |
| 充值比例 | **1:1** | 1:0.8-0.9 | 1:0.7-0.85 | - |
| 原生号池 | ✅ 100% | ⚠️ 混合 | ❌ 共享池 | ✅ 100% |
| 负载均衡 | ✅ 智能 | ❌ 无 | ⚠️ 简单 | - |
| 故障切换 | ✅ 毫秒级 | ❌ 无 | ⚠️ 分钟级 | - |
| 免费测试 | ✅ 有 | ⚠️ 有限 | ❌ 无 | ⚠️ 有限 |
| 额度有效期 | ♾️ 永久 | ⏰ 有期限 | ⏰ 有期限 | ♾️ 永久 |

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)
- 💬 **在线客服**: 请访问官网右下角客服窗口
- 📧 **商务合作**: 请通过官网联系

---

## ⚠️ 免责声明 | Disclaimer

1. 本服务仅供学习和研究使用，请遵守当地法律法规
2. 请勿将服务用于任何违法违规用途
3. 我们不对因使用本服务而产生的任何直接或间接损失负责
4. 服务条款以官方网站最新公示为准

---

<div align="center">

### 🦅 蓝鹰AI网关 - 让AI触手可及

[🌐 立即访问](https://ahg.codes) · [💰 免费注册](https://ahg.codes)

</div>
