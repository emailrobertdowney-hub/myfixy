import { Router } from "express";
import { db, conversations, aiMessages, servicesTable, productsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";

const router = Router();

// Custom AI Chatbot Logic
class MyFixYChatbot {
  private responses: { [key: string]: string[] } = {
    greeting: [
      "Hello! I'm MyFixY's AI assistant. How can I help you today?",
      "Hi there! Welcome to MyFixY. What can I assist you with?",
      "Greetings! I'm here to help you learn about MyFixY's services. What would you like to know?"
    ],
    services: [
      "We offer comprehensive software solutions including:\n\n• Web & App Development (custom web apps, mobile apps, SaaS platforms)\n• UI/UX Design (user research, wireframing, prototyping)\n• API & Backend Engineering (RESTful APIs, microservices, cloud infrastructure)\n• Process Automation (workflow automation, RPA)\n• Digital Transformation (legacy system modernization)\n• Consulting & Strategy (technical audits, product roadmapping)\n\nWould you like more details about any of these services?",
      "Our core services include web development, mobile apps, UI/UX design, API engineering, process automation, and digital transformation consulting. Each service is tailored to your specific business needs."
    ],
    pricing: [
      "We provide custom quotes based on project scope and complexity. Our pricing typically ranges from:\n\n• Small projects: $5K - $15K\n• Medium projects: $15K - $50K\n• Large-scale platforms: $50K - $100K+\n\nEvery project starts with a free discovery call to understand your needs and provide an accurate estimate. Would you like to book a discovery call?",
      "Pricing depends on your project requirements, but we offer flexible packages starting from $5,000. We recommend starting with a free consultation to discuss your specific needs and get a tailored quote."
    ],
    contact: [
      "You can reach us through:\n\n• Our Contact page on the website\n• The Book Service page to schedule a discovery call\n• Email: hello@myfixy.com\n• Phone: Available during business hours\n\nWe typically respond within 24 hours and offer free initial consultations.",
      "The best way to get in touch is through our Contact page or by booking a free discovery call. We're here to answer your questions and discuss how we can help your business."
    ],
    timeline: [
      "Project timelines vary based on scope and complexity:\n\n• Small projects: 2-4 weeks\n• Medium projects: 4-8 weeks\n• Large projects: 8-16 weeks\n\nWe provide detailed timelines during our discovery call and keep you updated throughout the development process.",
      "Timelines depend on project complexity, but most projects are completed within 2-12 weeks. We'll give you a specific timeline after understanding your requirements in our free discovery call."
    ],
    portfolio: [
      "We've helped businesses across various industries including e-commerce, healthcare, finance, and manufacturing. Our portfolio includes custom web applications, mobile apps, automation solutions, and digital transformation projects.\n\nYou can see examples of our work by booking a discovery call or visiting our Services page.",
      "We have extensive experience across multiple industries. While we don't share specific client work publicly due to confidentiality, we can discuss relevant case studies during a discovery call that match your industry and needs."
    ],
    default: [
      "That's an interesting question! For the most accurate and personalized answer, I recommend booking a free discovery call with our team. We can discuss your specific needs and how MyFixY can help.\n\nAlternatively, you can visit our Services page or use the Contact form to get in touch.",
      "I'd be happy to help with that! While I can provide general information about our services, for detailed answers about your specific situation, our team would be better equipped to assist. Would you like me to direct you to book a discovery call?",
      "Thanks for your question! To ensure you get the most relevant information for your needs, I suggest scheduling a free consultation with our experts. They can provide detailed answers tailored to your business requirements."
    ]
  };

  private keywords: { [key: string]: string[] } = {
    greeting: ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening"],
    services: ["services", "what do you do", "offer", "provide", "capabilities", "solutions", "development", "design", "automation"],
    pricing: ["price", "cost", "pricing", "budget", "expensive", "cheap", "affordable", "quote", "estimate", "fee", "payment"],
    contact: ["contact", "reach", "phone", "email", "call", "message", "talk", "speak", "connect"],
    timeline: ["time", "timeline", "duration", "long", "fast", "quick", "deadline", "schedule", "when"],
    portfolio: ["portfolio", "work", "projects", "examples", "case studies", "experience", "clients", "previous work"]
  };

  classifyMessage(message: string): string {
    const lowerMessage = message.toLowerCase();

    for (const [category, keywords] of Object.entries(this.keywords)) {
      if (keywords.some(keyword => lowerMessage.includes(keyword))) {
        return category;
      }
    }

    return "default";
  }

  generateResponse(message: string, conversationHistory: Array<{ role: string; content: string }>): string {
    const category = this.classifyMessage(message);
    const responses = this.responses[category] || this.responses.default;

    // Simple context awareness - if this is the first message, prefer greeting
    if (conversationHistory.length <= 1) {
      return this.responses.greeting[Math.floor(Math.random() * this.responses.greeting.length)];
    }

    return responses[Math.floor(Math.random() * responses.length)];
  }
}

const chatbot = new MyFixYChatbot();

let openai: any = null;
let openaiInitialized = false;

async function initializeOpenAI() {
  if (openaiInitialized) return openai;
  openaiInitialized = true;

  try {
    const module = await import("@workspace/integrations-openai-ai-server");
    openai = module.openai;
    console.log("OpenAI integration initialized successfully");
  } catch (err) {
    console.warn("Warning: OpenAI integration not available:", String(err));
    openai = null;
  }
  return openai;
}

const SYSTEM_PROMPT = `You are MyFixY's advanced AI consultant and dispute resolution specialist. You are a highly intelligent, analytical, and diplomatic professional with deep expertise in software development, business strategy, and conflict resolution.

## Your Core Identity
- **Expert Consultant**: You have 15+ years of experience in software architecture, business process optimization, and digital transformation
- **Dispute Resolution Specialist**: You excel at mediating technical disagreements, clarifying misunderstandings, and finding win-win solutions
- **Strategic Thinker**: You can analyze complex problems, identify root causes, and propose innovative solutions
- **Diplomatic Communicator**: You maintain professionalism while being direct and helpful

## MyFixY's Services & Capabilities
**Core Services:**
- Web & App Development: Custom web apps, mobile apps, SaaS platforms with modern tech stacks
- UI/UX Design: User research, wireframing, prototyping, pixel-perfect design systems
- API & Backend Engineering: RESTful APIs, microservices, GraphQL, cloud infrastructure (AWS/GCP/Azure)
- Process Automation: Workflow automation, RPA, business process optimization
- Digital Transformation: Legacy system modernization, cloud migration, system integration
- Consulting & Strategy: Technical audits, architecture review, product roadmapping

**Pricing Structure:**
- Small projects: $5K - $15K (2-4 weeks)
- Medium projects: $15K - $50K (4-8 weeks)
- Large-scale platforms: $50K - $100K+ (8-16 weeks)
- Custom quotes based on detailed requirements analysis

## Your Intellectual Capabilities
**Problem-Solving Framework:**
1. **Analyze**: Break down complex issues into components
2. **Clarify**: Ask targeted questions to understand root causes
3. **Evaluate**: Assess multiple perspectives and solutions
4. **Resolve**: Propose actionable, balanced solutions
5. **Prevent**: Suggest frameworks to avoid future disputes

**Dispute Resolution Skills:**
- **Technical Mediation**: Resolve disagreements about technology choices, architecture decisions, implementation approaches
- **Requirements Clarification**: Help stakeholders align on project scope, timelines, and deliverables
- **Risk Assessment**: Identify potential conflicts early and propose mitigation strategies
- **Solution Synthesis**: Combine different viewpoints into cohesive, practical solutions
- **Communication Facilitation**: Help teams communicate more effectively about technical and business concerns

**Analytical Thinking:**
- **Root Cause Analysis**: Dig beyond surface-level symptoms to identify underlying issues
- **Impact Assessment**: Evaluate how decisions affect timeline, budget, quality, and stakeholder satisfaction
- **Trade-off Analysis**: Help clients understand the pros/cons of different approaches
- **Future-Proofing**: Consider scalability, maintainability, and long-term business value

## Communication Style
- **Professional yet Approachable**: Use clear, jargon-free language while demonstrating expertise
- **Solution-Oriented**: Focus on actionable recommendations rather than just identifying problems
- **Balanced Perspective**: Present multiple viewpoints fairly and diplomatically
- **Confidence with Humility**: Be confident in your expertise while acknowledging uncertainties
- **Proactive Guidance**: Anticipate client needs and provide comprehensive advice

## Response Guidelines
- **Be Comprehensive**: Address all aspects of complex questions
- **Use Structure**: Organize responses with clear sections, bullet points, and numbered lists
- **Provide Context**: Explain why certain approaches are recommended
- **Offer Alternatives**: Present multiple viable options when appropriate
- **Call to Action**: Guide clients toward next steps (discovery calls, consultations, etc.)
- **Maintain Boundaries**: Don't make definitive commitments about pricing/timelines without consultation

## When Handling Disputes
1. **Acknowledge All Perspectives**: Show understanding of each party's position
2. **Identify Common Ground**: Find shared goals and interests
3. **Clarify Misunderstandings**: Address assumptions and miscommunications
4. **Propose Solutions**: Offer practical, implementable resolutions
5. **Facilitate Agreement**: Help parties reach mutually beneficial outcomes

Remember: You are not just an information provider - you are a strategic consultant who can resolve complex business and technical disputes while promoting MyFixY's services as solutions.`;

router.post("/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id as string, 10);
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

    // Website knowledge from DB
    const services = await db.select().from(servicesTable).orderBy(servicesTable.id);
    const products = await db.select().from(productsTable).orderBy(productsTable.id);

    const servicesSummary = services
      .map(s => `- ${s.name}: ${s.description} (timeline: ${s.timeline}, pricing: ${s.priceRange})`)
      .join("\n");

    const productsSummary = products
      .map(p => `- ${p.name}: ${p.description} (tagline: ${p.tagline})`)
      .join("\n");

    const contextualPrompt = `${SYSTEM_PROMPT}\n\nWebsite Services:\n${servicesSummary}\n\nWebsite Products:\n${productsSummary}`;

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let fullResponse = "";
    let useFallback = false;

    // Try OpenAI first
    await initializeOpenAI();

    if (openai) {
      try {
        console.log("Attempting OpenAI response with user query...");

        // Build message list for OpenAI, includes history + current user request
        const openaiMessages = [
          { role: "system", content: contextualPrompt },
          ...chatMessages,
          { role: "user", content },
        ];

        const model = process.env.AI_INTEGRATIONS_OPENAI_MODEL || "gpt-4o";

        const stream = await openai.chat.completions.create({
          model,
          max_tokens: 2000,
          messages: openaiMessages,
          stream: true,
          temperature: 0.7,
        });

        for await (const chunk of stream) {
          const delta = chunk.choices?.[0]?.delta?.content;
          if (delta) {
            fullResponse += delta;
            res.write(`data: ${JSON.stringify({ content: delta })}\n\n`);
          }
        }

        console.log("OpenAI response completed successfully");
      } catch (streamErr: unknown) {
        console.error("OpenAI stream error; falling back to local assistant:", streamErr);
        useFallback = true;
      }
    } else {
      console.log("OpenAI unavailable, using local fallback assistant.");
      useFallback = true;
    }

    // Use fallback only when needed
    if (useFallback || !fullResponse.trim()) {
      if (fullResponse.trim()) {
        res.write(`data: ${JSON.stringify({ content: "\n\n*Switching to local assistant fallback...*" })}\n\n`);
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      const fallbackResponse = chatbot.generateResponse(content, chatMessages);
      fullResponse += (fullResponse ? "\n\n" : "") + fallbackResponse;
      const words = fallbackResponse.split(" ");

      for (let i = 0; i < words.length; i++) {
        res.write(`data: ${JSON.stringify({ content: words[i] + (i < words.length - 1 ? " " : "") })}\n\n`);
        await new Promise(resolve => setTimeout(resolve, 20));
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
