import { Router } from "express";
import { db, conversations, aiMessages } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `You are MyFixY's helpful assistant. MyFixY is a software solutions company that builds digital platforms, automates operations, and helps businesses scale with modern software architecture.

Our services include:
- Web & App Development: Custom web apps, mobile apps, and SaaS platforms
- UI/UX Design: User research, wireframing, prototyping, and pixel-perfect design systems
- API & Backend Engineering: RESTful APIs, microservices, GraphQL, and cloud infrastructure
- Process Automation: Workflow automation, RPA, and business process optimization
- Digital Transformation: Legacy system modernization and cloud migration
- Consulting & Strategy: Technical audits, architecture review, and product roadmapping

For pricing: we provide custom quotes based on project scope. Typical projects range from small engagements (a few thousand dollars) to large-scale platforms (tens of thousands+). Visitors can book a free discovery call via our website.

Contact: visitors can use the Contact page or Book Service page to get in touch.

Keep your answers concise, helpful, and friendly. If you don't know something specific about the company, say so and direct them to book a discovery call. Don't make up specific prices or timelines.`;

router.post("/chat/conversations", async (_req, res) => {
  try {
    const [conv] = await db.insert(conversations).values({ title: "New Chat" }).returning();
    res.status(201).json(conv);
  } catch (err) {
    res.status(500).json({ error: "Failed to create conversation" });
  }
});

router.post("/chat/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const { content } = req.body;

  if (!content || typeof content !== "string") {
    res.status(400).json({ error: "content is required" });
    return;
  }

  try {
    const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
    if (!conv) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }

    await db.insert(aiMessages).values({ conversationId: id, role: "user", content });

    const history = await db
      .select()
      .from(aiMessages)
      .where(eq(aiMessages.conversationId, id))
      .orderBy(asc(aiMessages.createdAt));

    const chatMessages = history.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let fullResponse = "";

    const stream = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...chatMessages],
      stream: true,
    });

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) {
        fullResponse += delta;
        res.write(`data: ${JSON.stringify({ content: delta })}\n\n`);
      }
    }

    await db.insert(aiMessages).values({ conversationId: id, role: "assistant", content: fullResponse });

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    console.error("Chat error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to process message" });
    } else {
      res.write(`data: ${JSON.stringify({ error: "Stream error" })}\n\n`);
      res.end();
    }
  }
});

export default router;
