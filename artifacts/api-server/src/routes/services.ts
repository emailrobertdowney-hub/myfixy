import { Router } from "express";
import { db, servicesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/services", async (_req, res) => {
  try {
    const services = await db.select().from(servicesTable).orderBy(servicesTable.id);
    const result = services.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      description: s.description,
      category: s.category,
      priceRange: s.priceRange,
      icon: s.icon,
      technologies: s.technologies,
      timeline: s.timeline,
      deliverables: s.deliverables,
      featured: s.featured,
      createdAt: s.createdAt.toISOString(),
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

router.get("/services/:slug", async (req, res) => {
  try {
    const [service] = await db.select().from(servicesTable).where(eq(servicesTable.slug, req.params.slug));
    if (!service) {
      res.status(404).json({ error: "Service not found" });
      return;
    }
    res.json({
      id: service.id,
      name: service.name,
      slug: service.slug,
      description: service.description,
      category: service.category,
      priceRange: service.priceRange,
      icon: service.icon,
      technologies: service.technologies,
      timeline: service.timeline,
      deliverables: service.deliverables,
      featured: service.featured,
      createdAt: service.createdAt.toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch service" });
  }
});

export default router;
