import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import ScrollReveal from '../components/common/ScrollReveal'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const sections = [
  { title: '1. Information We Collect', content: 'We collect information you provide directly to us, such as when you fill out a contact form, request a quote, apply for a job, or subscribe to our newsletter. This may include your name, email address, phone number, company name, and any other information you choose to provide. We also collect information automatically when you use our services, including log data, device information, and cookies.' },
  { title: '2. How We Use Your Information', content: 'We use the information we collect to: provide, maintain, and improve our services; send you technical notices, updates, and support messages; respond to your comments and questions; send you marketing communications (where permitted by law); monitor and analyze trends, usage, and activities in connection with our services; detect, investigate, and prevent fraudulent transactions and other illegal activities; and comply with legal obligations.' },
  { title: '3. Information Sharing', content: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with trusted third-party service providers who assist us in operating our website and delivering services, subject to confidentiality agreements. We may also disclose information when required by law or to protect our rights.' },
  { title: '4. Data Security', content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. We are ISO 27001 certified and SOC 2 Type II compliant. However, no method of transmission over the Internet or electronic storage is 100% secure.' },
  { title: '5. Data Retention', content: 'We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law. When information is no longer needed, we securely delete or anonymize it.' },
  { title: '6. Your Rights (GDPR)', content: 'If you are in the European Economic Area, you have the right to: access your personal data; rectify inaccurate data; request erasure of your data; restrict processing; data portability; object to processing; and withdraw consent. To exercise these rights, contact us at privacy@upnoun.com.' },
  { title: '7. Cookies', content: 'We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. If you do not accept cookies, some portions of our service may not function properly.' },
  { title: '8. Contact Us', content: 'If you have questions about this Privacy Policy or our data practices, please contact us at: privacy@upnoun.com | UpNoun Global Solutions, 350 Fifth Avenue, Suite 6000, New York, NY 10118, USA.' },
]

export default function PrivacyPolicy() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Privacy Policy — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-10 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="container-max relative z-10">
          <ScrollReveal>
            <span className="badge mb-4 inline-flex">Legal</span>
            <h1 className="text-4xl font-heading font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-slate-400">Last updated: May 1, 2025 · Effective: May 8, 2025</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-max max-w-4xl">
          <div className="glass-card p-8 md:p-12 space-y-10">
            <p className="text-slate-400 leading-relaxed">
              UpNoun Global Solutions ("UpNoun," "we," "our," or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our
              website or use our services. Please read this policy carefully.
            </p>
            {sections.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.04}>
                <div className="border-t border-white/10 pt-8">
                  <h2 className="text-xl font-heading font-bold text-white mb-4">{s.title}</h2>
                  <p className="text-slate-400 leading-relaxed text-sm">{s.content}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
