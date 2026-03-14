import { useEffect } from "react"
import { useLocation } from "wouter"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import { useGetServices, useCreateBooking } from "@workspace/api-client-react"
import { Loader2 } from "lucide-react"

const bookingSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(5, "Phone is required"),
  company: z.string().min(2, "Company is required"),
  serviceId: z.coerce.number().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget"),
  timeline: z.string().min(1, "Please select a timeline"),
  description: z.string().min(10, "Please provide more details about your project"),
})

type BookingFormValues = z.infer<typeof bookingSchema>

export function BookService() {
  const [_, setLocation] = useLocation()
  const { data: services } = useGetServices()
  const { mutateAsync: createBooking, isPending } = useCreateBooking()

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: "", email: "", phone: "", company: "",
      serviceId: 0, budget: "", timeline: "", description: ""
    }
  })

  useEffect(() => {
    const search = new URLSearchParams(window.location.search)
    const sid = search.get('serviceId')
    if (sid) {
      form.setValue('serviceId', parseInt(sid, 10))
    }
  }, [form])

  const onSubmit = async (data: BookingFormValues) => {
    try {
      await createBooking({ data })
      alert("Booking request submitted successfully! We will contact you soon.")
      setLocation("/")
    } catch (err) {
      alert("Failed to submit booking. Please try again.")
    }
  }

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Start a Project</h1>
          <p className="text-lg text-muted-foreground">Tell us about your needs and we'll craft the perfect solution.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 md:p-10 rounded-3xl"
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Full Name</label>
                <input 
                  {...form.register("customerName")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="John Doe"
                />
                {form.formState.errors.customerName && <p className="text-destructive text-xs">{form.formState.errors.customerName.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email Address</label>
                <input 
                  {...form.register("email")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email && <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Phone Number</label>
                <input 
                  {...form.register("phone")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="+1 (555) 000-0000"
                />
                {form.formState.errors.phone && <p className="text-destructive text-xs">{form.formState.errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Company Name</label>
                <input 
                  {...form.register("company")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Acme Corp"
                />
                {form.formState.errors.company && <p className="text-destructive text-xs">{form.formState.errors.company.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Service Needed</label>
              <select 
                {...form.register("serviceId")}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
              >
                <option value={0}>Select a service...</option>
                {services?.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              {form.formState.errors.serviceId && <p className="text-destructive text-xs">{form.formState.errors.serviceId.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Budget Range</label>
                <select 
                  {...form.register("budget")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                >
                  <option value="">Select range...</option>
                  <option value="Under $5K">Under $5K</option>
                  <option value="$5K-$15K">$5K-$15K</option>
                  <option value="$15K-$50K">$15K-$50K</option>
                  <option value="$50K+">$50K+</option>
                </select>
                {form.formState.errors.budget && <p className="text-destructive text-xs">{form.formState.errors.budget.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Desired Timeline</label>
                <select 
                  {...form.register("timeline")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                >
                  <option value="">Select timeline...</option>
                  <option value="ASAP">ASAP</option>
                  <option value="1-3 months">1-3 months</option>
                  <option value="3-6 months">3-6 months</option>
                  <option value="6+ months">6+ months</option>
                </select>
                {form.formState.errors.timeline && <p className="text-destructive text-xs">{form.formState.errors.timeline.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Project Description</label>
              <textarea 
                {...form.register("description")}
                rows={5}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                placeholder="Tell us about your goals, current challenges, and what you hope to achieve..."
              />
              {form.formState.errors.description && <p className="text-destructive text-xs">{form.formState.errors.description.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isPending}
              className="w-full py-4 rounded-xl font-bold bg-primary text-white shadow-lg hover:shadow-primary/40 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Submit Request"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
