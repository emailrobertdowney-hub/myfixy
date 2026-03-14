import { Router } from "express";
import { db, productsTable } from "@workspace/db";

const router = Router();

router.get("/products", async (_req, res) => {
  try {
    const products = await db.select().from(productsTable).orderBy(productsTable.id);
    const result = products.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      tagline: p.tagline,
      features: p.features,
      icon: p.icon,
      status: p.status,
      createdAt: p.createdAt.toISOString(),
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

export default router;
