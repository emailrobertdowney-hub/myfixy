import { db, adminsTable, servicesTable, productsTable } from "@workspace/db";
import crypto from "crypto";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + "myfixy-salt").digest("hex");
}

async function seed() {
  console.log("Seeding database...");

  // Admin
  await db.insert(adminsTable).values({
    email: "admin@myfixy.com",
    passwordHash: hashPassword("admin123"),
  }).onConflictDoNothing();
  console.log("Admin created: admin@myfixy.com / admin123");

  // Services
  const services = [
    { name: "Product Design", slug: "product-design", category: "Design", priceRange: "$5K-$15K", icon: "Palette", description: "End-to-end product design from concept to launch. We craft intuitive interfaces and seamless user experiences that delight users and drive business outcomes.", technologies: ["Figma", "Adobe XD", "Framer", "Lottie"], timeline: "4-6 weeks", deliverables: ["Design System", "Wireframes", "High-fidelity mockups", "Prototype", "Handoff documentation"], featured: true },
    { name: "Automation & AI", slug: "automation-ai", category: "AI", priceRange: "$10K-$50K", icon: "Bot", description: "Leverage cutting-edge AI and automation to streamline your operations, reduce manual work, and unlock new capabilities for your business.", technologies: ["Python", "OpenAI", "LangChain", "n8n", "Zapier", "AWS Lambda"], timeline: "6-12 weeks", deliverables: ["Automation workflows", "AI integration", "Training documentation", "Monitoring dashboard"], featured: true },
    { name: "Systems Architecture", slug: "systems-architecture", category: "Engineering", priceRange: "$15K-$50K", icon: "Network", description: "Design and build scalable, resilient system architectures that grow with your business. From microservices to cloud infrastructure, we engineer for the future.", technologies: ["AWS", "GCP", "Kubernetes", "Terraform", "PostgreSQL", "Redis"], timeline: "8-16 weeks", deliverables: ["Architecture diagram", "Infrastructure code", "Documentation", "Migration plan"], featured: true },
    { name: "Product Engineering", slug: "product-engineering", category: "Engineering", priceRange: "$20K-$100K", icon: "Code2", description: "Full-cycle product engineering from MVP to scale. We build robust, performant applications using modern technology stacks and engineering best practices.", technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Docker"], timeline: "12-24 weeks", deliverables: ["Production application", "Source code", "CI/CD pipeline", "Testing suite", "Documentation"], featured: true },
    { name: "Data & Analytics", slug: "data-analytics", category: "Data", priceRange: "$10K-$40K", icon: "BarChart3", description: "Transform raw data into actionable insights. We build data pipelines, dashboards, and analytics platforms that help you make smarter decisions.", technologies: ["Python", "dbt", "Snowflake", "BigQuery", "Tableau", "Metabase"], timeline: "6-10 weeks", deliverables: ["Data pipeline", "Analytics dashboard", "Reports", "Data documentation"], featured: false },
    { name: "Security & Compliance", slug: "security-compliance", category: "Security", priceRange: "$10K-$30K", icon: "Shield", description: "Protect your digital assets with comprehensive security audits, penetration testing, and compliance frameworks tailored to your industry requirements.", technologies: ["OWASP", "SOC 2", "ISO 27001", "Penetration testing", "Vault"], timeline: "4-8 weeks", deliverables: ["Security audit report", "Remediation plan", "Compliance documentation", "Training materials"], featured: false },
    { name: "Graphic Design", slug: "graphic-design", category: "Design", priceRange: "$2K-$10K", icon: "Brush", description: "Compelling visual identities, marketing materials, and brand assets that communicate your value and make a lasting impression.", technologies: ["Adobe Illustrator", "Photoshop", "InDesign", "Canva"], timeline: "2-4 weeks", deliverables: ["Brand guidelines", "Logo variations", "Marketing collateral", "Digital assets"], featured: false },
    { name: "UI/UX Design", slug: "ui-ux-design", category: "Design", priceRange: "$8K-$25K", icon: "Layout", description: "Research-driven UI/UX design that puts users first. We conduct usability testing, create information architectures, and design interfaces that convert.", technologies: ["Figma", "Maze", "Hotjar", "Optimal Workshop"], timeline: "6-10 weeks", deliverables: ["User research report", "Information architecture", "UI design system", "Usability test results"], featured: false },
    { name: "Workflow Automation", slug: "workflow-automation", category: "AI", priceRange: "$5K-$20K", icon: "Workflow", description: "Eliminate repetitive tasks and connect your tools. We build custom automation workflows that save time and reduce errors across your entire operation.", technologies: ["Make.com", "n8n", "Zapier", "Python", "REST APIs"], timeline: "3-6 weeks", deliverables: ["Automation workflows", "Integration documentation", "Testing report", "Maintenance guide"], featured: false },
    { name: "Systems Design", slug: "systems-design", category: "Engineering", priceRange: "$10K-$35K", icon: "Cpu", description: "Design reliable, maintainable software systems. We help teams define clear boundaries, data flows, and integration patterns that scale.", technologies: ["Domain-Driven Design", "Event Sourcing", "CQRS", "GraphQL", "gRPC"], timeline: "4-8 weeks", deliverables: ["System design document", "API specifications", "Database schemas", "Implementation guide"], featured: false },
    { name: "Software Products", slug: "software-products", category: "Engineering", priceRange: "$30K-$150K", icon: "Package", description: "Build and launch software products from ideation to market. We handle the full lifecycle — strategy, design, development, and go-to-market planning.", technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Stripe", "Auth0"], timeline: "16-32 weeks", deliverables: ["Production software", "Marketing site", "Documentation", "Support playbook"], featured: false },
    { name: "Web Design", slug: "web-design", category: "Design", priceRange: "$3K-$12K", icon: "Globe", description: "Beautiful, responsive websites that represent your brand and drive conversions. From landing pages to full marketing sites, we design for impact.", technologies: ["Figma", "Next.js", "Webflow", "Tailwind CSS"], timeline: "3-6 weeks", deliverables: ["Website design", "Responsive layouts", "CMS setup", "SEO optimization"], featured: false },
    { name: "App Development", slug: "app-development", category: "Engineering", priceRange: "$25K-$120K", icon: "Smartphone", description: "Native and cross-platform mobile applications built for performance and user delight. We develop iOS and Android apps that users love.", technologies: ["React Native", "Expo", "Swift", "Kotlin", "Firebase"], timeline: "12-20 weeks", deliverables: ["iOS app", "Android app", "API backend", "App store submission", "Documentation"], featured: true },
  ];

  for (const s of services) {
    await db.insert(servicesTable).values(s).onConflictDoNothing();
  }
  console.log(`Seeded ${services.length} services`);

  // Products
  const products = [
    { name: "Stack", slug: "stack", tagline: "Your all-in-one operations platform", description: "Stack is a unified operations platform that brings your tools, workflows, and team together in one powerful workspace. Say goodbye to context-switching and hello to seamless productivity.", features: ["Unified dashboard", "Team collaboration", "Workflow builder", "Integrations marketplace", "Real-time analytics", "Role-based access control"], icon: "Layers", status: "active" },
    { name: "Flowstate", slug: "flowstate", tagline: "Intelligent workflow automation", description: "Flowstate transforms how you automate business processes. Use our visual editor to build powerful workflows that connect any tool or service, triggered by any event.", features: ["Visual workflow editor", "300+ integrations", "AI-powered triggers", "Custom logic & conditions", "Error handling & retry", "Audit logs & monitoring"], icon: "GitMerge", status: "active" },
    { name: "Groundwork", slug: "groundwork", tagline: "The developer platform for fast teams", description: "Groundwork gives your engineering team the infrastructure primitives they need to ship features faster. Built-in auth, storage, queues, and more — fully managed.", features: ["Authentication & SSO", "File storage", "Background jobs", "Email & notifications", "Database management", "API gateway"], icon: "Database", status: "active" },
  ];

  for (const p of products) {
    await db.insert(productsTable).values(p).onConflictDoNothing();
  }
  console.log(`Seeded ${products.length} products`);

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
