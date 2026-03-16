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
import { PrivacyPolicy } from "./pages/PrivacyPolicy"
import { TermsOfService } from "./pages/TermsOfService"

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
      {/* ── Admin Login (no layout) ── */}
      <Route path="/admin/login" component={AdminLogin} />

      {/* ── Admin Protected Routes (flat, each wrapped in AdminLayout) ── */}
      <Route path="/admin/bookings">
        <AdminLayout><AdminBookings /></AdminLayout>
      </Route>
      <Route path="/admin/messages">
        <AdminLayout><AdminMessages /></AdminLayout>
      </Route>
      <Route path="/admin/services">
        <AdminLayout><AdminServices /></AdminLayout>
      </Route>
      <Route path="/admin/products">
        <AdminLayout><AdminProducts /></AdminLayout>
      </Route>
      <Route path="/admin/analytics">
        <AdminLayout><AdminAnalytics /></AdminLayout>
      </Route>
      <Route path="/admin/logs">
        <AdminLayout><AdminLogs /></AdminLayout>
      </Route>
      <Route path="/admin">
        <AdminLayout><AdminDashboard /></AdminLayout>
      </Route>

      {/* ── Public Routes (each wrapped in PublicLayout) ── */}
      <Route path="/services/:slug">
        <PublicLayout><ServiceDetail /></PublicLayout>
      </Route>
      <Route path="/services">
        <PublicLayout><Services /></PublicLayout>
      </Route>
      <Route path="/products">
        <PublicLayout><Products /></PublicLayout>
      </Route>
      <Route path="/about">
        <PublicLayout><About /></PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout><Contact /></PublicLayout>
      </Route>
      <Route path="/book-service">
        <PublicLayout><BookService /></PublicLayout>
      </Route>
      <Route path="/privacy-policy">
        <PublicLayout><PrivacyPolicy /></PublicLayout>
      </Route>
      <Route path="/terms-of-service">
        <PublicLayout><TermsOfService /></PublicLayout>
      </Route>
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>

      {/* ── 404 ── */}
      <Route component={NotFound} />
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
