import { useState } from "react"
import { useAdminGetMessages } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { format } from "date-fns"
import { Mail, MailOpen, MailX } from "lucide-react"

const API_BASE = import.meta.env.VITE_API_URL ?? ""

export function AdminMessages() {
  const { data: messages, isLoading } = useAdminGetMessages()
  const queryClient = useQueryClient()
  const [toggling, setToggling] = useState<number | null>(null)

  const toggleRead = async (id: number, current: boolean) => {
    setToggling(id)
    try {
      await fetch(`${API_BASE}/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ read: !current }),
      })
      queryClient.invalidateQueries({ queryKey: ["/api/admin/messages"] })
    } finally {
      setToggling(null)
    }
  }

  if (isLoading) return <div className="animate-pulse h-96 bg-muted/30 rounded-2xl" />

  const unread = messages?.filter(m => !m.read).length ?? 0

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {messages?.length ?? 0} total
            {unread > 0 && <span className="ml-2 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-semibold">{unread} unread</span>}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {messages?.map(msg => (
          <div
            key={msg.id}
            className={`rounded-2xl border p-6 transition-colors ${
              msg.read
                ? "bg-card border-border opacity-70"
                : "bg-card border-primary/25"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.read ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"
                }`}>
                  {msg.read ? <MailOpen className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <span className="font-semibold text-foreground">{msg.name}</span>
                    {!msg.read && <span className="text-xs font-semibold text-primary bg-primary/15 px-2 py-0.5 rounded-full">New</span>}
                    <a href={`mailto:${msg.email}`} className="text-sm text-primary hover:underline truncate">{msg.email}</a>
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  <p className="text-muted-foreground text-xs mt-2">{format(new Date(msg.createdAt), "MMM dd, yyyy 'at' HH:mm")}</p>
                </div>
              </div>
              <button
                onClick={() => toggleRead(msg.id, msg.read ?? false)}
                disabled={toggling === msg.id}
                title={msg.read ? "Mark as unread" : "Mark as read"}
                className={`p-2 rounded-lg shrink-0 transition-colors ${
                  msg.read
                    ? "text-muted-foreground hover:text-foreground hover:bg-muted"
                    : "text-primary hover:text-foreground hover:bg-primary/20"
                }`}
              >
                {msg.read ? <MailX className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
              </button>
            </div>
          </div>
        ))}
        {messages?.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Mail className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-lg font-medium mb-1">No messages yet</p>
            <p className="text-sm">Messages from your contact form will appear here.</p>
          </div>
        )}
      </div>
    </div>
  )
}
