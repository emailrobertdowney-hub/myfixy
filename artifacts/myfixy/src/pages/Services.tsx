import { Link } from "wouter"
import { motion } from "framer-motion"
import { ArrowRight, Code2, Database, Layout, Smartphone, Globe, ShieldCheck, Zap } from "lucide-react"
import { useGetServices } from "@workspace/api-client-react"

// Fallback icons mapping based on name
const getIcon = (name: string) => {
  if (name.includes("Design") || name.includes("UI")) return Layout;
  if (name.includes("Data") || name.includes("Analytics")) return Database;
  if (name.includes("App") || name.includes("Mobile")) return Smartphone;
  if (name.includes("Security")) return ShieldCheck;
  if (name.includes("Web")) return Globe;
  if (name.includes("Automation")) return Zap;
  return Code2;
}

export function Services() {
  const { data: services, isLoading } = useGetServices()

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Comprehensive software engineering, design, and automation solutions tailored for modern businesses.
          </motion.p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-72 rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services?.map((service, idx) => {
              const Icon = getIcon(service.name);
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link href={`/services/${service.slug}`} className="block h-full">
                    <div className="glass-panel p-8 rounded-2xl h-full flex flex-col group hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
                      <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-white group-hover:bg-primary group-hover:text-white transition-colors">
                        <Icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">{service.name}</h3>
                      <p className="text-muted-foreground flex-grow mb-6">{service.description}</p>
                      
                      <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                        <span className="text-sm font-medium text-slate-300">{service.priceRange}</span>
                        <span className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                          Details <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
