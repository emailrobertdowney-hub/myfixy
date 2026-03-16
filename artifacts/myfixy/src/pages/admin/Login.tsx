import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useLocation } from "wouter"
import { useAdminLogin } from "@workspace/api-client-react"
import { Loader2, Lock } from "lucide-react"

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
})

export function AdminLogin() {
  const [_, setLocation] = useLocation()
  const { mutateAsync: login, isPending } = useAdminLogin()

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  })

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    try {
      const res = await login({ data })
      if (res.success) {
        setLocation("/admin")
      }
    } catch {
      form.setError("root", { message: "Invalid credentials. Please try again." })
    }
  }

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <div className="w-full max-w-md bg-card border border-border shadow-xl p-8 rounded-3xl relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Admin Portal</h1>
          <p className="text-muted-foreground text-sm">Sign in to manage MyFixY</p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email Address</label>
            <input
              {...form.register("email")}
              className={inputClass}
              placeholder="admin@myfixy.com"
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Password</label>
            <input
              type="password"
              {...form.register("password")}
              className={inputClass}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          {form.formState.errors.root && (
            <p className="text-destructive text-sm bg-destructive/10 px-4 py-3 rounded-xl">{form.formState.errors.root.message}</p>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3.5 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Secure Login"}
          </button>
        </form>
      </div>
    </div>
  )
}
