import { motion } from "framer-motion"
import { useGetProducts } from "@workspace/api-client-react"
import { CheckCircle2 } from "lucide-react"

const PRODUCT_IMAGES: Record<string, string> = {
  stack: "/images/product-stack.png",
  flowstate: "/images/product-flowstate.png",
  groundwork: "/images/product-groundwork.png",
}

const PRODUCT_GRADIENTS: Record<string, string> = {
  stack: "from-blue-600/80 via-slate-900/60 to-slate-900/90",
  flowstate: "from-orange-600/80 via-slate-900/60 to-slate-900/90",
  groundwork: "from-purple-600/80 via-slate-900/60 to-slate-900/90",
}

const PRODUCT_ACCENTS: Record<string, string> = {
  stack: "border-blue-500/60 shadow-blue-500/20",
  flowstate: "border-orange-500/60 shadow-orange-500/20",
  groundwork: "border-purple-500/60 shadow-purple-500/20",
}

const PRODUCT_BADGE: Record<string, string> = {
  stack: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  flowstate: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  groundwork: "bg-purple-500/20 text-purple-300 border-purple-500/30",
}

export function Products() {
  const { data: products, isLoading } = useGetProducts()

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-primary font-semibold uppercase tracking-widest text-sm mb-4"
          >
            Built In-House
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6"
          >
            Our Internal <span className="text-gradient">Products</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Tools we've built to accelerate engineering workflows and provide better outcomes for our clients.
          </motion.p>
        </div>

        {/* Product Cards */}
        {isLoading ? (
          <div className="space-y-12">
            {[1, 2, 3].map(i => <div key={i} className="h-96 bg-muted/30 animate-pulse rounded-3xl" />)}
          </div>
        ) : (
          <div className="space-y-20">
            {products?.map((product, idx) => {
              const imgSrc = PRODUCT_IMAGES[product.slug] ?? "/images/product-stack.png"
              const gradient = PRODUCT_GRADIENTS[product.slug] ?? PRODUCT_GRADIENTS.stack
              const accent = PRODUCT_ACCENTS[product.slug] ?? PRODUCT_ACCENTS.stack
              const badge = PRODUCT_BADGE[product.slug] ?? PRODUCT_BADGE.stack
              const isEven = idx % 2 === 0

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 }}
                >
                  {/* Image hero banner */}
                  <div className={`relative rounded-3xl overflow-hidden border shadow-2xl mb-0 ${accent}`}>
                    {/* Background image */}
                    <img
                      src={imgSrc}
                      alt={product.name}
                      className="w-full h-56 md:h-80 object-cover"
                    />
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${gradient}`} />

                    {/* Text over image */}
                    <div className="absolute inset-0 flex items-end p-8 md:p-12">
                      <div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border mb-3 ${badge}`}>
                          {product.status.toUpperCase()}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-2">
                          {product.name}
                        </h2>
                        <p className="text-lg text-white/80 font-medium">{product.tagline}</p>
                      </div>
                    </div>
                  </div>

                  {/* Detail panel below image */}
                  <div className={`glass-panel rounded-b-3xl rounded-t-none border-t-0 p-8 md:p-10 flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-10`}>
                    {/* Description */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-4">About {product.name}</h3>
                      <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                    </div>

                    {/* Features */}
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-foreground mb-5">Key Features</h4>
                      <ul className="space-y-3">
                        {product.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
