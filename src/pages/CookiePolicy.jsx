import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Cookie, Shield, Settings, BarChart3, Globe, ChevronRight } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const cookieTypes = [
  { icon: Shield, title: 'Strictly Necessary Cookies', color: 'text-green-400', bg: 'bg-green-500/15', border: 'border-green-500/20', canDisable: false, desc: 'These cookies are essential for the website to function correctly. They enable core features such as page navigation, security authentication, user session management, and access to secure areas of the site. Without these cookies, services you have requested cannot be provided.', examples: ['Session authentication tokens', 'Security CSRF tokens', 'Load balancer cookies', 'Cookie consent preferences'] },
  { icon: BarChart3, title: 'Analytics & Performance Cookies', color: 'text-indigo-400', bg: 'bg-indigo-500/15', border: 'border-indigo-500/20', canDisable: true, desc: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. They help us measure the effectiveness of our content, identify technical issues, and improve overall site performance. All data collected is aggregated and cannot identify you personally.', examples: ['Google Analytics (_ga, _gid)', 'Page view duration tracking', 'Error logging and monitoring', 'Heatmap and click analytics'] },
  { icon: Settings, title: 'Functional Cookies', color: 'text-purple-400', bg: 'bg-purple-500/15', border: 'border-purple-500/20', canDisable: true, desc: 'Functional cookies allow our website to remember choices you make (such as your preferred language, region, or currency) and provide enhanced, personalised features. These cookies may be set by us or by third-party providers whose services we have added to our pages.', examples: ['Language and region preferences', 'Chat widget session state', 'Form auto-fill assistance', 'Video player preferences'] },
  { icon: Globe, title: 'Marketing & Targeting Cookies', color: 'text-rose-400', bg: 'bg-rose-500/15', border: 'border-rose-500/20', canDisable: true, desc: 'These cookies are used to deliver advertisements more relevant to you and your interests. They are also used to limit the number of times you see an advertisement and to help measure the effectiveness of advertising campaigns. They are placed by advertising networks with our permission.', examples: ['LinkedIn Insight Tag', 'Google Ads conversion tracking', 'Retargeting pixel identifiers', 'HubSpot marketing cookies'] },
]

const sections = [
  { title: 'What Are Cookies?', content: 'Cookies are small text files that are placed on your device (computer, tablet, or mobile phone) when you visit a website. They are widely used to make websites work more efficiently, provide analytics, and remember your preferences between visits. Cookies cannot execute programs or deliver viruses to your computer. They are uniquely assigned to your browser and can only be read by the web server in the domain that issued the cookie to you.' },
  { title: 'How We Use Cookies', content: 'UpNoun Global Solutions uses cookies to: (i) ensure our website functions correctly and securely, (ii) understand how visitors use our site so we can improve your experience, (iii) remember your preferences and personalize your visit, (iv) deliver relevant marketing content on our site and third-party platforms, and (v) measure the effectiveness of our communications and advertising campaigns.' },
  { title: 'Third-Party Cookies', content: 'We use a number of trusted third-party services that may also set cookies on your device when you visit our website. These include Google Analytics for website analytics, LinkedIn for professional advertising, HubSpot for CRM and marketing automation, Intercom for our live chat widget, and Cloudflare for website security and performance optimization. These third parties have their own privacy policies which we encourage you to review.' },
  { title: 'Cookie Duration', content: 'Cookies can be either "session cookies" or "persistent cookies." Session cookies are temporary and expire once you close your browser. Persistent cookies remain on your device for a set period (as defined in the cookie) or until you manually delete them. Most of our analytics cookies persist for up to 2 years, while session cookies expire when you close your browser. You can review the specific duration of each cookie in your browser settings.' },
  { title: 'Managing Your Cookie Preferences', content: 'You have the right to decide whether to accept or reject non-essential cookies. You can exercise your cookie preferences by clicking the "Cookie Preferences" link at the bottom of our website. You can also manage cookies through your browser settings — most browsers allow you to view, block, and delete cookies. Please note that blocking certain cookies may impact the functionality and user experience of our website. To opt out of Google Analytics tracking specifically, you can install the Google Analytics Opt-out Browser Add-on.' },
  { title: 'Do Not Track Signals', content: 'Some browsers include a "Do Not Track" (DNT) feature that signals to websites that you do not wish to be tracked. Currently, there is no universally accepted standard for DNT signals. Our website does not currently alter its behavior in response to DNT signals, but we do honour your cookie consent preferences made through our cookie management tool.' },
]

export default function CookiePolicy() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Cookie Policy — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-indigo-950/20" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-6">
              <Cookie className="w-7 h-7 text-indigo-400" />
            </div>
            <span className="badge mb-4 inline-flex">Legal</span>
            <h1 className="section-title mb-4">Cookie Policy</h1>
            <p className="text-slate-400 max-w-xl mx-auto">
              Last updated: January 1, 2025 · Effective: January 1, 2025
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max max-w-4xl">
          {/* Cookie types */}
          <ScrollReveal className="mb-14">
            <h2 className="text-2xl font-heading font-bold text-white mb-8">Types of Cookies We Use</h2>
            <div className="space-y-5">
              {cookieTypes.map((ct, i) => (
                <ScrollReveal key={ct.title} delay={i * 0.07}>
                  <div className={`glass-card p-6 border ${ct.border}`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl ${ct.bg} flex items-center justify-center flex-shrink-0`}>
                        <ct.icon className={`w-5 h-5 ${ct.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-white font-heading font-bold">{ct.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${ct.canDisable ? 'text-amber-400 bg-amber-400/10 border-amber-400/20' : 'text-green-400 bg-green-400/10 border-green-400/20'}`}>
                            {ct.canDisable ? 'Optional' : 'Required'}
                          </span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">{ct.desc}</p>
                        <div>
                          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Examples</p>
                          <div className="flex flex-wrap gap-2">
                            {ct.examples.map(ex => (
                              <span key={ex} className="text-xs text-slate-400 bg-white/5 border border-white/8 px-2.5 py-1 rounded-lg font-mono">{ex}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.05}>
                <div className="border-l-2 border-indigo-500/30 pl-6">
                  <h2 className="text-xl font-heading font-bold text-white mb-3">{s.title}</h2>
                  <p className="text-slate-400 leading-relaxed">{s.content}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Contact */}
          <ScrollReveal className="mt-14">
            <div className="glass-card p-7 border border-indigo-500/20">
              <h3 className="text-white font-heading font-bold text-lg mb-3">Questions About Our Cookie Policy?</h3>
              <p className="text-slate-400 text-sm mb-4">If you have any questions or concerns about how we use cookies, please contact our Data Protection team:</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-300"><ChevronRight className="w-4 h-4 text-indigo-400" /> privacy@upnoun.com</div>
                <div className="flex items-center gap-2 text-slate-300"><ChevronRight className="w-4 h-4 text-indigo-400" /> UpNoun Global Solutions, Data Protection Office, 350 Fifth Avenue, New York, NY 10118, USA</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
