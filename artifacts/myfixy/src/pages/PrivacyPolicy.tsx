import { motion } from "framer-motion"
import { Link } from "wouter"
import { Shield } from "lucide-react"

const LAST_UPDATED = "March 1, 2026"

export function PrivacyPolicy() {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Privacy Policy</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Last updated: {LAST_UPDATED}</p>
            </div>
          </div>
          <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
            At MyFixY, your privacy is a priority. This policy explains what information we collect, how we use it, and the choices you have.
          </p>

          <div className="space-y-10 text-foreground">
            <Section title="1. Information We Collect">
              <p>We collect information you provide directly to us, including:</p>
              <ul>
                <li><strong>Contact & booking forms</strong> — name, email address, phone number, company name, and the details of your project enquiry.</li>
                <li><strong>Communications</strong> — any messages or emails you send to us.</li>
                <li><strong>Account information</strong> — if you create an admin account, we store your email and a hashed version of your password. Passwords are never stored in plain text.</li>
              </ul>
              <p>We also collect certain information automatically when you visit our website:</p>
              <ul>
                <li>Browser type and version, operating system, and device type.</li>
                <li>Pages visited, time spent on pages, and referring URLs.</li>
                <li>IP address (used to determine approximate geographic location).</li>
                <li>Cookies and similar tracking technologies (see Section 5).</li>
              </ul>
            </Section>

            <Section title="2. How We Use Your Information">
              <p>We use the information we collect to:</p>
              <ul>
                <li>Respond to your enquiries and service booking requests.</li>
                <li>Deliver the software solutions and services you have engaged us for.</li>
                <li>Send transactional communications, such as booking confirmations and project updates.</li>
                <li>Analyse usage of our website to improve its content and performance.</li>
                <li>Comply with applicable legal obligations.</li>
              </ul>
              <p>We do not sell, rent, or trade your personal information to third parties.</p>
            </Section>

            <Section title="3. Legal Basis for Processing (GDPR)">
              <p>If you are located in the European Economic Area, we process your personal data on the following legal bases:</p>
              <ul>
                <li><strong>Contract performance</strong> — processing necessary to fulfil a service agreement with you.</li>
                <li><strong>Legitimate interests</strong> — improving our website and communications where your rights do not override our interests.</li>
                <li><strong>Consent</strong> — where you have provided explicit consent, such as for optional marketing communications.</li>
                <li><strong>Legal obligation</strong> — where we must retain or disclose data to comply with law.</li>
              </ul>
            </Section>

            <Section title="4. Data Retention">
              <p>We retain personal information for as long as necessary to fulfil the purposes described in this policy, or as required by law. Specifically:</p>
              <ul>
                <li>Contact and booking enquiries: up to 3 years from the date of last contact.</li>
                <li>Client project data: for the duration of the engagement and up to 7 years thereafter for contractual and accounting purposes.</li>
                <li>Website analytics: aggregated data is retained indefinitely; individually identifiable data is deleted after 26 months.</li>
              </ul>
            </Section>

            <Section title="5. Cookies">
              <p>We use cookies and similar technologies to operate and improve our website. Cookies we use include:</p>
              <ul>
                <li><strong>Essential cookies</strong> — required for the website to function, such as session authentication tokens. These cannot be disabled.</li>
                <li><strong>Analytics cookies</strong> — help us understand how visitors interact with our site. You may opt out via your browser settings.</li>
              </ul>
              <p>You can control cookies through your browser settings. Disabling certain cookies may affect the functionality of our website.</p>
            </Section>

            <Section title="6. Third-Party Services">
              <p>We may share your information with trusted third parties who assist us in operating our website and delivering services, including:</p>
              <ul>
                <li>Cloud hosting and infrastructure providers.</li>
                <li>Payment processors (for client invoicing) — we do not store payment card details.</li>
                <li>Analytics platforms.</li>
              </ul>
              <p>All third parties are contractually required to protect your data and may only use it for the purposes we specify.</p>
            </Section>

            <Section title="7. Security">
              <p>We implement industry-standard technical and organisational measures to protect your personal information against unauthorised access, loss, or disclosure. These include encrypted data transmission (TLS), access controls, and regular security reviews.</p>
              <p>No method of transmission over the internet is completely secure. While we strive to use commercially acceptable means to protect your data, we cannot guarantee its absolute security.</p>
            </Section>

            <Section title="8. Your Rights">
              <p>Depending on your location, you may have the following rights regarding your personal data:</p>
              <ul>
                <li><strong>Access</strong> — request a copy of the personal information we hold about you.</li>
                <li><strong>Correction</strong> — request correction of inaccurate or incomplete data.</li>
                <li><strong>Erasure</strong> — request deletion of your personal data, subject to legal retention requirements.</li>
                <li><strong>Restriction</strong> — request that we limit how we use your data in certain circumstances.</li>
                <li><strong>Portability</strong> — receive your data in a structured, machine-readable format.</li>
                <li><strong>Objection</strong> — object to processing based on legitimate interests.</li>
              </ul>
              <p>To exercise any of these rights, please contact us at <a href="mailto:privacy@myfixy.com" className="text-primary hover:underline">privacy@myfixy.com</a>. We will respond within 30 days.</p>
            </Section>

            <Section title="9. Children's Privacy">
              <p>Our website and services are not directed at children under the age of 16. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately and we will delete it.</p>
            </Section>

            <Section title="10. Changes to This Policy">
              <p>We may update this Privacy Policy from time to time. When we do, we will revise the "Last updated" date at the top of this page. We encourage you to review this policy periodically to stay informed about how we protect your information.</p>
            </Section>

            <Section title="11. Contact Us">
              <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:</p>
              <ul>
                <li><strong>Email:</strong> <a href="mailto:privacy@myfixy.com" className="text-primary hover:underline">privacy@myfixy.com</a></li>
                <li><strong>Post:</strong> MyFixY Privacy Team, San Francisco, CA, USA</li>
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
