export interface ApiConfig {
  baseUrl: string
  model: string
  apiKey: string
  temperature?: number
  maxTokens?: number
}

export interface TransformationRequest {
  id: string
  timestamp: number
  systemPrompt: string
  input: string
  output: string
  config: ApiConfig
}

export interface PresetPrompt {
  id: string
  name: string
  prompt: string
}