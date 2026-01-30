import { useTranslation, Trans } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion, useScroll, useTransform } from "framer-motion";
import { ElementRef, useRef, ReactNode } from "react";

// Brutalist highlight component for key phrases - using Syne font (brutalist-inspired)
const BrutalistHighlight = ({ children }: { children?: ReactNode }) => (
  <span 
    className="text-cyan-400 font-extrabold"
    style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800 }}
  >
    {children}
  </span>
);

// Reusable animated section component
interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
}

const AnimatedSection = ({ children, className = "" }: AnimatedSectionProps) => {
  const ref = useRef<ElementRef<"section">>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity, y }}
      className={`relative z-10 w-full py-24 bg-black/30 backdrop-blur-xl border-y border-cyan-400/20 ${className}`}
    >
      <div className="container mx-auto px-4">
        {children}
      </div>
    </motion.section>
  );
};

export default function Home() {
  const { t } = useTranslation();
  const heroRef = useRef<ElementRef<"div">>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroContentOpacity = useTransform(
    heroScrollProgress,
    [0, 0.5, 0.8],
    [1, 1, 0]
  );

  return (
    <div className="min-h-screen bg-[#0a0a2e] text-white font-sans">
      <Navigation />

      {/* Fixed background for the entire page */}
      <div className="fixed inset-0 w-full h-full z-0">
        <AnimatedHeroBackground />
      </div>

      {/* Hero Section */}
      <div
        ref={heroRef}
        className="h-screen w-full relative flex flex-col justify-center items-center text-center p-4"
      >
        <motion.div
          className="relative z-10 space-y-6"
          style={{ opacity: heroContentOpacity }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase font-mono">
            {t("hero_title")}
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-cyan-300 tracking-wide">
            {t("hero_subtitle")}
          </h2>
          <a
            href="/contact"
            className="inline-block bg-cyan-400 text-black px-12 py-4 text-lg font-bold uppercase hover:bg-white hover:text-black transition-colors tracking-widest transform hover:scale-105"
          >
            {t("hero_cta")}
          </a>
        </motion.div>
      </div>

      {/* Main Content - Starts after the hero section */}
      <main className="relative z-10 flex flex-col gap-48">

        <AnimatedSection>
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold leading-relaxed text-center max-w-4xl mx-auto font-mono tracking-tight">
            <Trans
              i18nKey="core_philosophy_text"
              components={{
                highlight1: <BrutalistHighlight />,
                highlight2: <BrutalistHighlight />,
                highlight3: <BrutalistHighlight />,
              }}
            />
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                className="border border-cyan-900/50 p-6 space-y-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-7xl font-thin text-cyan-400">{item}</div>
                <h3 className="text-xl font-bold uppercase tracking-widest text-cyan-300 h-16 flex items-center justify-center">
                  {t(`process_step${item}_title`)}
                </h3>
                <p className="text-base text-neutral-400">
                  {t(`process_step${item}_desc`)}
                </p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-cyan-400/30 bg-black/30">
              <h3 className="text-3xl font-bold mb-4 text-cyan-300">{t("advantage_artistic_title")}</h3>
              <p className="text-lg text-neutral-300">{t("advantage_artistic_desc")}</p>
            </div>
            <div className="p-8 border border-cyan-400/30 bg-black/30">
              <h3 className="text-3xl font-bold mb-4 text-cyan-300">{t("advantage_technical_title")}</h3>
              <p className="text-lg text-neutral-300">{t("advantage_technical_desc")}</p>
            </div>
            <div className="p-8 border border-cyan-400/30 bg-black/30">
              <h3 className="text-3xl font-bold mb-4 text-cyan-300">{t("advantage_admin_title")}</h3>
              <p className="text-lg text-neutral-300">{t("advantage_admin_desc")}</p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className="text-4xl font-bold text-center mb-12 uppercase tracking-widest">
            {t("comparison_table_title")}
          </h2>
          <div className="grid grid-cols-2 gap-0 border-2 border-cyan-700/50 font-mono text-lg max-w-5xl mx-auto">
            <div className="p-4 bg-black/30 text-center border-b-2 border-cyan-700/50">
              <h3 className="font-bold text-neutral-400">{t("comparison_traditional_title")}</h3>
            </div>
            <div className="p-4 bg-black/30 text-center border-b-2 border-l-2 border-cyan-700/50">
              <h3 className="font-bold text-cyan-300">{t("comparison_lilamaya_title")}</h3>
            </div>
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="contents"
              >
                <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400">{t(`comparison_row${i}_traditional`)}</div>
                <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300">{t(`comparison_row${i}_lilamaya`)}</div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        <Footer />
      </main>
    </div>
  );
}
