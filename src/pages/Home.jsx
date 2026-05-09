import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Hero from '../components/home/Hero'
import TrustedBy from '../components/home/TrustedBy'
import ServicesGrid from '../components/home/ServicesGrid'
import StatsCounter from '../components/home/StatsCounter'
import ChallengesSection from '../components/home/ChallengesSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import EngagementModel from '../components/home/EngagementModel'
import AISection from '../components/home/AISection'
import TestimonialsSlider from '../components/home/TestimonialsSlider'
import GlobalMap from '../components/home/GlobalMap'
import FAQSection from '../components/home/FAQSection'
import ContactCTA from '../components/home/ContactCTA'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

export default function Home() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet>
        <title>UpNoun — Premium BPO & Tech Support</title>
        <meta name="description" content="Scale your business with UpNoun's enterprise BPO and technical support solutions. 500+ global clients, 99.9% uptime, 24/7 coverage." />
      </Helmet>

      <Hero />
      <TrustedBy />
      <ServicesGrid />
      <StatsCounter />
      <ChallengesSection />
      <WhyChooseUs />
      <EngagementModel />
      <AISection />
      <TestimonialsSlider />
      <GlobalMap />
      <FAQSection />
      <ContactCTA />
    </motion.div>
  )
}
