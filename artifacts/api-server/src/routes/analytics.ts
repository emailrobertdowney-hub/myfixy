import { Router } from "express";
import { db, analyticsEventsTable } from "@workspace/db";
import { z } from "zod/v4";

const router = Router();

const trackEventSchema = z.object({
  eventType: z.string().min(1),
  page: z.string().min(1),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

router.post("/analytics/track", async (req, res) => {
  try {
    const parsed = trackEventSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation failed", details: parsed.error.message });
      return;
    }

    await db.insert(analyticsEventsTable).values({
      eventType: parsed.data.eventType,
      page: parsed.data.page,
      metadata: parsed.data.metadata ?? null,
    });

    res.status(201).json({ success: true, message: "Event tracked" });
  } catch (err) {
    res.status(500).json({ error: "Failed to track event" });
  }
});

export default router;
