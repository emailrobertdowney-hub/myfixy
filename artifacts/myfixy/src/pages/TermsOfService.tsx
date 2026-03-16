import { motion } from "framer-motion"
import { Link } from "wouter"
import { FileText } from "lucide-react"

const LAST_UPDATED = "March 1, 2026"

export function TermsOfService() {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Terms of Service</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Last updated: {LAST_UPDATED}</p>
            </div>
          </div>
          <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
            Please read these Terms of Service carefully before using our website or engaging MyFixY for any services. By accessing our website or placing a booking, you agree to be bound by these terms.
          </p>

          <div className="space-y-10 text-foreground">
            <Section title="1. Acceptance of Terms">
              <p>By accessing or using the MyFixY website (myfixy.com) or any services offered by MyFixY ("we", "us", or "our"), you confirm that you are at least 18 years of age, have the legal authority to enter into a binding agreement, and agree to comply with these Terms of Service.</p>
              <p>If you are using our services on behalf of an organisation, you represent that you have authority to bind that organisation to these terms.</p>
            </Section>

            <Section title="2. Services">
              <p>MyFixY provides custom software engineering, product design, automation, and related digital services. The specific scope, deliverables, timeline, and pricing for each engagement are agreed in a separate Statement of Work (SOW) or service agreement.</p>
              <p>We reserve the right to:</p>
              <ul>
                <li>Modify or discontinue any service offering at any time with reasonable notice.</li>
                <li>Decline a project request at our sole discretion.</li>
                <li>Engage subcontractors or third-party partners to assist in delivering services, while maintaining responsibility for the overall quality of deliverables.</li>
              </ul>
            </Section>

            <Section title="3. Booking & Engagement Process">
              <p>Submitting a booking request through our website does not constitute a binding contract. An engagement only begins when both parties have executed a written agreement (SOW, proposal, or equivalent).</p>
              <p>We will acknowledge booking requests within 2 business days and schedule a discovery call to understand your requirements before issuing a formal proposal.</p>
            </Section>

            <Section title="4. Payment Terms">
              <p>Unless otherwise stated in your service agreement:</p>
              <ul>
                <li>A deposit of 50% of the project fee is due before work commences.</li>
                <li>The remaining balance is due upon delivery of the final deliverables or as specified in milestone-based agreements.</li>
                <li>Invoices are payable within 14 days of the invoice date.</li>
                <li>Overdue payments accrue interest at 1.5% per month.</li>
              </ul>
              <p>All fees are exclusive of applicable taxes (e.g. VAT, GST) unless stated otherwise. You are responsible for any taxes applicable to your purchase.</p>
            </Section>

            <Section title="5. Intellectual Property">
              <p><strong>Client-owned deliverables:</strong> Upon receipt of full payment, MyFixY assigns to you all intellectual property rights in the custom deliverables created specifically for your project, except for any third-party components or pre-existing MyFixY tools and frameworks.</p>
              <p><strong>MyFixY tools and frameworks:</strong> We retain ownership of any pre-existing code, libraries, frameworks, and tools used in the delivery of your project. You receive a non-exclusive, perpetual licence to use these solely in connection with the deliverables.</p>
              <p><strong>Portfolio use:</strong> Unless you request otherwise in writing, MyFixY reserves the right to reference your project in our portfolio and marketing materials without disclosing confidential information.</p>
            </Section>

            <Section title="6. Confidentiality">
              <p>Both parties agree to keep confidential any non-public information shared during the engagement. This includes business processes, technical specifications, pricing, and customer data. This obligation survives termination of the engagement for a period of 3 years.</p>
              <p>Confidentiality does not apply to information that: (a) is or becomes publicly known through no breach of this agreement; (b) was already known to the receiving party; or (c) is required to be disclosed by law.</p>
            </Section>

            <Section title="7. Client Responsibilities">
              <p>To ensure timely and high-quality delivery, you agree to:</p>
              <ul>
                <li>Provide accurate, complete, and timely information and feedback when requested.</li>
                <li>Designate a primary point of contact with authority to make project decisions.</li>
                <li>Ensure that any content, data, or materials you provide do not infringe third-party rights.</li>
                <li>Promptly review and approve deliverables or provide specific, actionable feedback.</li>
              </ul>
              <p>Delays caused by your failure to meet these responsibilities may affect timelines and could result in additional charges.</p>
            </Section>

            <Section title="8. Warranties & Disclaimers">
              <p>MyFixY warrants that services will be performed in a professional and workmanlike manner consistent with industry standards. We provide a 30-day warranty on delivered software, during which we will fix bugs at no additional cost.</p>
              <p>To the maximum extent permitted by law, we disclaim all other warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that our website will be uninterrupted, error-free, or free of viruses.</p>
            </Section>

            <Section title="9. Limitation of Liability">
              <p>To the fullest extent permitted by applicable law, MyFixY's total liability to you for any claims arising out of or related to these terms or our services shall not exceed the total fees paid by you to MyFixY in the 12 months preceding the claim.</p>
              <p>In no event shall MyFixY be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities, even if advised of the possibility of such damages.</p>
            </Section>

            <Section title="10. Termination">
              <p>Either party may terminate an engagement with 14 days' written notice. Upon termination:</p>
              <ul>
                <li>You must pay for all work completed up to the termination date, at a pro-rata daily rate.</li>
                <li>MyFixY will deliver all completed work and project assets to you.</li>
                <li>Any advance payments for work not yet started will be refunded within 14 business days.</li>
              </ul>
              <p>We may terminate immediately and without notice if you breach these terms in a material way that is not remedied within 7 days of written notice.</p>
            </Section>

            <Section title="11. Governing Law & Disputes">
              <p>These Terms of Service are governed by the laws of the State of California, USA, without regard to conflict of law principles. Any disputes shall first be attempted to be resolved through good-faith negotiation. If unresolved within 30 days, disputes shall be submitted to binding arbitration in San Francisco, California.</p>
            </Section>

            <Section title="12. Changes to These Terms">
              <p>We may update these Terms of Service at any time. Material changes will be communicated via a notice on our website at least 14 days before taking effect. Continued use of our website or services after changes take effect constitutes acceptance of the revised terms.</p>
            </Section>

            <Section title="13. Contact">
              <p>For questions about these Terms of Service, please contact us:</p>
              <ul>
                <li><strong>Email:</strong> <a href="mailto:legal@myfixy.com" className="text-primary hover:underline">legal@myfixy.com</a></li>
                <li><strong>Post:</strong> MyFixY Legal Team, San Francisco, CA, USA</li>
              </ul>
            </Section>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link href="/" className="text-primary hover:underline font-medium">← Back to Home</Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-display font-bold text-foreground mb-4 pb-2 border-b border-border">{title}</h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_strong]:text-foreground [&_strong]:font-semibold">
        {children}
      </div>
    </section>
  )
}
