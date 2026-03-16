import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { useGetServices, useCreateBooking } from "@workspace/api-client-react"
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react"
import { Link } from "wouter"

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
  const { data: services } = useGetServices()
  const { mutateAsync: createBooking, isPending } = useCreateBooking()
  const [submitted, setSubmitted] = useState(false)

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: "", email: "", phone: "", company: "",
      serviceId: 0, budget: "", timeline: "", description: ""
    }
  })

  useEffect(() => {
    const search = new URLSearchParams(window.location.search)
    const sid = search.get("serviceId")
    if (sid) form.setValue("serviceId", parseInt(sid, 10))
  }, [form])

  const onSubmit = async (data: BookingFormValues) => {
    try {
      await createBooking({ data })
      setSubmitted(true)
      form.reset()
    } catch {
      form.setError("root", { message: "Failed to submit booking. Please try again." })
    }
  }

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
  const selectClass = inputClass + " appearance-none"
  const labelClass = "text-sm font-medium text-foreground"

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Start a Project</h1>
          <p className="text-lg text-muted-foreground">Tell us about your needs and we'll craft the perfect solution.</p>
        </div>

        <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-10 md:p-14 rounded-3xl flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center text-green-400 mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-3">Request Received!</h2>
            <p className="text-muted-foreground text-lg mb-2 max-w-sm">
              Thanks for reaching out. Our team will review your project and get back to you within 1 business day.
            </p>
            <p className="text-sm text-muted-foreground mb-10">Check your inbox — we'll send a confirmation to your email shortly.</p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
              <Link href="/" className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all">
                Back to Home <ArrowRight className="w-4 h-4" />
              </Link>
              <button onClick={() => setSubmitted(false)} className="flex-1 px-6 py-3 border border-border text-foreground rounded-xl font-medium hover:border-primary/40 transition-colors">
                New Request
              </button>
            </div>
          </motion.div>
        ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 md:p-10 rounded-3xl"
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={labelClass}>Full Name</label>
                <input {...form.register("customerName")} className={inputClass} placeholder="John Doe" />
                {form.formState.errors.customerName && <p className="text-destructive text-xs">{form.formState.errors.customerName.message}</p>}
              </div>
              <div className="space-y-2">
                <label className={labelClass}>Email Address</label>
                <input {...form.register("email")} className={inputClass} placeholder="john@example.com" />
                {form.formState.errors.email && <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className={labelClass}>Phone Number</label>
                <input {...form.register("phone")} className={inputClass} placeholder="+1 (555) 000-0000" />
                {form.formState.errors.phone && <p className="text-destructive text-xs">{form.formState.errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <label className={labelClass}>Company Name</label>
                <input {...form.register("company")} className={inputClass} placeholder="Acme Corp" />
                {form.formState.errors.company && <p className="text-destructive text-xs">{form.formState.errors.company.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Service Needed</label>
              <select {...form.register("serviceId")} className={selectClass}>
                <option value={0}>Select a service...</option>
                {services?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              {form.formState.errors.serviceId && <p className="text-destructive text-xs">{form.formState.errors.serviceId.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={labelClass}>Budget Range</label>
                <select {...form.register("budget")} className={selectClass}>
                  <option value="">Select range...</option>
                  <option value="Under $5K">Under $5K</option>
                  <option value="$5K-$15K">$5K-$15K</option>
                  <option value="$15K-$50K">$15K-$50K</option>
                  <option value="$50K+">$50K+</option>
                </select>
                {form.formState.errors.budget && <p className="text-destructive text-xs">{form.formState.errors.budget.message}</p>}
              </div>
              <div className="space-y-2">
                <label className={labelClass}>Desired Timeline</label>
                <select {...form.register("timeline")} className={selectClass}>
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
              <label className={labelClass}>Project Description</label>
              <textarea
                {...form.register("description")}
                rows={5}
                className={inputClass + " resize-none"}
                placeholder="Tell us about your goals, current challenges, and what you hope to achieve..."
              />
              {form.formState.errors.description && <p className="text-destructive text-xs">{form.formState.errors.description.message}</p>}
            </div>

            {form.formState.errors.root && (
              <p className="text-destructive text-sm bg-destructive/10 px-4 py-3 rounded-xl">{form.formState.errors.root.message}</p>
            )}
            <button
              type="submit"
              disabled={isPending}
              className="w-full py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg hover:shadow-primary/40 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Submit Request"}
            </button>
          </form>
        </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  )
}
