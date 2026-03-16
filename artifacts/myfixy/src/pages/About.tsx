import { motion } from "framer-motion"

export function About() {
  return (
    <div>
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/about-hero.png`}
          alt="About Us"
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            We Are <span className="text-primary">MyFixY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-xl text-white/80"
          >
            Engineering excellence, design thinking, and relentless innovation.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-3xl text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                At MyFixY, we believe that software should be an enabler, not a bottleneck. Our mission is to empower businesses by architecting robust, scalable, and beautiful digital systems that solve complex problems gracefully.
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl text-foreground mb-4">The MyFixY Standard</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                We don't settle for "good enough." Every line of code we write, every pixel we design, and every system we deploy goes through rigorous quality checks. We treat our clients' products as our own, ensuring they are built to scale from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="glass-panel p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-foreground mb-3">Innovation First</h3>
                <p className="text-muted-foreground">We leverage cutting-edge tech stacks to build future-proof solutions.</p>
              </div>
              <div className="glass-panel p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-foreground mb-3">Client Partnership</h3>
                <p className="text-muted-foreground">We operate as an extension of your team, aligned with your business goals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
