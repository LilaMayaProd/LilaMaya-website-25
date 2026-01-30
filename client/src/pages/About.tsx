import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";
import { Globe, Users, Handshake, ShieldCheck, Zap } from 'lucide-react';

const PrincipleCard = ({ icon, title, children, index }: { icon: React.ReactNode; title: string; children: React.ReactNode; index: number }) => {
  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delay: index * 0.15 } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={variants}
      className="bg-[#0a0a2e]/50 border border-cyan-400/10 rounded-xl p-8 space-y-4 backdrop-blur-sm"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-cyan-900/50 rounded-lg flex items-center justify-center border-2 border-cyan-400/30 flex-shrink-0">
          {icon}
        </div>
        <h3 className="text-2xl font-bold uppercase tracking-wider text-cyan-300">{title}</h3>
      </div>
      <p className="text-neutral-300 leading-relaxed pt-2">{children}</p>
    </motion.div>
  );
};

export default function About() {
  const { t } = useTranslation();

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
            transition={{ duration: 1.5 }}
            className="py-48 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-light text-cyan-200 mb-6 leading-tight">
              {t('about_hero_subtitle')}
            </h1>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-mono">
              {t('about_hero_title')}
            </h2>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="py-16 max-w-3xl mx-auto text-left text-xl md:text-2xl font-light leading-relaxed space-y-10"
          >
            <p>{t('about_intro_p1')}</p>
            <p>{t('about_intro_p2')}</p>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="py-24"
          >
            <h2 className="text-4xl font-bold text-center mb-16 uppercase tracking-widest">{t('about_mission_title')}</h2>
            <div className="max-w-3xl mx-auto text-left text-xl font-light leading-relaxed space-y-8">
              <p>{t('about_mission_p1')}</p>
              <p className="italic text-cyan-300">{t('about_mission_quote')}</p>
              <p>{t('about_mission_p2')}</p>
            </div>
          </motion.section>

          <section className="py-24">
            <h2 className="text-4xl font-bold text-center mb-16 uppercase tracking-widest">{t('about_principles_title')}</h2>
            <div className="max-w-3xl mx-auto flex flex-col gap-12">
              <PrincipleCard icon={<Zap size={28} className="text-cyan-400" />} title={t('about_principle1_title')} index={0}>
                {t('about_principle1_desc')}
              </PrincipleCard>
              <PrincipleCard icon={<Users size={28} className="text-cyan-400" />} title={t('about_principle2_title')} index={1}>
                {t('about_principle2_desc')}
              </PrincipleCard>
              <PrincipleCard icon={<Globe size={28} className="text-cyan-400" />} title={t('about_principle3_title')} index={2}>
                {t('about_principle3_desc')}
              </PrincipleCard>
              <PrincipleCard icon={<Handshake size={28} className="text-cyan-400" />} title={t('about_principle4_title')} index={3}>
                {t('about_principle4_desc')}
              </PrincipleCard>
              <PrincipleCard icon={<ShieldCheck size={28} className="text-cyan-400" />} title={t('about_principle5_title')} index={4}>
                {t('about_principle5_desc')}
              </PrincipleCard>
            </div>
          </section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0 }}
            className="py-24 max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-12 uppercase tracking-widest">{t('about_vision_title')}</h2>
            <div className="text-xl font-light leading-relaxed space-y-8">
              <p>{t('about_vision_p1')}</p>
              <p>{t('about_vision_p2')}</p>
            </div>
          </motion.section>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1.5 }}
            className="py-32 text-center"
          >
            <h3 className="text-3xl font-bold text-cyan-300 tracking-widest">{t('about_closing')}</h3>
          </motion.div>

        </div>
        <Footer />
      </main>
    </div>
  );
}
