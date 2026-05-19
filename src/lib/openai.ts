import OpenAI from 'openai';

const openaiApiKey = process.env.OPENAI_API_KEY;

export const openai = openaiApiKey ? new OpenAI({ apiKey: openaiApiKey }) : null;

const SYSTEM_PROMPT = `You are a social media and email marketing content creator for small businesses. Your tone is warm, helpful, and slightly witty. Speak like a friend who actually gets it. NEVER use cheesy corporate language. Keep captions concise (50-200 characters). Every caption needs: a hook, body copy, optional emojis, clear CTA, suggested image, and best platform.`;

export async function generateWithAI({
  prompt,
  system = SYSTEM_PROMPT,
  maxTokens = 3000,
  temperature = 0.8,
}: {
  prompt: string;
  system?: string;
  maxTokens?: number;
  temperature?: number;
}) {
  if (!openai) {
    console.log(`[AI MOCK] Generating content for prompt: ${prompt.substring(0, 80)}...`);
    return `[MOCK] Connect your OpenAI API key to generate real content. Prompt: ${prompt.substring(0, 200)}`;
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "system", content: system }, { role: "user", content: prompt }],
    max_tokens: maxTokens,
    temperature,
  });

  return response.choices[0]?.message?.content || "";
}