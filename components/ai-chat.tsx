'use client'

import { useChat } from '@ai-sdk/react'
import { useState } from 'react'
import { Send, Loader2, Bot, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

export function AIChatComponent() {
  const [isOpen, setIsOpen] = useState(false)
  const { messages, input, setInput, handleSubmit, isLoading } = useChat({
    api: '/api/agriculture-ai',
  })

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    handleSubmit(e)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 flex items-center gap-2 bg-accent text-accent-foreground px-4 py-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
      >
        <Bot className="w-5 h-5" />
        <span>Ask AI Advisor</span>
      </button>
    )
  }

  return (
    <Card className="fixed bottom-4 right-4 w-96 max-h-96 shadow-2xl flex flex-col">
      <div className="bg-accent text-accent-foreground px-4 py-3 flex items-center justify-between rounded-t-lg">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5" />
          <span className="font-semibold">Agriculture AI Advisor</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-accent-foreground hover:opacity-80"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground text-sm py-8">
            <p className="font-semibold mb-2">Welcome to Agriculture AI Advisor!</p>
            <p>Ask me questions about:</p>
            <ul className="text-xs mt-2 space-y-1">
              <li>Crop cultivation and pest management</li>
              <li>Soil health and irrigation</li>
              <li>Weather and seasonal planning</li>
              <li>Farm equipment and techniques</li>
              <li>Government programs and subsidies</li>
            </ul>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <Bot className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
              )}
              <div
                className={`max-w-xs rounded-lg px-3 py-2 text-sm ${
                  msg.role === 'user'
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-foreground'
                }`}
              >
                {msg.parts
                  ? msg.parts
                      .filter((p) => p.type === 'text')
                      .map((p, i) => <span key={i}>{(p as { type: 'text'; text: string }).text}</span>)
                  : msg.content}
              </div>
              {msg.role === 'user' && (
                <User className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex gap-3">
            <Bot className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
            <div className="bg-muted rounded-lg px-3 py-2 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm text-muted-foreground">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about farming..."
          disabled={isLoading}
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={isLoading || !input.trim()}
          size="icon"
          className="bg-accent text-accent-foreground hover:opacity-90"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </Card>
  )
}
