import { useState } from "react"
import { useAdminGetServices, useAdminCreateService, useAdminUpdateService, useAdminDeleteService } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { Trash2, Plus, Loader2, Pencil, X, Star, StarOff } from "lucide-react"

type FormState = {
  name: string; slug: string; description: string; category: string
  priceRange: string; icon: string; technologies: string
  timeline: string; deliverables: string; featured: boolean
}

const BLANK: FormState = {
  name: "", slug: "", description: "", category: "Engineering",
  priceRange: "", icon: "Code2", technologies: "", timeline: "4-6 weeks", deliverables: "", featured: false,
}

const inputClass = "w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary/50"

export function AdminServices() {
  const { data: services, isLoading } = useAdminGetServices()
  const { mutateAsync: createService, isPending: isCreating } = useAdminCreateService()
  const { mutateAsync: updateService, isPending: isUpdating } = useAdminUpdateService()
  const { mutateAsync: deleteService, isPending: isDeleting } = useAdminDeleteService()
  const queryClient = useQueryClient()

  const [mode, setMode] = useState<"idle" | "add" | "edit">("idle")
  const [editId, setEditId] = useState<number | null>(null)
  const [form, setForm] = useState<FormState>(BLANK)
  const [error, setError] = useState("")

  const set = (patch: Partial<FormState>) => setForm(f => ({ ...f, ...patch }))

  const openAdd = () => { setForm(BLANK); setError(""); setMode("add"); setEditId(null) }
  const openEdit = (s: typeof services extends (infer T)[] | undefined ? T : never) => {
    if (!s) return
    setForm({
      name: s.name, slug: s.slug, description: s.description, category: s.category,
      priceRange: s.priceRange, icon: s.icon, timeline: s.timeline,
      technologies: s.technologies.join(", "), deliverables: s.deliverables.join(", "),
      featured: s.featured ?? false,
    })
    setError("")
    setMode("edit")
    setEditId(s.id)
  }
  const closeForm = () => { setMode("idle"); setEditId(null) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const payload = {
      ...form,
      technologies: form.technologies.split(",").map(s => s.trim()).filter(Boolean),
      deliverables: form.deliverables.split(",").map(s => s.trim()).filter(Boolean),
    }
    try {
      if (mode === "add") {
        await createService({ data: payload })
      } else if (mode === "edit" && editId !== null) {
        await updateService({ id: editId, data: payload })
      }
      queryClient.invalidateQueries({ queryKey: ["/api/admin/services"] })
      closeForm()
    } catch {
      setError(mode === "add" ? "Failed to create service." : "Failed to update service.")
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this service? This cannot be undone.")) return
    try {
      await deleteService({ id })
      queryClient.invalidateQueries({ queryKey: ["/api/admin/services"] })
    } catch {
      alert("Failed to delete service.")
    }
  }

  if (isLoading) return <div className="animate-pulse h-96 bg-white/5 rounded-2xl" />

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Services</h1>
          <p className="text-slate-400 text-sm mt-1">{services?.length ?? 0} services configured</p>
        </div>
        {mode === "idle" ? (
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" /> Add Service
          </button>
        ) : (
          <button onClick={closeForm} className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors">
            <X className="w-4 h-4" /> Cancel
          </button>
        )}
      </div>

      {mode !== "idle" && (
        <div className="bg-slate-900 border border-primary/30 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-bold text-white mb-5">{mode === "add" ? "New Service" : "Edit Service"}</h3>
          {error && <p className="text-red-400 text-sm mb-4 bg-red-500/10 px-3 py-2 rounded-lg">{error}</p>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Name</label>
              <input required className={inputClass} placeholder="e.g. Web Development" value={form.name}
                onChange={e => set({ name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Slug</label>
              <input required className={inputClass} placeholder="e.g. web-development" value={form.slug}
                onChange={e => set({ slug: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Category</label>
              <select className={inputClass} value={form.category} onChange={e => set({ category: e.target.value })}>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Automation">Automation</option>
                <option value="Analytics">Analytics</option>
                <option value="Security">Security</option>
                <option value="Strategy">Strategy</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Price Range</label>
              <input required className={inputClass} placeholder="e.g. $5K – $20K" value={form.priceRange}
                onChange={e => set({ priceRange: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Timeline</label>
              <input required className={inputClass} placeholder="e.g. 4-6 weeks" value={form.timeline}
                onChange={e => set({ timeline: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Icon Name</label>
              <input required className={inputClass} placeholder="e.g. Code2" value={form.icon}
                onChange={e => set({ icon: e.target.value })} />
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Description</label>
              <textarea required rows={3} className={inputClass + " resize-none"} placeholder="Brief description of this service..."
                value={form.description} onChange={e => set({ description: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Technologies <span className="normal-case text-slate-500">(comma-separated)</span></label>
              <input required className={inputClass} placeholder="React, Node.js, PostgreSQL" value={form.technologies}
                onChange={e => set({ technologies: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Deliverables <span className="normal-case text-slate-500">(comma-separated)</span></label>
              <input required className={inputClass} placeholder="Source code, Deployment, Docs" value={form.deliverables}
                onChange={e => set({ deliverables: e.target.value })} />
            </div>
            <div className="md:col-span-2 flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={e => set({ featured: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-background text-primary" />
                <span className="text-slate-300 text-sm">Mark as Featured</span>
              </label>
              <button type="submit" disabled={isCreating || isUpdating}
                className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 flex items-center gap-2 disabled:opacity-60">
                {(isCreating || isUpdating) ? <Loader2 className="w-4 h-4 animate-spin" /> : (mode === "add" ? "Create Service" : "Save Changes")}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {services?.map(service => (
          <div key={service.id} className="bg-slate-900 border border-white/8 rounded-2xl p-6 flex flex-col group hover:border-white/15 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1 min-w-0 pr-3">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-lg font-bold text-white truncate">{service.name}</h3>
                  {service.featured && <span className="flex items-center gap-1 text-xs font-semibold text-primary bg-primary/15 px-2 py-0.5 rounded-full border border-primary/20"><Star className="w-3 h-3" /> Featured</span>}
                </div>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{service.category}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <button onClick={() => openEdit(service)} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Edit">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(service.id)} disabled={isDeleting} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-grow leading-relaxed">{service.description}</p>
            <div className="flex flex-wrap gap-2 text-xs text-slate-500">
              <span className="bg-background px-2 py-1 rounded-lg border border-white/5">{service.priceRange}</span>
              <span className="bg-background px-2 py-1 rounded-lg border border-white/5">{service.timeline}</span>
              <span className="bg-background px-2 py-1 rounded-lg border border-white/5">{service.technologies.length} tech</span>
            </div>
          </div>
        ))}
        {services?.length === 0 && (
          <div className="col-span-2 text-center py-16 text-slate-500">
            <p className="text-lg font-medium mb-2">No services yet</p>
            <p className="text-sm">Click "Add Service" to create your first one.</p>
          </div>
        )}
      </div>
    </div>
  )
}
