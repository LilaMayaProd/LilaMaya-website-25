import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";

// Reusable animated card component for this page's specific layout
const ValueCard = ({ title, children, index }: { title: string; children: React.ReactNode; index: number }) => {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: index * 0.15 } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={variants}
      className="w-full max-w-4xl mx-auto p-8 space-y-4 bg-[#0a0a2e]/80 border border-cyan-400/20 rounded-lg backdrop-blur-md shadow-2xl shadow-black/50"
    >
      <h3 className="text-3xl font-bold uppercase tracking-widest text-cyan-300 mb-4">{title}</h3>
      <div className="text-lg text-neutral-300 leading-relaxed space-y-4">{children}</div>
    </motion.div>
  );
};

export default function Monetisation() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0a0a2e] text-white font-sans">
      <Navigation />

      {/* Fixed background for the entire page */}
      <div className="fixed inset-0 w-full h-full z-0">
        <AnimatedHeroBackground />
      </div>

      {/* Hero Section */}
      <div className="h-screen w-full relative flex flex-col justify-center items-center text-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 space-y-6 max-w-5xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-mono">
            {t('monetisation_hero_title')}
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-cyan-300 tracking-wide">
            {t('monetisation_hero_subtitle')}
          </h2>
        </motion.div>
      </div>

      {/* Main Content with Cascading Cards */}
      <main className="relative z-10 w-full overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col items-center gap-16 md:gap-24">
          
          <ValueCard title={t('monetisation_card1_title')} index={0}>
            <p>{t('monetisation_card1_p1')}</p>
            <p>{t('monetisation_card1_p2')}</p>
          </ValueCard>

          <ValueCard title={t('monetisation_card2_title')} index={1}>
            <p>{t('monetisation_card2_p1')}</p>
            <p>{t('monetisation_card2_p2')}</p>
          </ValueCard>

          <ValueCard title={t('monetisation_card3_title')} index={2}>
            <p>{t('monetisation_card3_p1')}</p>
            <p>{t('monetisation_card3_p2')}</p>
          </ValueCard>

          <ValueCard title={t('monetisation_card4_title')} index={3}>
            <p><b>{t('monetisation_card4_subtitle1')}</b> {t('monetisation_card4_p1')}</p>
            <p><b>{t('monetisation_card4_subtitle2')}</b> {t('monetisation_card4_p2')}</p>
            <p><b>{t('monetisation_card4_subtitle3')}</b> {t('monetisation_card4_p3')}</p>
          </ValueCard>

        </div>

        {/* Final Comparison Section */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="w-full py-32 mt-24"
        >
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold mb-12 uppercase tracking-widest">{t('monetisation_comparison_title')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-cyan-700/50 font-mono text-lg max-w-4xl mx-auto">
                    <div className="p-4 bg-black/50 text-center border-b-2 border-cyan-700/50">
                        <h3 className="font-bold text-neutral-400">{t('monetisation_traditional_title')}</h3>
                    </div>
                    <div className="p-4 bg-cyan-900/30 text-center border-b-2 border-l-2 border-cyan-700/50">
                        <h3 className="font-bold text-cyan-300">{t('monetisation_lilamaya_title')}</h3>
                    </div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">{t('monetisation_row1_traditional')}</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">{t('monetisation_row1_lilamaya')}</div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">{t('monetisation_row2_traditional')}</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">{t('monetisation_row2_lilamaya')}</div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">{t('monetisation_row3_traditional')}</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">{t('monetisation_row3_lilamaya')}</div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">{t('monetisation_row4_traditional')}</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">{t('monetisation_row4_lilamaya')}</div>
                </div>
            </div>
        </motion.div>

        <Footer />
      </main>
    </div>
  );
}
