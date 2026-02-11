import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";

// Reusable animated content block for this page's specific layout
const ContentBlock = ({ title, children, alignment = "left" }) => {
  const variants = {
    hidden: { opacity: 0, x: alignment === "left" ? -50 : 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={variants}
      className={`w-full md:w-1/2 p-8 space-y-4 bg-[#0a0a2e]/90 border border-cyan-400/10 rounded-lg backdrop-blur-sm ${alignment === "left" ? "md:self-start" : "md:self-end"}`}
    >
      <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">{title}</h3>
      <p className="text-lg text-neutral-300 leading-relaxed">{children}</p>
    </motion.div>
  );
};

export default function Creative() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0a0a2e] text-white font-sans">
      <Navigation />

      {/* Fixed background for the entire page */}
      <div className="fixed inset-0 w-full h-full z-0">
        <AnimatedHeroBackground />
      </div>

      {/* Asymmetrical Hero Section */}
      <div className="h-screen w-full relative flex flex-col justify-center items-start container mx-auto px-4 text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full md:w-2/3"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-mono">
            {t('creative_hero_title')}
          </h1>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 w-full md:w-2/3 md:ml-auto md:text-right mt-4"
        >
          <h2 className="text-2xl md:text-3xl font-light text-cyan-300 tracking-wide">
            {t('creative_hero_subtitle')}
          </h2>
        </motion.div>
      </div>

      {/* Main Content with Staggered Layout */}
      <main className="relative z-10 w-full overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col items-center gap-16 md:gap-24">
          <ContentBlock title={t('creative_block1_title')} alignment="left">
            {t('creative_block1_desc')}
          </ContentBlock>

          <ContentBlock title={t('creative_block2_title')} alignment="right">
            {t('creative_block2_desc')}
          </ContentBlock>

          <ContentBlock title={t('creative_block3_title')} alignment="left">
            {t('creative_block3_desc')}
          </ContentBlock>

          <ContentBlock title={t('creative_block4_title')} alignment="right">
            {t('creative_block4_desc')}
          </ContentBlock>
        </div>

        {/* Final Section - Full Width */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="w-full py-32 mt-24 bg-black/75 backdrop-blur-xl border-y border-cyan-400/20"
        >
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold mb-12 uppercase tracking-widest">{t('creative_structure_title')}</h2>
                <p className="text-xl md:text-2xl font-light leading-relaxed max-w-4xl mx-auto mb-12">
                    {t('creative_structure_desc')}
                </p>
                <div className="grid md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">{t('creative_series_title')}</h3>
                        <p className="text-lg text-neutral-300">{t('creative_series_desc')}</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">{t('creative_hybrid_title')}</h3>
                        <p className="text-lg text-neutral-300">{t('creative_hybrid_desc')}</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">{t('creative_legacy_title')}</h3>
                        <p className="text-lg text-neutral-300">{t('creative_legacy_desc')}</p>
                    </div>
                </div>
            </div>
        </motion.div>

        <Footer />
      </main>
    </div>
  );
}
