'use client'

import { useState } from 'react'
import { sendMessage } from '../lib/api'
import { timeStamp } from 'node:console'
import { useEffect, useRef } from 'react'

export default function ChatBox({ setLogs }: any) {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState<any[]>([
    {
      role: 'assistant',
      content:
        'Hello! I can help process your refund requests. Please provide your order ID.',
    },
  ])

  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [messages])

  async function handleSend() {
    if (!message.trim()) return

    const currentMessage = message

    const userMessage = {
      role: 'user',
      content: currentMessage,
      timeStamp: new Date().toLocaleTimeString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setMessage('')
    setLoading(true)

    try {
      const data = await sendMessage(currentMessage)
      // Timestamps
      const botMessage = {
        role: 'assistant',
        content: data.reply,
        decision: data.decision,
        timestamp: new Date().toLocaleTimeString(),
      }

      setMessages((prev) => [...prev, botMessage])

      setLogs(data.logs || [])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Something went wrong while processing your request.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-[#0B1120] text-white">
      {/* HEADER */}
      <div className="border-b border-white/10 bg-[#111827]/80 backdrop-blur-xl px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              AI Refund Agent
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              Automated e-commerce support workflow
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

            <span className="text-sm text-emerald-400">
              Online
            </span>
          </div>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === 'user'
                ? 'justify-end'
                : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-5 py-4 shadow-xl border ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 border-blue-400/20'
                  : 'bg-[#1E293B] border-white/10'
              }`}
            >
              <div className="text-sm leading-7 whitespace-pre-wrap">
                {/* Decision Badge */}
                <div className="space-y-3">
                  {msg.decision && (
                    <div
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                        msg.decision === 'APPROVED'
                          ? 'bg-green-500/20 text-green-400 border border-green-500/20'
                          : msg.decision === 'DENIED'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/20'
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20'
                      }`}
                    >
                      {msg.decision}
                    </div>
                  )}

                  <div>{msg.content}</div>
                  <div className="text-[11px] text-gray-400 mt-3">
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* LOADING */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#1E293B] border border-white/10 rounded-2xl px-5 py-4 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-100" />
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT AREA */}
      <div className="border-t border-white/10 bg-[#111827]/80 backdrop-blur-xl px-6 py-5">
        <div className="flex items-center gap-3">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSend()
              }
            }}
            placeholder="Request refund for order #102"
            className="flex-1 rounded-2xl border border-white/10 bg-[#1E293B] px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-medium shadow-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}