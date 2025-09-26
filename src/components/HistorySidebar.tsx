import { X, Clock, Copy } from 'lucide-react'
import type { TransformationRequest } from '../types'

interface HistorySidebarProps {
  isOpen: boolean
  onClose: () => void
  history: TransformationRequest[]
  onSelectHistory: (item: TransformationRequest) => void
  onClearHistory: () => void
}

export default function HistorySidebar({ 
  isOpen, 
  onClose, 
  history, 
  onSelectHistory, 
  onClearHistory 
}: HistorySidebarProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex z-50">
      <div className="bg-white dark:bg-gray-800 w-96 h-full overflow-hidden flex flex-col">
        <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between">
          <h2 className="text-lg font-semibold dark:text-gray-100">History</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {history.length === 0 ? (
            <div className="text-gray-500 dark:text-gray-400 text-center py-8">
              No transformations yet
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="border dark:border-gray-700 rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                  onClick={() => onSelectHistory(item)}
                >
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <Clock size={12} />
                    {new Date(item.timestamp).toLocaleString()}
                  </div>
                  
                  <div className="text-sm font-medium mb-1 truncate">
                    {item.systemPrompt.slice(0, 50)}...
                  </div>
                  
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                    {item.input.slice(0, 100)}...
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded">
                      {item.config.model}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        copyToClipboard(item.output)
                      }}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {history.length > 0 && (
          <div className="p-4 border-t dark:border-gray-700">
            <button
              onClick={onClearHistory}
              className="w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              Clear History
            </button>
          </div>
        )}
      </div>
      
      <div className="flex-1" onClick={onClose} />
    </div>
  )
}