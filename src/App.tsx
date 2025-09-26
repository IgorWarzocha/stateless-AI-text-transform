import { useState, useEffect } from 'react'
import { Settings, History, Copy, RotateCcw, Zap } from 'lucide-react'
import type { ApiConfig, TransformationRequest } from './types'
import { transformText } from './lib/api'
import { saveApiConfig, loadApiConfig, saveToHistory, getHistory, clearHistory } from './lib/storage'
import { presetPrompts } from './lib/presets'
import SettingsModal from './components/SettingsModal'
import HistorySidebar from './components/HistorySidebar'
import { ThemeProvider } from './components/ThemeProvider'
import { ModeToggle } from './components/ModeToggle'

const defaultConfig: ApiConfig = {
  baseUrl: 'https://api.openai.com/v1',
  model: 'gpt-4',
  apiKey: ''
}

function App() {
  const [config, setConfig] = useState<ApiConfig>(defaultConfig)
  const [systemPrompt, setSystemPrompt] = useState('')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [isTransforming, setIsTransforming] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [history, setHistory] = useState<TransformationRequest[]>([])

  useEffect(() => {
    const savedConfig = loadApiConfig()
    if (savedConfig) {
      setConfig(savedConfig)
    }
    setHistory(getHistory())
  }, [])

  const handleSaveConfig = (newConfig: ApiConfig) => {
    setConfig(newConfig)
    saveApiConfig(newConfig)
  }

  const handleTransform = async () => {
    if (!systemPrompt.trim() || !input.trim()) return
    if (!config.baseUrl || !config.model) {
      setShowSettings(true)
      return
    }

    setIsTransforming(true)
    try {
      const result = await transformText(systemPrompt, input, config)
      setOutput(result)
      
      const request: TransformationRequest = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        systemPrompt,
        input,
        output: result,
        config
      }
      
      saveToHistory(request)
      setHistory(getHistory())
    } catch (error) {
      setOutput(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
    setIsTransforming(false)
  }

  const handleClearAll = () => {
    setSystemPrompt('')
    setInput('')
    setOutput('')
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleSelectHistory = (item: TransformationRequest) => {
    setSystemPrompt(item.systemPrompt)
    setInput(item.input)
    setOutput(item.output)
    setShowHistory(false)
  }

  const handleClearHistory = () => {
    clearHistory()
    setHistory([])
    setShowHistory(false)
  }

  const handlePresetSelect = (presetId: string) => {
    const preset = presetPrompts.find(p => p.id === presetId)
    if (preset) {
      setSystemPrompt(preset.prompt)
    }
  }

  return (
    <ThemeProvider defaultTheme="system" storageKey="text-transform-theme">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border dark:border-gray-700">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Text Transform</h1>
              <div className="flex gap-2">
                <ModeToggle />
                <button
                  onClick={() => setShowHistory(true)}
                  className="flex items-center gap-2 px-3 py-2 text-sm border rounded hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <History size={16} />
                  History
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="flex items-center gap-2 px-3 py-2 text-sm border rounded hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <Settings size={16} />
                  Settings
                </button>
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-2 px-3 py-2 text-sm border rounded hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <RotateCcw size={16} />
                  Clear All
                </button>
              </div>
            </div>

            <div className="flex gap-2 mb-4">
              <select
                onChange={(e) => handlePresetSelect(e.target.value)}
                className="px-3 py-2 text-sm border rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
                value=""
              >
                <option value="">Select Preset...</option>
                {presetPrompts.map(preset => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                System Prompt
              </label>
              <textarea
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder="Enter your transformation instructions..."
                className="w-full h-24 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Input Text
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter text to transform..."
                className="w-full h-32 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-400"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleTransform}
                disabled={!systemPrompt.trim() || !input.trim() || isTransforming}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Zap size={16} />
                {isTransforming ? 'Transforming...' : 'Transform'}
              </button>
              
              {output && (
                <button
                  onClick={() => handleCopy(output)}
                  className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600"
                >
                  <Copy size={16} />
                  Copy Output
                </button>
              )}
            </div>

              {output && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Output
                </label>
                <div className="w-full min-h-32 p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 whitespace-pre-wrap">
                  {output}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        config={config}
        onSave={handleSaveConfig}
      />

      <HistorySidebar
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        history={history}
        onSelectHistory={handleSelectHistory}
        onClearHistory={handleClearHistory}
      />
      </div>
    </ThemeProvider>
  )
}

export default App
