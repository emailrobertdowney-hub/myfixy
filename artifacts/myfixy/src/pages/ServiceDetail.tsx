import { useParams, Link } from "wouter"
import { useGetServiceBySlug } from "@workspace/api-client-react"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Clock, DollarSign, Layers } from "lucide-react"

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: service, isLoading, isError } = useGetServiceBySlug(slug, {
    query: { retry: false }
  })

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (isError || !service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-foreground mb-4">Service not found</h2>
        <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
        <Link href="/services" className="text-primary hover:underline">Back to Services</Link>
      </div>
    )
  }

  return (
    <div>
      {/* Hero banner with service image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={`/images/service-${service.slug}.png`}
          alt={service.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />

        {/* Breadcrumb + title overlaid on image */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
          <Link href="/services" className="text-primary hover:underline text-sm font-medium mb-4 inline-block">
            ← Back to all services
          </Link>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold mb-3 ml-4">
            {service.category}
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mt-2">
            {service.name}
          </h1>
        </div>
      </div>

      {/* Main content */}
      <div className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                  <Layers className="text-primary" /> Core Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 glass-panel p-4 rounded-xl">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-6">Technologies We Use</h3>
                <div className="flex flex-wrap gap-3">
                  {service.technologies.map((tech, i) => (
                    <span key={i} className="px-4 py-2 rounded-lg bg-secondary border border-border text-sm font-medium text-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                className="sticky top-32 glass-panel p-8 rounded-2xl border-t-4 border-t-primary"
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-6">Project Details</h3>

                <div className="space-y-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Estimated Investment</p>
                      <p className="text-lg font-bold text-foreground">{service.priceRange}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Typical Timeline</p>
                      <p className="text-lg font-bold text-foreground">{service.timeline}</p>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/book-service?serviceId=${service.id}`}
                  className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-primary to-orange-600 text-primary-foreground shadow-lg hover:shadow-primary/40 flex items-center justify-center gap-2 transition-all hover:-translate-y-1"
                >
                  Book This Service <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
