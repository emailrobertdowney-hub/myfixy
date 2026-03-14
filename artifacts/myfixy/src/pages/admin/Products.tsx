import { useState } from "react"
import { useAdminGetProducts, useAdminCreateProduct, useAdminDeleteProduct } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { Trash2, Plus, Loader2 } from "lucide-react"

export function AdminProducts() {
  const { data: products, isLoading } = useAdminGetProducts()
  const { mutateAsync: createProduct, isPending: isCreating } = useAdminCreateProduct()
  const { mutateAsync: deleteProduct, isPending: isDeleting } = useAdminDeleteProduct()
  const queryClient = useQueryClient()
  
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: "", slug: "", description: "", tagline: "", features: "Feature 1, Feature 2", icon: "Box", status: "active"
  })

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createProduct({
        data: {
          ...formData,
          features: formData.features.split(",").map(s => s.trim())
        }
      })
      queryClient.invalidateQueries({ queryKey: [`/api/admin/products`] })
      setIsAdding(false)
    } catch {
      alert("Failed to create product")
    }
  }

  const handleDelete = async (id: number) => {
    if(!confirm("Are you sure?")) return;
    try {
      await deleteProduct({ id })
      queryClient.invalidateQueries({ queryKey: [`/api/admin/products`] })
    } catch {
      alert("Failed to delete product")
    }
  }

  if (isLoading) return <div className="animate-pulse h-96 bg-white/5 rounded-2xl" />

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold text-white">Internal Products</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          {isAdding ? "Cancel" : <><Plus className="w-4 h-4"/> Add Product</>}
        </button>
      </div>

      {isAdding && (
        <div className="glass-panel p-6 rounded-2xl mb-8 border border-primary/30">
          <h3 className="text-xl font-bold text-white mb-4">New Product</h3>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Name" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})} />
            <input required placeholder="Slug" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} />
            <input required placeholder="Tagline" className="md:col-span-2 bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} />
            <div className="md:col-span-2">
              <textarea required placeholder="Description" rows={3} className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
            <input required placeholder="Features (comma separated)" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} />
            <select className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="active">Active</option>
              <option value="beta">Beta</option>
              <option value="internal">Internal Only</option>
            </select>
            <div className="md:col-span-2 flex justify-end mt-2">
              <button type="submit" disabled={isCreating} className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 flex items-center">
                {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {products?.map(product => (
          <div key={product.id} className="glass-panel p-6 rounded-2xl flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{product.name}</h3>
                <p className="text-sm text-primary">{product.tagline}</p>
              </div>
              <button 
                onClick={() => handleDelete(product.id)}
                disabled={isDeleting}
                className="p-2 text-muted-foreground hover:text-destructive transition-colors bg-white/5 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-grow">{product.description}</p>
            <div className="flex gap-2 text-xs text-slate-500">
              <span className="bg-background px-2 py-1 rounded border border-white/5 uppercase tracking-wider">{product.status}</span>
              <span className="bg-background px-2 py-1 rounded border border-white/5">{product.features.length} features</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
