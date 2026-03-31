import { Link } from "wouter"
import { motion } from "framer-motion"
import { ArrowRight, Zap, Shield, Code } from "lucide-react"
import { useGetServices } from "@workspace/api-client-react"

export function Home() {
  const { data: services } = useGetServices()
  const featuredServices = Array.isArray(services) ? services?.filter(s => s.featured).slice(0, 3) || [] : []

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.png"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-white/80">Modern Digital Solutions</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight">
              Build <span className="text-gradient">Smarter</span> <br className="hidden md:block" />
              Digital Systems
            </h1>
            <p className="text-lg md:text-xl text-white/75 mb-10 max-w-2xl mx-auto leading-relaxed">
              MyFixY helps businesses and creators build digital platforms, automate operations, and scale with modern software architecture.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/book-service"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 text-lg flex items-center justify-center gap-2"
              >
                Start a Project <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80 hover:-translate-y-1 transition-all duration-300 text-lg flex items-center justify-center"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-card relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Featured Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Discover how we can transform your business with our core offerings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.length > 0 ? featuredServices.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/services/${service.slug}`} className="block group">
                  <div className="relative rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
                    {/* Service image */}
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={`/images/service-${service.slug}.png`}
                        alt={service.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none"
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                          {service.category}
                        </span>
                      </div>
                    </div>
                    {/* Card body */}
                    <div className="bg-card p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2">{service.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{service.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-muted-foreground">{service.priceRange}</span>
                        <span className="text-primary font-semibold flex items-center gap-1.5 text-sm group-hover:gap-2.5 transition-all">
                          Details <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )) : (
              [1, 2, 3].map(i => (
                <div key={i} className="h-80 rounded-2xl bg-secondary/50 animate-pulse" />
              ))
            )}
          </div>
          <div className="mt-12 text-center">
            <Link href="/services" className="text-foreground hover:text-primary font-medium transition-colors">
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">Built for scale. Designed for humans.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We don't just write code. We architect solutions that solve real business problems, reduce manual work, and delight your users.
              </p>
              <ul className="space-y-6">
                {[
                  { icon: Zap, title: "Lightning Fast", desc: "Optimized performance across the entire stack." },
                  { icon: Shield, title: "Enterprise Security", desc: "Built-in compliance and robust data protection." },
                  { icon: Code, title: "Modern Stack", desc: "Using the latest technologies for maximum scalability." }
                ].map((feature, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-bold text-lg mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-400 rounded-2xl blur opacity-20" />
              <div className="relative bg-card border border-border rounded-2xl p-8 aspect-square flex flex-col justify-center items-center text-center">
                <div className="text-6xl font-display font-bold text-foreground mb-2">99%</div>
                <div className="text-primary font-medium mb-8">Client Satisfaction</div>
                <div className="text-6xl font-display font-bold text-foreground mb-2">2x</div>
                <div className="text-primary font-medium mb-8">Faster Delivery</div>
                <div className="text-6xl font-display font-bold text-foreground mb-2">24/7</div>
                <div className="text-primary font-medium">Support & Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Client Stories</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Trusted by teams that build</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Real words from real clients who've shipped products with MyFixY.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "MyFixY turned our messy spreadsheet-based workflow into a fully automated platform in just 6 weeks. The ROI was visible within the first month.",
                name: "Sarah Chen",
                role: "COO, Nexflow Logistics",
                initials: "SC",
                color: "bg-blue-500/20 text-blue-400",
              },
              {
                quote: "We'd been burned by agencies before. MyFixY was different — they pushed back when our ideas were wrong, and delivered exactly what we needed, not just what we asked for.",
                name: "Marcus Adeyemi",
                role: "Founder, Stride Health",
                initials: "MA",
                color: "bg-primary/20 text-primary",
              },
              {
                quote: "The UI/UX work was stunning. Our user activation rate jumped 34% after the redesign. The team was communicative, fast, and genuinely cared about our product.",
                name: "Priya Nair",
                role: "Head of Product, Luma Analytics",
                initials: "PN",
                color: "bg-green-500/20 text-green-400",
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background border border-border rounded-2xl p-8 flex flex-col hover:border-primary/30 transition-colors"
              >
                <div className="flex mb-4 gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-primary fill-primary" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed flex-grow mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center font-bold text-sm`}>{t.initials}</div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">Ready to transform your ideas into reality?</h2>
          <p className="text-xl text-muted-foreground mb-10">Let's discuss how we can help your business grow with custom software solutions.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:scale-105 transition-transform"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
