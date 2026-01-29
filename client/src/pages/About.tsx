import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";
import { Globe, Users, Handshake, ShieldCheck, Zap } from 'lucide-react';

const PrincipleCard = ({ icon, title, children, index }) => {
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
              About LilaMaya
            </h1>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-mono">
              Reclaiming the Cultural Commons
            </h2>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="py-16 max-w-3xl mx-auto text-left text-xl md:text-2xl font-light leading-relaxed space-y-10"
          >
            <p>LilaMaya was born from a singular observation: the internet was built to bring us closer, yet modern platforms have pushed us apart. While technology should serve as a bridge for human connection, it has become a wall of algorithms that fragments our culture and devalues our art.</p>
            <p>We come from the world of live performance and community arts. We have seen what is missing: a way for local culture to travel across borders and time zones without losing its humanity. Our objective is to restore technology to its original purpose. We provide the infrastructure to share stories, spark real-world encounters, and ensure that digital tools amplify the "aura" of the physical stage rather than replacing it.</p>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="py-24"
          >
            <h2 className="text-4xl font-bold text-center mb-16 uppercase tracking-widest">Our Mission: Architecting Sovereignty</h2>
            <div className="max-w-3xl mx-auto text-left text-xl font-light leading-relaxed space-y-8">
              <p>LilaMaya helps venues and cultural organizations reclaim the tools they already use best. We design live-stream systems and creative formats that make performances and community events visible across the world while inviting audiences back into physical spaces.</p>
              <p className="italic text-cyan-300">Every stream is an invitation: an open door to discover a city's artists and cultural life.</p>
              <p>By helping organizations generate sustainable revenue from their broadcasts, we ensure that culture can thrive economically as well as artistically. We do not just make the internet bigger; we make it more human.</p>
            </div>
          </motion.section>

          <section className="py-24">
            <h2 className="text-4xl font-bold text-center mb-16 uppercase tracking-widest">The LilaMaya Principles</h2>
            <div className="max-w-3xl mx-auto flex flex-col gap-12">
              <PrincipleCard icon={<Zap size={28} className="text-cyan-400" />} title="Culture First" index={0}>
                Technology is a medium, not a master. It should amplify human creativity and serve the specific needs of the artist.
              </PrincipleCard>
              <PrincipleCard icon={<Users size={28} className="text-cyan-400" />} title="Interactive Agency" index={1}>
                Distance should not mean passivity. We build for participation: ensuring audiences can shape the cultural moment in real time, no matter where they are.
              </PrincipleCard>
              <PrincipleCard icon={<Globe size={28} className="text-cyan-400" />} title="Local Roots, Global Reach" index={2}>
                Every broadcast must celebrate its origin. We provide the global rails to share local heritage with the world without compromising its authentic identity.
              </PrincipleCard>
              <PrincipleCard icon={<Handshake size={28} className="text-cyan-400" />} title="Economic Justice" index={3}>
                Artists and venues deserve to own the value they create. We provide the systems to ensure that revenue flows directly back to the stage, supporting the people who make culture happen.
              </PrincipleCard>
              <PrincipleCard icon={<ShieldCheck size={28} className="text-cyan-400" />} title="Purposeful Digital" index={4}>
                Every digital interaction should create a desire for physical connection. Our systems are designed to foster community, encouraging people to meet, share, and experience art together: online and off.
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
            <h2 className="text-4xl font-bold mb-12 uppercase tracking-widest">Our Vision: A Living Digital Landscape</h2>
            <div className="text-xl font-light leading-relaxed space-y-8">
              <p>We imagine a future where the digital landscape feels alive again. We see a world where a concert in Lisbon inspires a viewer in Tokyo, where a museum in Marseille hosts a conversation with artists in São Paulo, and where audiences feel part of something larger than a screen.</p>
              <p>LilaMaya is a growing collective of producers, technologists, and artists reimagining what digital culture can be. We are looking for those who believe that connection still matters and that technology should serve the spirit of the arts.</p>
            </div>
          </motion.section>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1.5 }}
            className="py-32 text-center"
          >
            <h3 className="text-3xl font-bold text-cyan-300 tracking-widest">There is always room on our stage.</h3>
          </motion.div>

        </div>
        <Footer />
      </main>
    </div>
  );
}
