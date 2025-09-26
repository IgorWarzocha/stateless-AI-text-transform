import type { PresetPrompt } from '../types'

export const presetPrompts: PresetPrompt[] = [
  {
    id: 'email',
    name: 'Format as Email',
    prompt: 'Convert the following text into a well-structured, professional email. Use proper formatting, clear subject line, and appropriate tone.'
  },
  {
    id: 'summary',
    name: 'Summarize',
    prompt: 'Provide a concise summary of the following text, capturing the key points and main ideas.'
  },
  {
    id: 'bullets',
    name: 'Bullet Points',
    prompt: 'Convert the following text into clear, organized bullet points that highlight the main information.'
  },
  {
    id: 'formal',
    name: 'Make Formal',
    prompt: 'Rewrite the following text in a formal, professional tone while maintaining the original meaning.'
  },
  {
    id: 'casual',
    name: 'Make Casual',
    prompt: 'Rewrite the following text in a casual, friendly tone while keeping the same information.'
  },
  {
    id: 'expand',
    name: 'Expand Ideas',
    prompt: 'Expand on the following text by adding relevant details, examples, and explanations to make it more comprehensive.'
  }
]