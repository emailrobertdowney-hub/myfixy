import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Link } from "wouter"
import { Lightbulb, Handshake, ShieldCheck, Zap, ArrowRight, Users, Star, CheckCircle } from "lucide-react"

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
})

function CountUp({ to, suffix = "", duration = 1800 }: { to: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(to / (duration / 16))
    const timer = setInterval(() => {
      start = Math.min(start + step, to)
      setCount(start)
      if (start >= to) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, to, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const STATS = [
  { to: 150, suffix: "+", label: "Projects Delivered" },
  { to: 8, suffix: "+", label: "Years of Experience" },
  { to: 98, suffix: "%", label: "Client Satisfaction" },
  { to: 40, suffix: "+", label: "Enterprise Clients" },
]

const VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "We embrace emerging technology without recklessness — every decision is grounded in measurable business impact.",
    img: "service-automation-ai.png",
  },
  {
    icon: Handshake,
    title: "True Partnership",
    desc: "We embed ourselves in your team, align with your goals, and hold ourselves accountable for your outcomes.",
    img: "service-product-design.png",
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality",
    desc: "Every line of code and every pixel passes rigorous standards before it reaches your users.",
    img: "service-security-compliance.png",
  },
  {
    icon: Zap,
    title: "Speed with Substance",
    desc: "We move fast — but never at the cost of reliability, security, or scalability.",
    img: "service-product-engineering.png",
  },
]

export function About() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/about-hero.png`}
          alt="About MyFixY"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-primary/20 text-primary border border-primary/30 mb-6">
              Our Story
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              We Are <span className="text-primary">MyFixY</span>
            </h1>
            <p className="text-xl text-white/75 max-w-xl mx-auto leading-relaxed">
              Engineering excellence, design thinking, and relentless innovation — delivered as a team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="bg-card border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s, i) => (
            <motion.div key={s.label} {...fade(i * 0.08)}>
              <p className="text-4xl font-display font-extrabold text-primary mb-1">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Mission ── */}
      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div {...fade()}>
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">Who We Are</span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mt-3 mb-6 leading-tight">
                Building software that <span className="text-primary">actually works</span> for you
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                At MyFixY, we believe software should be an enabler, not a bottleneck. Our mission is to empower businesses by architecting robust, scalable, and beautiful digital systems that solve complex problems gracefully.
              </p>
              <Link href="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Explore our services <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div {...fade(0.15)} className="space-y-4">
              {[
                "Full-stack product engineering from idea to launch",
                "Automation systems that replace repetitive manual work",
                "UX-led design that converts and retains users",
                "Ongoing partnership — not a one-time handoff",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-muted-foreground">{item}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Two feature cards with background images ── */}
      <section className="pb-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fade()} className="text-center mb-14">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">How We Work</span>
            <h2 className="font-display text-4xl text-foreground mt-3">What Sets Us Apart</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 — Innovation First */}
            <motion.div {...fade(0.05)} className="relative rounded-3xl overflow-hidden h-80 group">
              <img
                src={`${import.meta.env.BASE_URL}images/service-systems-architecture.png`}
                alt="Innovation"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-11 h-11 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary mb-4">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Innovation First</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  We leverage cutting-edge tech stacks to build future-proof solutions — always grounded in business value.
                </p>
              </div>
            </motion.div>

            {/* Card 2 — Client Partnership */}
            <motion.div {...fade(0.1)} className="relative rounded-3xl overflow-hidden h-80 group">
              <img
                src={`${import.meta.env.BASE_URL}images/service-app-development.png`}
                alt="Partnership"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-11 h-11 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary mb-4">
                  <Handshake className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Client Partnership</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  We operate as an extension of your team, fully aligned with your goals, timeline, and long-term vision.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-card border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fade()} className="text-center mb-14">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Values</span>
            <h2 className="font-display text-4xl text-foreground mt-3">The MyFixY Standard</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              We don't settle for "good enough." Every system we build, every design we ship, and every client we partner with reflects these four principles.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                {...fade(i * 0.08)}
                className="relative rounded-2xl overflow-hidden h-64 group"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/${v.img}`}
                  alt={v.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/30" />
                <div className="absolute inset-0 p-7 flex flex-col justify-end">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary mb-3">
                    <v.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-white mb-1.5">{v.title}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fade()}>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-semibold">Work With Us</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 leading-tight">
              Ready to build something <span className="text-primary">remarkable?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
              Book a discovery call and let's explore how MyFixY can help your business grow with modern software solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book-service"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all"
              >
                Book a Discovery Call <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground hover:border-primary/50 rounded-full font-semibold transition-all"
              >
                Send Us a Message
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
