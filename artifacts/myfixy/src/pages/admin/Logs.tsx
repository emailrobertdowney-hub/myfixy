import { useAdminGetLogs } from "@workspace/api-client-react"
import { format } from "date-fns"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AdminLogs() {
  const { data: logs, isLoading } = useAdminGetLogs()

  if (isLoading) return <div className="animate-pulse h-96 bg-white/5 rounded-2xl" />

  const getLevelColor = (level: string) => {
    switch(level.toLowerCase()) {
      case 'error': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'warn': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'info': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default: return 'text-slate-400 bg-slate-800 border-white/5';
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-white mb-8">System Logs</h1>
      
      <div className="glass-panel rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-slate-300 w-24">Level</TableHead>
              <TableHead className="text-slate-300">Message</TableHead>
              <TableHead className="text-slate-300 w-48">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs?.map(log => (
              <TableRow key={log.id} className="border-white/5 hover:bg-white/5 font-mono text-sm">
                <TableCell>
                  <span className={`px-2 py-1 rounded border text-xs font-bold uppercase tracking-wider ${getLevelColor(log.level)}`}>
                    {log.level}
                  </span>
                </TableCell>
                <TableCell className="text-slate-300">{log.message}</TableCell>
                <TableCell className="text-slate-500">
                  {format(new Date(log.createdAt), 'MMM dd HH:mm:ss')}
                </TableCell>
              </TableRow>
            ))}
            {logs?.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-8 text-muted-foreground font-sans">No system logs recorded</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
