import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion, useScroll, useTransform } from "framer-motion";
import { ElementRef, useRef } from "react";

// Reusable animated section component
const AnimatedSection = ({ children, className = "" }) => {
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

export default function Infrastructure() {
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
        <div className="relative z-10 space-y-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-mono">
            Built for the Stage, Ready for the World
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-cyan-300 tracking-wide">
            A robust, broadcast-grade infrastructure that respects the integrity of your art.
          </h2>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col gap-32">

        <AnimatedSection>
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold uppercase tracking-widest text-cyan-300 mb-4">The Hybrid Architecture</h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              The LilaMaya setup is not a "webcam" solution; it is a capital asset designed to increase the valuation and reach of your institution. We provide the technical durability to ensure that your work is felt with the same "aura" on a screen as it is in the front row.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            {/* Feature 1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">Plug-and-Play Resilience</h3>
              <p className="text-lg text-neutral-300">We reduce the friction between budget and action. Our turnkey systems allow you to go faster, moving from concept to global broadcast with minimal operational delay.</p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">Bimodal Output</h3>
              <p className="text-lg text-neutral-300">Our systems are engineered to handle the Participatory needs of web-native audiences and the Cinematic Immersion of 4K Connected TV (CTV).</p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">Broadcast-Grade Delivery</h3>
              <p className="text-lg text-neutral-300">We utilize resilient transport protocols to ensure your content is broadcast-quality, maintaining visual integrity even over standard public internet connections.</p>
            </motion.div>

            {/* Feature 4 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold uppercase tracking-widest text-cyan-300 mb-4">Automated Continuity</h3>
              <p className="text-lg text-neutral-300">Pre-configured GPU-accelerated servers handle the heavy lifting of delivery, allowing your existing teams to manage the platform with ease.</p>
            </motion.div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to dive deeper?</h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">Download our technical white paper for a detailed look at our infrastructure and capabilities.</p>
            <a href="/contact?subject=White Paper Request" className="inline-block bg-cyan-400 text-black px-12 py-4 text-lg font-bold uppercase hover:bg-white hover:text-black transition-colors tracking-widest transform hover:scale-105">
              Request White Paper
            </a>
          </div>
        </AnimatedSection>

        <Footer />
      </main>
    </div>
  );
}
