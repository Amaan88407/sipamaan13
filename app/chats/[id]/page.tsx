"use client"

import { useEffect, useRef, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { ArrowLeft, Loader2, MessageCircle } from "lucide-react"

interface Chat {
  id: string
  parentEmail: string
  tutorEmail: string
  createdAt: string
  lastMessageAt: string | null
  lastMessagePreview: string | null
  unreadForParent: number
  unreadForTutor: number
}

interface Message {
  id: string
  chatId: string
  senderRole: "parent" | "teacher"
  text: string
  createdAt: string
  readAt: string | null
}

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isLoggedIn } = useAuth()
  const [chat, setChat] = useState<Chat | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [text, setText] = useState("")
  const bottomRef = useRef<HTMLDivElement | null>(null)
  const chatId = String(params.id)

  const role = user?.role ?? "parent"

  useEffect(() => {
    if (!isLoggedIn || !user) return

    const load = async () => {
      try {
        const params = new URLSearchParams({
          role,
          email: user.email,
        })
        const res = await fetch(`/api/chats/${chatId}/messages?${params.toString()}`, {
          cache: "no-store",
        })
        if (!res.ok) {
          setChat(null)
          setMessages([])
        } else {
          const json = await res.json()
          setChat(json.chat)
          setMessages(json.messages ?? [])
        }
      } finally {
        setLoading(false)
      }
    }

    load()

    const interval = setInterval(load, 5000)
    return () => clearInterval(interval)
  }, [chatId, isLoggedIn, user, role])

  useEffect(() => {
    if (!chat) return
    fetch(`/api/chats/${chat.id}/messages?role=${role}`, {
      method: "PUT",
    }).catch(() => {})
  }, [chat, role])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim() || sending || !user) return

    setSending(true)
    try {
      const res = await fetch(`/api/chats/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text.trim(),
          senderRole: role,
        }),
      })
      if (res.ok) {
        const json = await res.json()
        setChat(json.chat)
        setMessages((prev) => [...prev, json.message])
        setText("")
      }
    } finally {
      setSending(false)
    }
  }

  if (!isLoggedIn || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
        <div className="mx-auto max-w-md text-center">
          <p className="text-sm text-muted-foreground">
            Please log in to view this conversation.
          </p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    )
  }

  if (!chat) {
    return (
      <div className="bg-background px-4 py-8 md:py-12">
        <div className="mx-auto max-w-3xl">
          <button
            type="button"
            onClick={() => router.push("/chats")}
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </button>
          <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
            <MessageCircle className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">
              Conversation not found
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              It may have been removed or you may not have access to it.
            </p>
          </div>
        </div>
      </div>
    )
  }

  const otherParty =
    role === "parent" ? chat.tutorEmail : chat.parentEmail

  return (
    <div className="bg-background px-4 py-8 md:py-12">
      <div className="mx-auto flex h-[70vh] max-w-3xl flex-col rounded-2xl border border-border bg-card shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <button
            type="button"
            onClick={() => router.push("/chats")}
            className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-sm font-semibold text-foreground">
              {otherParty}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {role === "parent" ? "Tutor" : "Parent"}
            </span>
          </div>
          <div className="w-10" />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {messages.length === 0 ? (
            <div className="mt-8 text-center text-xs text-muted-foreground">
              No messages yet. Say hello to start the conversation.
            </div>
          ) : (
            messages.map((m) => {
              const isMe = m.senderRole === role
              return (
                <div
                  key={m.id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs ${
                      isMe
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {m.text}
                    </p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] opacity-80">
                      <span>
                        {new Date(m.createdAt).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {isMe && (
                        <span>
                          {m.readAt ? "Seen" : "Sent"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="border-t border-border px-4 py-3"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
            />
            <button
              type="submit"
              disabled={sending || !text.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
            >
              {sending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

