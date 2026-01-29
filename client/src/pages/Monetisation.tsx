import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";

// Reusable animated card component for this page's specific layout
const ValueCard = ({ title, children, index }) => {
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
            Sustainability: Economic Autonomy
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-cyan-300 tracking-wide">
            Reclaim Your Audience. Reclaim Your Revenue.
          </h2>
        </motion.div>
      </div>

      {/* Main Content with Cascading Cards */}
      <main className="relative z-10 w-full overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col items-center gap-16 md:gap-24">
          
          <ValueCard title="The Sovereign Yield" index={0}>
            <p>We integrate ad-supported streaming directly into your broadcasts, allowing your work to generate revenue through high-quality placements before, during, or after the performance. We repurpose content to be distributed over multiple platforms as everything from teasers and micro-content, to long-form shows and full performances.</p>
            <p>Every view generates a fee. Over a season of programming, this transforms into a resilient stream of passive income: steady revenue that flows long after the final curtain call. LilaMaya connects your stage to trusted, premium advertising networks to ensure that every placement is appropriate for a cultural audience and aligned with your institutional prestige.</p>
          </ValueCard>

          <ValueCard title="Mastering the Digital Revenue Chain" index={1}>
            <p>The world of online distribution is built on a confusing web of Demand-Side Platforms (DSPs), Supply-Side Platforms (SSPs), and complex pricing models. We act as your shield against this complexity. LilaMaya manages these high-level relationships and technical integrations on your behalf. We ensure your content is placed in the right environments for maximum visibility and maximum return.</p>
            <p>You do not need to worry about the machinery. You simply own the output.</p>
          </ValueCard>

          <ValueCard title="Intelligence Without Jargon" index={2}>
            <p>True sovereignty requires clarity. We replace confusing tech dashboards with human-readable performance reports. You will see the truth of your reach through simple, meaningful metrics: how many people watched, how your content performed across different platforms, and exactly how much income was generated.</p>
            <p>Each cycle ends with a clear summary of your growth. No hidden fees. No industry double-talk. Just the clear numbers you need to fund your next season.</p>
          </ValueCard>

          <ValueCard title="The LilaMaya Distribution Syndicate" index={3}>
            <p><b>Rights-Ready Architecture:</b> We eliminate the legal friction that keeps mid-sized venues off the big screen. Our infrastructure ensures your content meets the rigorous technical and legal benchmarks required by global OTT aggregators and national broadcasters.</p>
            <p><b>Collective Bargaining Power:</b> As part of the LilaMaya Syndicate, you gain the institutional weight of a national broadcaster. We place your branded content in the living rooms of global audiences on major Smart TV platforms.</p>
            <p><b>Shared Prosperity:</b> Our tools allow for flexible revenue sharing between the venue and visiting artists. This makes it easy to monetize live events and digital archives without administrative bloat or middleman interference.</p>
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
                <h2 className="text-4xl font-bold mb-12 uppercase tracking-widest">The Evolution of the Model</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-cyan-700/50 font-mono text-lg max-w-4xl mx-auto">
                    <div className="p-4 bg-black/50 text-center border-b-2 border-cyan-700/50">
                        <h3 className="font-bold text-neutral-400">The Traditional Model</h3>
                    </div>
                    <div className="p-4 bg-cyan-900/30 text-center border-b-2 border-l-2 border-cyan-700/50">
                        <h3 className="font-bold text-cyan-300">The LilaMaya Way</h3>
                    </div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">Transient Events: Revenue dies when the house lights go up.</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">Persistent Assets: Every performance is a high-yield archive.</div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">Algorithm-Dependent: You beg for likes and shares.</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">Sovereign: You own the channel, the data, and the gate.</div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">Passive Landlord: You provide a roof and a stage.</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">Cultural Accelerator: You provide a stage and a global network.</div>
                    <div className="p-4 border-t-2 border-cyan-700/50 text-neutral-400 text-left">The Middleman Tax: Profits lost to third-party distributors.</div>
                    <div className="p-4 border-t-2 border-l-2 border-cyan-700/50 text-cyan-300 text-left">Direct Yield: Automated revenue with total transparency.</div>
                </div>
            </div>
        </motion.div>

        <Footer />
      </main>
    </div>
  );
}
