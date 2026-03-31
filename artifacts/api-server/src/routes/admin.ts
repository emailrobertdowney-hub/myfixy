import { Router } from "express";
import { db, adminsTable, bookingsTable, messagesTable, servicesTable, productsTable, analyticsEventsTable, systemLogsTable } from "@workspace/db";
import { eq, desc, sql, count } from "drizzle-orm";
import { z } from "zod/v4";
import { signJWT } from "../lib/jwt.js";
import { log } from "../lib/logger.js";
import { requireAdmin } from "../middlewares/adminAuth.js";
import crypto from "crypto";

const router = Router();

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + "myfixy-salt").digest("hex");
}

// POST /admin/login
router.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: "Email and password required" });
      return;
    }

    const [admin] = await db.select().from(adminsTable).where(eq(adminsTable.email, email));
    if (!admin) {
      await log("warn", "Failed admin login attempt", { email });
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const hash = hashPassword(password);
    if (hash !== admin.passwordHash) {
      await log("warn", "Failed admin login attempt", { email });
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = signJWT({ id: admin.id, email: admin.email });
    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    await log("info", "Admin logged in", { adminId: admin.id, email });
    res.json({ success: true, admin: { id: admin.id, email: admin.email } });
  } catch (err) {
    await log("error", "Admin login error", { error: String(err) });
    res.status(500).json({ error: "Login failed" });
  }
});

// POST /admin/logout
router.post("/admin/logout", (req, res) => {
  res.clearCookie("admin_token");
  res.json({ success: true, message: "Logged out" });
});

// GET /admin/me
router.get("/admin/me", requireAdmin, async (req, res) => {
  const admin = (req as typeof req & { admin: { id: number; email: string } }).admin;
  res.json({ id: admin.id, email: admin.email });
});

