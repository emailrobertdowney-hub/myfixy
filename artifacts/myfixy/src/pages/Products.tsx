import { motion } from "framer-motion"
import { useGetProducts } from "@workspace/api-client-react"
import { CheckCircle2, Box } from "lucide-react"

export function Products() {
  const { data: products, isLoading } = useGetProducts()

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Internal <span className="text-gradient">Products</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Tools we've built to accelerate our engineering workflow and provide better solutions for our clients.
          </motion.p>
        </div>

        {isLoading ? (
          <div className="space-y-12">
            {[1, 2].map(i => <div key={i} className="h-64 bg-white/5 animate-pulse rounded-3xl" />)}
          </div>
        ) : (
          <div className="space-y-16">
            {products?.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel rounded-3xl p-8 md:p-12 border-l-4 border-l-primary flex flex-col md:flex-row gap-12 items-center"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/30 flex items-center justify-center text-primary">
                      <Box className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-display font-bold text-white">{product.name}</h2>
                      <p className="text-primary font-medium">{product.tagline}</p>
                    </div>
                  </div>
                  <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-xs font-semibold uppercase tracking-wider text-white">
                    Status: {product.status}
                  </div>
                </div>
                
                <div className="flex-1 w-full bg-background/50 rounded-2xl p-8 border border-white/5">
                  <h4 className="text-xl font-bold text-white mb-6">Key Features</h4>
                  <ul className="space-y-4">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                        <span className="text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
