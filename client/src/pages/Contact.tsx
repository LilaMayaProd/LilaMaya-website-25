import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend.
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", organization: "", message: "" });
      setSubmitted(false);
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              Let's Connect
            </h1>
            <p className="text-xl md:text-2xl font-light text-cyan-300 max-w-3xl mx-auto">
              Whether you have a question, a project idea, or just want to learn more, we're here to talk.
            </p>
          </motion.section>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="max-w-3xl mx-auto bg-[#0a0a2e]/80 border border-cyan-400/20 rounded-xl p-8 md:p-12 backdrop-blur-lg"
          >
            {submitted ? (
              <div className="text-center py-12">
                <h2 className="text-3xl font-bold text-cyan-300 mb-4">Thank You!</h2>
                <p className="text-lg text-neutral-300">Your message has been sent. We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-lg font-medium text-cyan-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-cyan-950/50 border-2 border-cyan-400/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-lg font-medium text-cyan-300 mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-cyan-950/50 border-2 border-cyan-400/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="organization" className="block text-lg font-medium text-cyan-300 mb-2">Organization (Optional)</label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-5 py-3 bg-cyan-950/50 border-2 border-cyan-400/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-lg font-medium text-cyan-300 mb-2">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-5 py-3 bg-cyan-950/50 border-2 border-cyan-400/30 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300 resize-none"
                  />
                </div>
                <div className="text-center pt-8">
                  <p className="text-neutral-400 mb-6">Or, reach out to us directly at <a href="mailto:info@lilamaya.org" className="text-cyan-300 hover:text-white underline">info@lilamaya.org</a>.</p>
                </div>
                <div className="text-center pt-4">
                  <button
                    type="submit"
                    className="inline-block bg-cyan-400 text-black px-12 py-4 text-lg font-bold uppercase hover:bg-white hover:text-black transition-colors tracking-widest transform hover:scale-105 rounded-lg"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </motion.div>

        </div>
        <div className="mt-48">
          <Footer />
        </div>
      </main>
    </div>
  );
}
