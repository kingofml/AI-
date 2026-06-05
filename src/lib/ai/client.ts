// ─── AI API Client (DeepSeek via OpenAI-compatible API) ───

const DEEPSEEK_BASE_URL = 'https://api.deepseek.com/v1/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

function getApiKey(): string {
  const key = process.env.DEEPSEEK_API_KEY || process.env.ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error(
      '未设置 DEEPSEEK_API_KEY 环境变量。请在 .env.local 中添加: DEEPSEEK_API_KEY=your-key'
    );
  }
  return key;
}

interface ChatCompletionResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

// 统一的 AI 调用封装
export async function callClaude(systemPrompt: string, userMessage: string): Promise<string> {
  const apiKey = getApiKey();

  const response = await fetch(DEEPSEEK_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: DEEPSEEK_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      max_tokens: 1024,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek API 错误 (${response.status}): ${errorText}`);
  }

  const data: ChatCompletionResponse = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('AI 返回了空响应');
  }

  return content;
}
