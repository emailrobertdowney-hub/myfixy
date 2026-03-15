import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import { useCreateContactMessage } from "@workspace/api-client-react"
import { Mail, MapPin, Phone, Loader2 } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message is required"),
})

export function Contact() {
  const { mutateAsync: sendMessage, isPending } = useCreateContactMessage()
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" }
  })

  const onSubmit = async (data: z.infer<typeof contactSchema>) => {
    try {
      await sendMessage({ data })
      alert("Message sent successfully!")
      form.reset()
    } catch {
      alert("Failed to send message.")
    }
  }

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-12">
              Have a question or want to discuss a potential partnership? We'd love to hear from you.
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email Us", value: "hello@myfixy.com" },
                { icon: Phone, label: "Call Us", value: "+1 (800) 123-4567" },
                { icon: MapPin, label: "Office", value: "San Francisco, CA" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-6 p-6 rounded-2xl glass-panel">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold mb-1">{label}</h4>
                    <p className="text-muted-foreground">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-foreground mb-8">Send a Message</h3>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Name</label>
                <input {...form.register("name")} className={inputClass} placeholder="Your Name" />
                {form.formState.errors.name && <p className="text-destructive text-xs">{form.formState.errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <input {...form.register("email")} className={inputClass} placeholder="you@company.com" />
                {form.formState.errors.email && <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <textarea
                  {...form.register("message")}
                  rows={6}
                  className={inputClass + " resize-none"}
                  placeholder="How can we help?"
                />
                {form.formState.errors.message && <p className="text-destructive text-xs">{form.formState.errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg hover:shadow-primary/40 transition-all hover:-translate-y-1 disabled:opacity-50 flex items-center justify-center"
              >
                {isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
