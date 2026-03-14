import { Router } from "express";
import { db, messagesTable } from "@workspace/db";
import { z } from "zod/v4";
import { log } from "../lib/logger.js";

const router = Router();

const createContactSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  message: z.string().min(10),
});

router.post("/contact", async (req, res) => {
  try {
    const parsed = createContactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Validation failed", details: parsed.error.message });
      return;
    }

    const [msg] = await db.insert(messagesTable).values(parsed.data).returning();
    await log("info", "New contact message", { messageId: msg.id, email: msg.email });

    res.status(201).json({
      id: msg.id,
      name: msg.name,
      email: msg.email,
      message: msg.message,
      read: msg.read,
      createdAt: msg.createdAt.toISOString(),
    });
  } catch (err) {
    await log("error", "Failed to create message", { error: String(err) });
    res.status(500).json({ error: "Failed to submit message" });
  }
});

export default router;
