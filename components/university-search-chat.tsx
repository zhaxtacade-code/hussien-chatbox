"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Loader2, FileText, Search, Tag, User } from "lucide-react"
import { researchPapers } from "@/lib/research-data"
import { cn } from "@/lib/utils"

interface ChatMessage {
  id: string
  type: "user" | "bot"
  content: string
  results?: typeof researchPapers
}

const CATEGORIES = [
  "All",
  "Leadership Dynamics",
  "Crisis Management Frameworks",
  "Strategy & Policy",
  "Public Sector & Policy",
  "Research Methodology",
]

export function UniversitySearchChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      type: "bot",
      content:
        "Welcome to Hussien Chatbox! I'm your research assistant for leadership and crisis management. You can search across 21 specialized research papers by title, author, or keywords. How can I help your research today?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSearch = async (e: React.FormEvent | string) => {
    if (typeof e !== "string") e.preventDefault()

    const query = typeof e === "string" ? e : input
    if (!query.trim()) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: query,
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate processing
    setTimeout(() => {
      const queryLower = query.toLowerCase()

      // Split query into keywords and remove common stop words
      const stopWords = new Set([
        "what",
        "is",
        "how",
        "to",
        "in",
        "the",
        "a",
        "an",
        "for",
        "with",
        "of",
        "about",
        "on",
        "can",
        "you",
        "tell",
        "me",
      ])
      const keywords = queryLower.split(/[\s,?.!]+/).filter((word) => word.length > 2 && !stopWords.has(word))

      // If no significant keywords remain (e.g., very short query), fallback to the full query
      const searchTerms = keywords.length > 0 ? keywords : [queryLower]

      const results = researchPapers
        .map((paper) => {
          let score = 0
          const titleLower = paper.title.toLowerCase()
          const summaryLower = paper.summary.toLowerCase()
          const authorLower = paper.author.toLowerCase()
          const tagsLower = paper.tags.map((t) => t.toLowerCase())

          searchTerms.forEach((term) => {
            // Normalize terms for better matching (e.g., charismatic -> charisma)
            const normalizedTerm = term.replace(/ic$|atic$/, "a")

            if (titleLower.includes(term) || titleLower.includes(normalizedTerm)) score += 10
            if (tagsLower.some((tag) => tag.includes(term) || tag.includes(normalizedTerm))) score += 8
            if (summaryLower.includes(term) || summaryLower.includes(normalizedTerm)) score += 3
            if (authorLower.includes(term)) score += 5
          })

          return { ...paper, score }
        })
        .filter((paper) => paper.score > 0)
        .sort((a, b) => b.score - a.score)

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content:
          results.length > 0
            ? `I found ${results.length} research papers related to "${query}":`
            : `I couldn't find any specific research papers matching "${query}". Try broader terms like "leadership", "crisis", or check the categories.`,
        results: results.length > 0 ? results : undefined,
      }
      setMessages((prev) => [...prev, botMessage])
      setIsLoading(false)
    }, 600)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center pb-2">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full text-xs transition-all",
              activeCategory === cat ? "bg-blue-600 hover:bg-blue-700" : "hover:border-blue-400",
            )}
          >
            {cat}
          </Button>
        ))}
      </div>

      <Card className="flex flex-col h-[600px] shadow-xl border-blue-100 overflow-hidden">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={cn(
                  "max-w-[85%] px-4 py-3 shadow-sm",
                  message.type === "user"
                    ? "bg-blue-600 text-white rounded-2xl rounded-tr-none"
                    : "bg-white text-slate-900 rounded-2xl rounded-tl-none border border-blue-100",
                )}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>

                {/* Research Results Display */}
                {message.results && message.results.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 mt-6">
                    {message.results.map((paper) => (
                      <ResearchCard key={paper.id} paper={paper} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white text-slate-900 rounded-2xl rounded-tl-none border border-blue-100 px-4 py-3 flex items-center gap-2 shadow-sm">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span className="text-xs font-medium">Analyzing repository...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-slate-200 bg-white p-4">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by title, author, or research topic..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="pl-10 border-slate-200 focus:border-blue-600 focus:ring-blue-100"
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all hover:scale-105"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-[10px] text-center text-slate-400 mt-2">
            Searching across 21 specialized research documents
          </p>
        </div>
      </Card>
    </div>
  )
}

function ResearchCard({ paper }: { paper: (typeof researchPapers)[0] }) {
  return (
    <div className="bg-white border border-blue-100 rounded-xl p-4 hover:border-blue-300 transition-all group">
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 leading-snug">{paper.title}</h3>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500 font-medium">
            <User className="w-3 h-3" />
            <span>{paper.author}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full" />
            <span className="text-blue-600">{paper.category}</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed mb-4 italic">"{paper.summary}"</p>

      <div className="flex flex-wrap gap-1.5">
        {paper.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px] flex items-center gap-1 font-medium"
          >
            <Tag className="w-2.5 h-2.5" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
