import type { ApiConfig, TransformationRequest } from '../types'

const API_CONFIG_KEY = 'text-transform-api-config'
const HISTORY_KEY = 'text-transform-history'

export function saveApiConfig(config: ApiConfig): void {
  localStorage.setItem(API_CONFIG_KEY, JSON.stringify(config))
}

export function loadApiConfig(): ApiConfig | null {
  const stored = localStorage.getItem(API_CONFIG_KEY)
  return stored ? JSON.parse(stored) : null
}

export function saveToHistory(request: TransformationRequest): void {
  const history = getHistory()
  history.unshift(request)
  if (history.length > 100) {
    history.splice(100)
  }
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function getHistory(): TransformationRequest[] {
  const stored = localStorage.getItem(HISTORY_KEY)
  return stored ? JSON.parse(stored) : []
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY)
}