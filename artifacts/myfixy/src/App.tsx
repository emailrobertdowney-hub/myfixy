import { Switch, Route, Router as WouterRouter } from "wouter"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import NotFound from "@/pages/not-found"

// Layouts
import { PublicLayout } from "./components/layout/PublicLayout"
import { AdminLayout } from "./components/layout/AdminLayout"

// Public Pages
import { Home } from "./pages/Home"
import { Services } from "./pages/Services"
import { ServiceDetail } from "./pages/ServiceDetail"
import { Products } from "./pages/Products"
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"
import { BookService } from "./pages/BookService"

// Admin Pages
import { AdminLogin } from "./pages/admin/Login"
import { AdminDashboard } from "./pages/admin/Dashboard"
import { AdminBookings } from "./pages/admin/Bookings"
import { AdminMessages } from "./pages/admin/Messages"
import { AdminServices } from "./pages/admin/Services"
import { AdminProducts } from "./pages/admin/Products"
import { AdminAnalytics } from "./pages/admin/Analytics"
import { AdminLogs } from "./pages/admin/Logs"

const queryClient = new QueryClient()

function Router() {
  return (
    <Switch>
      {/* Admin Login Route (No layout) */}
      <Route path="/admin/login" component={AdminLogin} />

      {/* Admin Protected Routes (AdminLayout) */}
      <Route path="/admin*">
        <AdminLayout>
          <Switch>
            <Route path="/admin" component={AdminDashboard} />
            <Route path="/admin/bookings" component={AdminBookings} />
            <Route path="/admin/messages" component={AdminMessages} />
            <Route path="/admin/services" component={AdminServices} />
            <Route path="/admin/products" component={AdminProducts} />
            <Route path="/admin/analytics" component={AdminAnalytics} />
            <Route path="/admin/logs" component={AdminLogs} />
          </Switch>
        </AdminLayout>
      </Route>

      {/* Public Routes (PublicLayout) */}
      <Route path="*">
        <PublicLayout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/services/:slug" component={ServiceDetail} />
            <Route path="/products" component={Products} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/book-service" component={BookService} />
            <Route component={NotFound} />
          </Switch>
        </PublicLayout>
      </Route>
    </Switch>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App
