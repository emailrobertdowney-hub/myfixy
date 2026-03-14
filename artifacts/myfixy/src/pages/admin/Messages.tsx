import { useAdminGetMessages } from "@workspace/api-client-react"
import { format } from "date-fns"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AdminMessages() {
  const { data: messages, isLoading } = useAdminGetMessages()

  if (isLoading) return <div className="animate-pulse h-96 bg-white/5 rounded-2xl" />

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-white mb-8">Contact Messages</h1>
      
      <div className="glass-panel rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-slate-300 w-1/4">Sender</TableHead>
              <TableHead className="text-slate-300 w-1/2">Message</TableHead>
              <TableHead className="text-slate-300">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages?.map(msg => (
              <TableRow key={msg.id} className="border-white/5 hover:bg-white/5">
                <TableCell className="align-top pt-4">
                  <p className="font-medium text-white">{msg.name}</p>
                  <p className="text-sm text-primary">{msg.email}</p>
                </TableCell>
                <TableCell className="align-top pt-4">
                  <p className="text-slate-300 whitespace-pre-wrap">{msg.message}</p>
                </TableCell>
                <TableCell className="align-top pt-4 text-slate-400 text-sm">
                  {format(new Date(msg.createdAt), 'MMM dd, yyyy HH:mm')}
                </TableCell>
              </TableRow>
            ))}
            {messages?.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">No messages found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
