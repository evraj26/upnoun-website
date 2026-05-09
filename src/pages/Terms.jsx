import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import ScrollReveal from '../components/common/ScrollReveal'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const sections = [
  { title: '1. Acceptance of Terms', content: 'By accessing or using UpNoun\'s website and services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services. These terms apply to all visitors, users, and others who access or use our services.' },
  { title: '2. Services', content: 'UpNoun provides BPO services, technical support outsourcing, customer experience management, AI-assisted support, and related GLOBAL SOLUTIONS. The specific services, scope, SLAs, and pricing are defined in individual Master Services Agreements (MSA) executed between UpNoun and each enterprise client.' },
  { title: '3. Intellectual Property', content: 'All content on this website, including but not limited to text, graphics, logos, button icons, images, and software, is the property of UpNoun Global Solutions and is protected by international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.' },
  { title: '4. Confidentiality', content: 'Both parties agree to maintain the confidentiality of any proprietary information, trade secrets, client data, and business information disclosed during the engagement. This obligation survives termination of any service agreement for a period of five (5) years.' },
  { title: '5. Service Level Agreements', content: 'Specific SLAs including uptime guarantees, response times, and resolution targets are defined in client-specific MSAs. Standard SLAs include 99.99% platform uptime, sub-30 second response for critical issues, and 2-hour response for enterprise inquiries. Failure to meet SLAs entitles clients to service credits as defined in their agreement.' },
  { title: '6. Limitation of Liability', content: 'To the maximum extent permitted by applicable law, UpNoun shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues. Our total liability shall not exceed the amount paid by you in the three months preceding the claim.' },
  { title: '7. Termination', content: 'Either party may terminate services as specified in the individual service agreement. UpNoun reserves the right to suspend or terminate access to services immediately for violation of these terms, non-payment, or fraudulent activity.' },
  { title: '8. Governing Law', content: 'These terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions. Any disputes shall be resolved through binding arbitration in New York, NY.' },
]

export default function Terms() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Terms & Conditions — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-10 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="container-max relative z-10">
          <ScrollReveal>
            <span className="badge mb-4 inline-flex">Legal</span>
            <h1 className="text-4xl font-heading font-bold text-white mb-4">Terms & Conditions</h1>
            <p className="text-slate-400">Last updated: May 1, 2025 · Effective: May 8, 2025</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-max max-w-4xl">
          <div className="glass-card p-8 md:p-12 space-y-10">
            <p className="text-slate-400 leading-relaxed">
              These Terms and Conditions govern your use of UpNoun Global Solutions' website and services.
              By using our services, you confirm your acceptance of these terms. Please read carefully.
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
