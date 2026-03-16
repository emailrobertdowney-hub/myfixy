import { useState } from "react"
import { useAdminGetProducts, useAdminCreateProduct, useAdminUpdateProduct, useAdminDeleteProduct } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { Trash2, Plus, Loader2, Pencil, X } from "lucide-react"

type FormState = {
  name: string; slug: string; description: string
  tagline: string; features: string; icon: string; status: string
}

const BLANK: FormState = {
  name: "", slug: "", description: "", tagline: "", features: "", icon: "Box", status: "active",
}

const inputClass = "w-full bg-background border border-white/10 rounded-lg px-3 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary/50"

const STATUS_COLORS: Record<string, string> = {
  active: "bg-green-500/15 text-green-400 border-green-500/20",
  beta: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  internal: "bg-blue-500/15 text-blue-400 border-blue-500/20",
}

export function AdminProducts() {
  const { data: products, isLoading } = useAdminGetProducts()
  const { mutateAsync: createProduct, isPending: isCreating } = useAdminCreateProduct()
  const { mutateAsync: updateProduct, isPending: isUpdating } = useAdminUpdateProduct()
  const { mutateAsync: deleteProduct, isPending: isDeleting } = useAdminDeleteProduct()
  const queryClient = useQueryClient()

  const [mode, setMode] = useState<"idle" | "add" | "edit">("idle")
  const [editId, setEditId] = useState<number | null>(null)
  const [form, setForm] = useState<FormState>(BLANK)
  const [error, setError] = useState("")

  const set = (patch: Partial<FormState>) => setForm(f => ({ ...f, ...patch }))

  const openAdd = () => { setForm(BLANK); setError(""); setMode("add"); setEditId(null) }
  const openEdit = (p: typeof products extends (infer T)[] | undefined ? T : never) => {
    if (!p) return
    setForm({
      name: p.name, slug: p.slug, description: p.description, tagline: p.tagline,
      features: p.features.join(", "), icon: p.icon, status: p.status,
    })
    setError("")
    setMode("edit")
    setEditId(p.id)
  }
  const closeForm = () => { setMode("idle"); setEditId(null) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const payload = {
      ...form,
      features: form.features.split(",").map(s => s.trim()).filter(Boolean),
    }
    try {
      if (mode === "add") {
        await createProduct({ data: payload })
      } else if (mode === "edit" && editId !== null) {
        await updateProduct({ id: editId, data: payload })
      }
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] })
      closeForm()
    } catch {
      setError(mode === "add" ? "Failed to create product." : "Failed to update product.")
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this product? This cannot be undone.")) return
    try {
      await deleteProduct({ id })
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] })
    } catch {
      alert("Failed to delete product.")
    }
  }

  if (isLoading) return <div className="animate-pulse h-96 bg-white/5 rounded-2xl" />

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Products</h1>
          <p className="text-slate-400 text-sm mt-1">{products?.length ?? 0} products listed</p>
        </div>
        {mode === "idle" ? (
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        ) : (
          <button onClick={closeForm} className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors">
            <X className="w-4 h-4" /> Cancel
          </button>
        )}
      </div>

      {mode !== "idle" && (
        <div className="bg-slate-900 border border-primary/30 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-bold text-white mb-5">{mode === "add" ? "New Product" : "Edit Product"}</h3>
          {error && <p className="text-red-400 text-sm mb-4 bg-red-500/10 px-3 py-2 rounded-lg">{error}</p>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Name</label>
              <input required className={inputClass} placeholder="e.g. StackFlow" value={form.name}
                onChange={e => set({ name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Slug</label>
              <input required className={inputClass} placeholder="e.g. stackflow" value={form.slug}
                onChange={e => set({ slug: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Tagline</label>
              <input required className={inputClass} placeholder="Short one-liner" value={form.tagline}
                onChange={e => set({ tagline: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Status</label>
              <select className={inputClass} value={form.status} onChange={e => set({ status: e.target.value })}>
                <option value="active">Active</option>
                <option value="beta">Beta</option>
                <option value="internal">Internal Only</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Description</label>
              <textarea required rows={3} className={inputClass + " resize-none"} placeholder="What does this product do?"
                value={form.description} onChange={e => set({ description: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Icon Name</label>
              <input required className={inputClass} placeholder="e.g. Box" value={form.icon}
                onChange={e => set({ icon: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-medium uppercase tracking-wide">Features <span className="normal-case text-slate-500">(comma-separated)</span></label>
              <input required className={inputClass} placeholder="Fast, Scalable, Secure" value={form.features}
                onChange={e => set({ features: e.target.value })} />
            </div>
            <div className="md:col-span-2 flex justify-end pt-2">
              <button type="submit" disabled={isCreating || isUpdating}
                className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 flex items-center gap-2 disabled:opacity-60">
                {(isCreating || isUpdating) ? <Loader2 className="w-4 h-4 animate-spin" /> : (mode === "add" ? "Create Product" : "Save Changes")}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {products?.map(product => (
          <div key={product.id} className="bg-slate-900 border border-white/8 rounded-2xl p-6 flex flex-col group hover:border-white/15 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1 min-w-0 pr-3">
                <h3 className="text-lg font-bold text-white mb-1">{product.name}</h3>
                <p className="text-sm text-primary">{product.tagline}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <button onClick={() => openEdit(product)} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Edit">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(product.id)} disabled={isDeleting} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-grow leading-relaxed">{product.description}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className={`px-2 py-1 rounded-full border font-semibold capitalize ${STATUS_COLORS[product.status] ?? "bg-white/5 text-slate-400 border-white/10"}`}>
                {product.status}
              </span>
              <span className="bg-background px-2 py-1 rounded-lg border border-white/5 text-slate-500">
                {product.features.length} features
              </span>
            </div>
          </div>
        ))}
        {products?.length === 0 && (
          <div className="col-span-2 text-center py-16 text-slate-500">
            <p className="text-lg font-medium mb-2">No products yet</p>
            <p className="text-sm">Click "Add Product" to create your first one.</p>
          </div>
        )}
      </div>
    </div>
  )
}
