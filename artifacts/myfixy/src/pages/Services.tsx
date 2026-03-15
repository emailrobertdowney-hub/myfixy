import { Link } from "wouter"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useGetServices } from "@workspace/api-client-react"

export function Services() {
  const { data: services, isLoading } = useGetServices()

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-primary font-semibold uppercase tracking-widest text-sm mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Comprehensive software engineering, design, and automation solutions tailored for modern businesses.
          </motion.p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-80 rounded-2xl bg-secondary/50 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services?.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link href={`/services/${service.slug}`} className="block group">
                  <div className="relative rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
                    {/* Service image */}
                    <div className="relative h-48 overflow-hidden bg-secondary">
                      <img
                        src={`/images/service-${service.slug}.png`}
                        alt={service.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none"
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                          {service.category}
                        </span>
                      </div>
                    </div>
                    {/* Card body */}
                    <div className="bg-card p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2">{service.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{service.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-xs font-medium text-muted-foreground">{service.priceRange}</span>
                        <span className="text-primary font-semibold flex items-center gap-1.5 text-sm group-hover:gap-2.5 transition-all">
                          Details <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
