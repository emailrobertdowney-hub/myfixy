import { ReactNode, useEffect } from "react"
import { Link, useLocation } from "wouter"
import { useAdminMe, useAdminLogout } from "@workspace/api-client-react"
import { motion } from "framer-motion"
import { 
  LayoutDashboard, Calendar, MessageSquare, 
  Briefcase, Package, BarChart3, Terminal, LogOut, Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

const ADMIN_LINKS = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Bookings", href: "/admin/bookings", icon: Calendar },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare },
  { name: "Services", href: "/admin/services", icon: Briefcase },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Logs", href: "/admin/logs", icon: Terminal },
]

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation()
  const { data: user, isLoading, isError } = useAdminMe({
    query: { retry: false }
  })
  const logoutMutation = useAdminLogout()

  useEffect(() => {
    if (!isLoading && (isError || !user)) {
      setLocation("/admin/login")
    }
  }, [isLoading, isError, user, setLocation])

  if (isLoading || (!user && !isError)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    )
  }

  if (isError || !user) {
    return null
  }

  const handleLogout = async () => {
    await logoutMutation.mutateAsync()
    setLocation("/admin/login")
  }

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card hidden md:flex flex-col">
        <div className="p-6 border-b border-white/5">
          <Link href="/admin" className="flex items-center gap-2">
            <img src="/logo.png" alt="MyFixY" className="h-9 w-auto object-contain" />
          </Link>
          <p className="text-xs text-muted-foreground mt-2 font-medium uppercase tracking-wider">Admin Panel</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon
            const isActive = location === link.href
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                {link.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="px-3 py-3 mb-2 bg-white/5 rounded-lg">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Logged in as</p>
            <p className="text-sm font-semibold truncate text-white">{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            {logoutMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogOut className="w-5 h-5" />}
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-white/5 bg-card/50 backdrop-blur-sm flex items-center px-8 md:hidden">
          <span className="font-display font-bold text-lg text-white">MyFixY Admin</span>
        </header>
        <div className="flex-1 overflow-auto p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto space-y-8"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
