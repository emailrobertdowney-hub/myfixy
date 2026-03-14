import { useAdminGetAnalytics } from "@workspace/api-client-react"
import { BarChart3, Briefcase, Calendar, MessageSquare, TrendingUp } from "lucide-react"

export function AdminDashboard() {
  const { data: analytics, isLoading } = useAdminGetAnalytics()

  if (isLoading || !analytics) {
    return <div className="h-64 flex items-center justify-center animate-pulse bg-white/5 rounded-2xl" />
  }

  const stats = [
    { title: "Total Page Views", value: analytics.totalPageViews, icon: TrendingUp },
    { title: "Total Bookings", value: analytics.totalBookings, icon: Calendar },
    { title: "Total Messages", value: analytics.totalMessages, icon: MessageSquare },
    { title: "Active Services", value: analytics.totalServices, icon: Briefcase },
  ]

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-white mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} className="glass-panel p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
          )
        })}
      </div>

      <div className="glass-panel p-8 rounded-2xl">
        <h3 className="text-xl font-bold text-white mb-6">Recent Activity Events</h3>
        <div className="space-y-4">
          {analytics.recentEvents.map(event => (
            <div key={event.id} className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-white/5">
              <div className="flex flex-col">
                <span className="font-semibold text-white">{event.eventType}</span>
                <span className="text-sm text-muted-foreground">{event.page}</span>
              </div>
              <span className="text-sm text-slate-400">
                {new Date(event.createdAt).toLocaleDateString()} {new Date(event.createdAt).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
