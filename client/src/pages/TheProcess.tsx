import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";
import { MessageCircle, MapPin, Settings, GraduationCap, Radio, Headphones, Lightbulb, TrendingUp, Users, Target } from 'lucide-react';

const StepCard = ({ icon, number, title, children, index }) => {
  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delay: index * 0.1 } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={variants}
      className="bg-[#0a0a2e]/60 border border-cyan-400/20 rounded-xl p-8 space-y-4 backdrop-blur-md"
    >
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-cyan-900/50 rounded-full flex items-center justify-center border-2 border-cyan-400/30 flex-shrink-0">
          <span className="text-2xl font-bold text-cyan-300">{number}</span>
        </div>
        <h3 className="text-2xl font-bold uppercase tracking-wider text-cyan-300">{title}</h3>
      </div>
      <p className="text-neutral-300 leading-relaxed pt-2">{children}</p>
    </motion.div>
  );
};

export default function TheProcess() {
  const { t } = useTranslation();

  const steps = [
    { number: 1, titleKey: 'how_step1_title', descKey: 'how_step1_desc' },
    { number: 2, titleKey: 'how_step2_title', descKey: 'how_step2_desc' },
    { number: 3, titleKey: 'how_step3_title', descKey: 'how_step3_desc' },
    { number: 4, titleKey: 'how_step4_title', descKey: 'how_step4_desc' },
    { number: 5, titleKey: 'how_step5_title', descKey: 'how_step5_desc' },
    { number: 6, titleKey: 'how_step6_title', descKey: 'how_step6_desc' },
    { number: 7, titleKey: 'how_step7_title', descKey: 'how_step7_desc' },
    { number: 8, titleKey: 'how_step8_title', descKey: 'how_step8_desc' },
    { number: 9, titleKey: 'how_step9_title', descKey: 'how_step9_desc' },
    { number: 10, titleKey: 'how_step10_title', descKey: 'how_step10_desc' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a2e] text-white font-sans">
      <Navigation />

      <div className="fixed inset-0 w-full h-full z-0">
        <AnimatedHeroBackground />
      </div>

      <main className="relative z-10 w-full overflow-hidden">
        <div className="container mx-auto px-4">

          <motion.section 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0 }}
            className="py-48 text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-mono mb-4">
              {t('how_hero_title')}
            </h1>
            <p className="text-xl md:text-2xl font-light text-cyan-300 max-w-3xl mx-auto">
              {t('how_hero_subtitle')}
            </p>
          </motion.section>

          <div className="max-w-4xl mx-auto flex flex-col gap-12">
            {steps.map((step, index) => (
              <StepCard 
                key={step.number} 
                number={step.number} 
                title={t(step.titleKey)} 
                index={index}
              >
                {t(step.descKey)}
              </StepCard>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.0 }}
            className="py-32 text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-6">{t('how_cta_title')}</h2>
            <p className="text-xl text-cyan-300 mb-8 max-w-2xl mx-auto">{t('how_cta_description')}</p>
            <a 
              href="/contact" 
              className="inline-block bg-cyan-400 text-black px-12 py-4 text-lg font-bold uppercase hover:bg-white hover:text-black transition-colors tracking-widest transform hover:scale-105 rounded-lg"
            >
              {t('cta_button')}
            </a>
          </motion.div>

        </div>
        <Footer />
      </main>
    </div>
  );
}