// GET /admin/bookings
router.get("/admin/bookings", requireAdmin, async (_req, res) => {
  try {
    const bookings = await db.select().from(bookingsTable).orderBy(desc(bookingsTable.createdAt));
    const services = await db.select({ id: servicesTable.id, name: servicesTable.name }).from(servicesTable);
    const serviceMap = new Map(services.map((s) => [s.id, s.name]));

    res.json(bookings.map((b) => ({
      id: b.id,
      customerName: b.customerName,
      email: b.email,
      phone: b.phone,
      company: b.company,
      serviceId: b.serviceId,
      serviceName: serviceMap.get(b.serviceId) ?? "Unknown",
      budget: b.budget,
      timeline: b.timeline,
      description: b.description,
      status: b.status,
      createdAt: b.createdAt.toISOString(),
    })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// PATCH /admin/bookings/:id
router.patch("/admin/bookings/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const { status } = req.body as { status?: string };
    if (!status) {
      res.status(400).json({ error: "Status required" });
      return;
    }

    const [updated] = await db.update(bookingsTable).set({ status }).where(eq(bookingsTable.id, id)).returning();
    if (!updated) {
      res.status(404).json({ error: "Booking not found" });
      return;
    }

    const [service] = await db.select({ name: servicesTable.name }).from(servicesTable).where(eq(servicesTable.id, updated.serviceId));
    res.json({
      id: updated.id,
      customerName: updated.customerName,
      email: updated.email,
      phone: updated.phone,
      company: updated.company,
      serviceId: updated.serviceId,
      serviceName: service?.name ?? "Unknown",
      budget: updated.budget,
      timeline: updated.timeline,
      description: updated.description,
      status: updated.status,
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// GET /admin/messages
router.get("/admin/messages", requireAdmin, async (_req, res) => {
  try {
    const messages = await db.select().from(messagesTable).orderBy(desc(messagesTable.createdAt));
    res.json(messages.map((m) => ({
      id: m.id,
      name: m.name,
      email: m.email,
      message: m.message,
      read: m.read,
      createdAt: m.createdAt.toISOString(),
    })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// PATCH /admin/messages/:id — mark as read/unread
router.patch("/admin/messages/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const { read } = req.body as { read?: boolean };
    if (typeof read !== "boolean") {
      res.status(400).json({ error: "Field 'read' (boolean) is required" });
      return;
    }
    const [updated] = await db.update(messagesTable).set({ read }).where(eq(messagesTable.id, id)).returning();
    if (!updated) { res.status(404).json({ error: "Message not found" }); return; }
    res.json({ id: updated.id, name: updated.name, email: updated.email, message: updated.message, read: updated.read, createdAt: updated.createdAt.toISOString() });
  } catch (err) {
    res.status(500).json({ error: "Failed to update message" });
  }
});

// GET /admin/services
router.get("/admin/services", requireAdmin, async (_req, res) => {
  try {
    const services = await db.select().from(servicesTable).orderBy(servicesTable.id);
    res.json(services.map((s) => ({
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
    })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

const serviceBodySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  priceRange: z.string().min(1),
  icon: z.string().min(1),
  technologies: z.array(z.string()),
  timeline: z.string().min(1),
  deliverables: z.array(z.string()),
  featured: z.boolean().optional(),
});

// POST /admin/services
router.post("/admin/services", requireAdmin, async (req, res) => {
  try {
    const parsed = serviceBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation failed", details: parsed.error.message });
      return;
    }
    const [service] = await db.insert(servicesTable).values({ ...parsed.data, featured: parsed.data.featured ?? false }).returning();
    res.status(201).json({
      id: service.id, name: service.name, slug: service.slug, description: service.description,
      category: service.category, priceRange: service.priceRange, icon: service.icon,
      technologies: service.technologies, timeline: service.timeline, deliverables: service.deliverables,
      featured: service.featured, createdAt: service.createdAt.toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to create service" });
  }
});

// PATCH /admin/services/:id
router.patch("/admin/services/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const parsed = serviceBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation failed", details: parsed.error.message });
      return;
    }
    const [updated] = await db.update(servicesTable).set({ ...parsed.data, featured: parsed.data.featured ?? false }).where(eq(servicesTable.id, id)).returning();
    if (!updated) { res.status(404).json({ error: "Service not found" }); return; }
    res.json({
      id: updated.id, name: updated.name, slug: updated.slug, description: updated.description,
      category: updated.category, priceRange: updated.priceRange, icon: updated.icon,
      technologies: updated.technologies, timeline: updated.timeline, deliverables: updated.deliverables,
      featured: updated.featured, createdAt: updated.createdAt.toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to update service" });
  }
});

// DELETE /admin/services/:id
router.delete("/admin/services/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    await db.delete(servicesTable).where(eq(servicesTable.id, id));
    res.json({ success: true, message: "Service deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete service" });
  }
});

// GET /admin/products
router.get("/admin/products", requireAdmin, async (_req, res) => {
  try {
    const products = await db.select().from(productsTable).orderBy(productsTable.id);
    res.json(products.map((p) => ({
      id: p.id, name: p.name, slug: p.slug, description: p.description,
      tagline: p.tagline, features: p.features, icon: p.icon, status: p.status,
      createdAt: p.createdAt.toISOString(),
    })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

const productBodySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  tagline: z.string().min(1),
  features: z.array(z.string()),
  icon: z.string().min(1),
  status: z.string().min(1),
});

// POST /admin/products
router.post("/admin/products", requireAdmin, async (req, res) => {
  try {
    const parsed = productBodySchema.safeParse(req.body);
    if (!parsed.success) { res.status(400).json({ error: "Validation failed", details: parsed.error.message }); return; }
    const [product] = await db.insert(productsTable).values(parsed.data).returning();
    res.status(201).json({ id: product.id, name: product.name, slug: product.slug, description: product.description, tagline: product.tagline, features: product.features, icon: product.icon, status: product.status, createdAt: product.createdAt.toISOString() });
  } catch (err) { res.status(500).json({ error: "Failed to create product" }); }
});

// PATCH /admin/products/:id
router.patch("/admin/products/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const parsed = productBodySchema.safeParse(req.body);
    if (!parsed.success) { res.status(400).json({ error: "Validation failed", details: parsed.error.message }); return; }
    const [updated] = await db.update(productsTable).set(parsed.data).where(eq(productsTable.id, id)).returning();
    if (!updated) { res.status(404).json({ error: "Product not found" }); return; }
    res.json({ id: updated.id, name: updated.name, slug: updated.slug, description: updated.description, tagline: updated.tagline, features: updated.features, icon: updated.icon, status: updated.status, createdAt: updated.createdAt.toISOString() });
  } catch (err) { res.status(500).json({ error: "Failed to update product" }); }
});

// DELETE /admin/products/:id
router.delete("/admin/products/:id", requireAdmin, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.json({ success: true, message: "Product deleted" });
  } catch (err) { res.status(500).json({ error: "Failed to delete product" }); }
});

// GET /admin/analytics
router.get("/admin/analytics", requireAdmin, async (_req, res) => {
  try {
    const [bookingCount] = await db.select({ count: count() }).from(bookingsTable);
    const [messageCount] = await db.select({ count: count() }).from(messagesTable);
    const [serviceCount] = await db.select({ count: count() }).from(servicesTable);
    const [pageViewCount] = await db.select({ count: count() }).from(analyticsEventsTable).where(eq(analyticsEventsTable.eventType, "page_view"));

    const recentEvents = await db.select().from(analyticsEventsTable).orderBy(desc(analyticsEventsTable.createdAt)).limit(10);

    const eventsByTypeRows = await db
      .select({ eventType: analyticsEventsTable.eventType, count: sql<number>`count(*)::int` })
      .from(analyticsEventsTable)
      .groupBy(analyticsEventsTable.eventType);

    const bookingsByStatusRows = await db
      .select({ status: bookingsTable.status, count: sql<number>`count(*)::int` })
      .from(bookingsTable)
      .groupBy(bookingsTable.status);

    res.json({
      totalPageViews: pageViewCount?.count ?? 0,
      totalBookings: bookingCount?.count ?? 0,
      totalMessages: messageCount?.count ?? 0,
      totalServices: serviceCount?.count ?? 0,
      recentEvents: recentEvents.map((e) => ({
        id: e.id,
        eventType: e.eventType,
        page: e.page,
        createdAt: e.createdAt.toISOString(),
      })),
      eventsByType: eventsByTypeRows.map((r) => ({ eventType: r.eventType, count: r.count })),
      bookingsByStatus: bookingsByStatusRows.map((r) => ({ status: r.status, count: r.count })),
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

// GET /admin/logs
router.get("/admin/logs", requireAdmin, async (_req, res) => {
  try {
    const logs = await db.select().from(systemLogsTable).orderBy(desc(systemLogsTable.createdAt)).limit(100);
    res.json(logs.map((l) => ({
      id: l.id,
      level: l.level,
      message: l.message,
      context: l.context,
      createdAt: l.createdAt.toISOString(),
    })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch logs" });
  }
});

export default router;
