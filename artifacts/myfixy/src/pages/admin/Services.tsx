import { useState } from "react"
import { useAdminGetServices, useAdminCreateService, useAdminDeleteService } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { Trash2, Plus, Loader2 } from "lucide-react"

export function AdminServices() {
  const { data: services, isLoading } = useAdminGetServices()
  const { mutateAsync: createService, isPending: isCreating } = useAdminCreateService()
  const { mutateAsync: deleteService, isPending: isDeleting } = useAdminDeleteService()
  const queryClient = useQueryClient()
  
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: "", slug: "", description: "", category: "Engineering", priceRange: "", icon: "Code2", technologies: "React, Node", timeline: "4-6 weeks", deliverables: "Source code, Docs", featured: false
  })

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createService({
        data: {
          ...formData,
          technologies: formData.technologies.split(",").map(s => s.trim()),
          deliverables: formData.deliverables.split(",").map(s => s.trim())
        }
      })
      queryClient.invalidateQueries({ queryKey: [`/api/admin/services`] })
      setIsAdding(false)
    } catch {
      alert("Failed to create service")
    }
  }

  const handleDelete = async (id: number) => {
    if(!confirm("Are you sure?")) return;
    try {
      await deleteService({ id })
      queryClient.invalidateQueries({ queryKey: [`/api/admin/services`] })
    } catch {
      alert("Failed to delete service")
    }
  }

  if (isLoading) return <div className="animate-pulse h-96 bg-white/5 rounded-2xl" />

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold text-white">Services Management</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          {isAdding ? "Cancel" : <><Plus className="w-4 h-4"/> Add Service</>}
        </button>
      </div>

      {isAdding && (
        <div className="glass-panel p-6 rounded-2xl mb-8 border border-primary/30">
          <h3 className="text-xl font-bold text-white mb-4">New Service</h3>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Name" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})} />
            <input required placeholder="Slug" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} />
            <input required placeholder="Category" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
            <input required placeholder="Price Range" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.priceRange} onChange={e => setFormData({...formData, priceRange: e.target.value})} />
            <div className="md:col-span-2">
              <textarea required placeholder="Description" rows={3} className="w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
            <input required placeholder="Technologies (comma separated)" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.technologies} onChange={e => setFormData({...formData, technologies: e.target.value})} />
            <input required placeholder="Deliverables (comma separated)" className="bg-background border border-white/10 rounded-lg px-3 py-2 text-white" value={formData.deliverables} onChange={e => setFormData({...formData, deliverables: e.target.value})} />
            <div className="md:col-span-2 flex items-center gap-4 mt-2">
              <label className="flex items-center gap-2 text-slate-300">
                <input type="checkbox" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="rounded bg-background border-white/10 text-primary" />
                Featured Service
              </label>
              <button type="submit" disabled={isCreating} className="ml-auto px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 flex items-center">
                {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Service"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services?.map(service => (
          <div key={service.id} className="glass-panel p-6 rounded-2xl flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{service.name}</h3>
                <p className="text-sm text-primary">{service.category}</p>
              </div>
              <button 
                onClick={() => handleDelete(service.id)}
                disabled={isDeleting}
                className="p-2 text-muted-foreground hover:text-destructive transition-colors bg-white/5 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-grow">{service.description}</p>
            <div className="flex gap-2 text-xs text-slate-500">
              <span className="bg-background px-2 py-1 rounded border border-white/5">{service.priceRange}</span>
              <span className="bg-background px-2 py-1 rounded border border-white/5">{service.timeline}</span>
              {service.featured && <span className="bg-primary/20 text-primary px-2 py-1 rounded border border-primary/20">Featured</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
