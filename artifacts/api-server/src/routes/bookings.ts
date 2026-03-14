import { Router } from "express";
import { db, bookingsTable, servicesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";
import { log } from "../lib/logger.js";

const router = Router();

const createBookingSchema = z.object({
  customerName: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  company: z.string().min(1),
  serviceId: z.number().int().positive(),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  description: z.string().min(10),
});

router.post("/bookings", async (req, res) => {
  try {
    const parsed = createBookingSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation failed", details: parsed.error.message });
      return;
    }

    const [booking] = await db.insert(bookingsTable).values(parsed.data).returning();

    const [service] = await db.select({ name: servicesTable.name }).from(servicesTable).where(eq(servicesTable.id, parsed.data.serviceId));

    await log("info", "New booking created", { bookingId: booking.id, email: booking.email });

    res.status(201).json({
      id: booking.id,
      customerName: booking.customerName,
      email: booking.email,
      phone: booking.phone,
      company: booking.company,
      serviceId: booking.serviceId,
      serviceName: service?.name ?? "Unknown",
      budget: booking.budget,
      timeline: booking.timeline,
      description: booking.description,
      status: booking.status,
      createdAt: booking.createdAt.toISOString(),
    });
  } catch (err) {
    await log("error", "Failed to create booking", { error: String(err) });
    res.status(500).json({ error: "Failed to create booking" });
  }
});

export default router;
