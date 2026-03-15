import { ReactNode, useEffect, useState } from "react"
import { Link, useLocation } from "wouter"
import { useAdminMe, useAdminLogout } from "@workspace/api-client-react"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard, Calendar, MessageSquare,
  Briefcase, Package, BarChart3, Terminal, LogOut, Loader2,
  Menu, X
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
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: user, isLoading, isError } = useAdminMe({ query: { retry: false } })
  const logoutMutation = useAdminLogout()

  useEffect(() => {
    if (!isLoading && (isError || !user)) {
      setLocation("/admin/login")
    }
  }, [isLoading, isError, user, setLocation])

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  if (isLoading || (!user && !isError)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    )
  }

  if (isError || !user) return null

  const handleLogout = async () => {
    await logoutMutation.mutateAsync()
    setLocation("/admin/login")
  }

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/admin" className="flex items-center gap-2">
          <img src="/logo.png" alt="MyFixY" className="h-12 w-auto object-contain" />
        </Link>
        <p className="text-xs text-muted-foreground mt-2 font-medium uppercase tracking-wider">Admin Panel</p>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {ADMIN_LINKS.map((link) => {
          const Icon = link.icon
          const isActive = link.href === "/admin"
            ? location === "/admin"
            : location.startsWith(link.href)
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
              <Icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground")} />
              {link.name}
            </Link>
          )
        })}
      </nav>

      {/* User + Logout */}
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
    </>
  )

  return (
    <div className="min-h-screen flex bg-background text-foreground">

      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card hidden md:flex flex-col flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Overlay Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-72 bg-card border-r border-white/10 flex flex-col md:hidden shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="h-14 border-b border-white/5 bg-card/80 backdrop-blur-sm flex items-center justify-between px-4 md:hidden sticky top-0 z-30">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg text-muted-foreground hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <img src="/logo.png" alt="MyFixY" className="h-7 w-auto object-contain" />
          <div className="w-9" /> {/* spacer to centre logo */}
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="max-w-6xl mx-auto space-y-8"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
