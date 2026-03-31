import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Cookie, X } from "lucide-react"
import { Link } from "wouter"

const KEY = "myfixy-cookie-consent"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(t)
    }
    return undefined
  }, [])

  const accept = () => { localStorage.setItem(KEY, "accepted"); setVisible(false) }
  const decline = () => { localStorage.setItem(KEY, "declined"); setVisible(false) }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50"
        >
          <div className="bg-card border border-border rounded-2xl p-5 shadow-2xl shadow-black/40">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <Cookie className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm mb-1">We use cookies</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  We use essential cookies to keep the site running and analytics cookies to understand how you use it.{" "}
                  <Link href="/privacy-policy" className="text-primary hover:underline">Learn more</Link>.
                </p>
              </div>
              <button onClick={decline} className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-0.5">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex gap-3">
              <button
                onClick={decline}
                className="flex-1 py-2 px-4 rounded-xl border border-border text-foreground text-sm font-medium hover:bg-secondary transition-colors"
              >
                Decline
              </button>
              <button
                onClick={accept}
                className="flex-1 py-2 px-4 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
