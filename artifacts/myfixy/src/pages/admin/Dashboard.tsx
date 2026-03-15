import { useAdminGetAnalytics } from "@workspace/api-client-react"
import { BarChart3, Briefcase, Calendar, MessageSquare, TrendingUp, ArrowRight } from "lucide-react"
import { Link } from "wouter"

export function AdminDashboard() {
  const { data: analytics, isLoading } = useAdminGetAnalytics()

  if (isLoading || !analytics) {
    return <div className="h-64 flex items-center justify-center animate-pulse bg-white/5 rounded-2xl" />
  }

  const stats = [
    { title: "Total Page Views", value: analytics.totalPageViews, icon: TrendingUp, href: "/admin/analytics", color: "from-blue-500/20 to-blue-600/10", iconColor: "text-blue-400" },
    { title: "Total Bookings", value: analytics.totalBookings, icon: Calendar, href: "/admin/bookings", color: "from-orange-500/20 to-orange-600/10", iconColor: "text-orange-400" },
    { title: "Total Messages", value: analytics.totalMessages, icon: MessageSquare, href: "/admin/messages", color: "from-green-500/20 to-green-600/10", iconColor: "text-green-400" },
    { title: "Active Services", value: analytics.totalServices, icon: Briefcase, href: "/admin/services", color: "from-purple-500/20 to-purple-600/10", iconColor: "text-purple-400" },
  ]

  const quickLinks = [
    { label: "Manage Bookings", href: "/admin/bookings", icon: Calendar, description: "View and update booking statuses" },
    { label: "Read Messages", href: "/admin/messages", icon: MessageSquare, description: "Contact form submissions" },
    { label: "Edit Services", href: "/admin/services", icon: Briefcase, description: "Add, edit, or remove services" },
    { label: "View Analytics", href: "/admin/analytics", icon: BarChart3, description: "Charts and event tracking" },
  ]

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Dashboard Overview</h1>
      <p className="text-muted-foreground mb-8">Welcome back. Here's what's happening.</p>

      {/* Stat Cards — clickable */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <Link key={i} href={stat.href}>
              <div className={`bg-gradient-to-br ${stat.color} border border-white/5 p-5 rounded-2xl cursor-pointer hover:border-white/15 hover:scale-[1.02] transition-all group`}>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center ${stat.iconColor}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-xs font-medium text-muted-foreground mb-1">{stat.title}</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white">{stat.value}</h3>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick Navigation — visible on mobile where sidebar is hidden */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 md:hidden">
        <h2 className="col-span-full text-sm font-semibold text-muted-foreground uppercase tracking-wider">Quick Navigation</h2>
        {quickLinks.map((link) => {
          const Icon = link.icon
          return (
            <Link key={link.href} href={link.href}>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/15 transition-all cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white text-sm">{link.label}</p>
                  <p className="text-xs text-muted-foreground truncate">{link.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white/5 border border-white/5 p-6 md:p-8 rounded-2xl">
        <h3 className="text-lg md:text-xl font-bold text-white mb-6">Recent Activity</h3>
        {analytics.recentEvents.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No activity yet. Events will appear here as visitors use the site.</p>
        ) : (
          <div className="space-y-3">
            {analytics.recentEvents.map(event => (
              <div key={event.id} className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-white/5 gap-4">
                <div className="flex flex-col min-w-0">
                  <span className="font-semibold text-white text-sm truncate">{event.eventType}</span>
                  <span className="text-xs text-muted-foreground truncate">{event.page}</span>
                </div>
                <span className="text-xs text-slate-400 flex-shrink-0">
                  {new Date(event.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
