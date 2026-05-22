"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

安装依赖: pip install openai
"""

from openai import OpenAI

# 配置API密钥和基础URL
# Configure API key and base URL
API_KEY = "YOUR_API_KEY_HERE"
BASE_URL = "https://ahg.codes/v1"

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL
)


def chat_with_gpt():
    """使用GPT-4o进行对话"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有帮助的助手。"},
            {"role": "user", "content": "请介绍一下蓝鹰AI网关的优势"}
        ],
        temperature=0.7,
        max_tokens=2000
    )
    print("GPT-4o 回复:")
    print(response.choices[0].message.content)
    print(f"\n消耗tokens: {response.usage.total_tokens}")


def chat_with_claude():
    """使用Claude 3.5 Sonnet进行对话"""
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "请用一句话总结蓝鹰AI网关的核心卖点"}
        ],
        max_tokens=1000
    )
    print("Claude 3.5 Sonnet 回复:")
    print(response.choices[0].message.content)


def chat_with_gemini():
    """使用Gemini Pro进行对话"""
    response = client.chat.completions.create(
        model="gemini-pro",
        messages=[
            {"role": "user", "content": "什么是API网关？"}
        ],
        max_tokens=1000
    )
    print("Gemini Pro 回复:")
    print(response.choices[0].message.content)


def stream_chat():
    """流式输出对话"""
    stream = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": "讲一个短故事"}],
        stream=True
    )
    
    print("流式输出:")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


def generate_image():
    """使用DALL-E生成图片"""
    response = client.images.generate(
        model="dall-e-3",
        prompt="一只蓝色的鹰在云端翱翔，科技感，未来风格",
        size="1024x1024",
        quality="standard",
        n=1
    )
    print(f"图片URL: {response.data[0].url}")


def list_models():
    """列出可用模型"""
    models = client.models.list()
    print("可用模型列表:")
    for model in models.data[:10]:  # 只显示前10个
        print(f"  - {model.id}")


if __name__ == "__main__":
    print("=" * 50)
    print("蓝鹰AI网关 - Python示例")
    print("=" * 50)
    
    # 请取消注释想要测试的函数
    # Uncomment the function you want to test
    
    # chat_with_gpt()
    # chat_with_claude()
    # chat_with_gemini()
    # stream_chat()
    # generate_image()
    # list_models()
    
    print("\n请将 YOUR_API_KEY_HERE 替换为您的实际API密钥")
    print("访问 https://ahg.codes 获取API密钥")
