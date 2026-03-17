import { ReactNode } from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { ScrollToTop } from "../ScrollToTop"
import { CookieBanner } from "../CookieBanner"
import { BackToTop } from "../BackToTop"
import { Chatbot } from "../Chatbot"
import { motion } from "framer-motion"

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <ScrollToTop />
      <Navbar />
      <motion.main 
        className="flex-grow pt-24"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {children}
      </motion.main>
      <Footer />
      <CookieBanner />
      <BackToTop />
      <Chatbot />
    </div>
  )
}
