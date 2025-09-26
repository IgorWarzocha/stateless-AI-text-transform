import type { ApiConfig } from '../types'

export async function transformText(
  systemPrompt: string,
  userInput: string,
  config: ApiConfig
): Promise<string> {
  const response = await fetch(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(config.apiKey && { 'Authorization': `Bearer ${config.apiKey}` })
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userInput }
      ],
      ...(config.temperature !== undefined && { temperature: config.temperature }),
      ...(config.maxTokens !== undefined && { max_tokens: config.maxTokens })
    })
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content || 'No response received'
}

export async function testApiConnection(config: ApiConfig): Promise<boolean> {
  try {
    await transformText('You are a helpful assistant.', 'Hello', config)
    return true
  } catch {
    return false
  }
}