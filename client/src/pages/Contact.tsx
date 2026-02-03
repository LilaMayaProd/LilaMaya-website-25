import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import CalEmbed from "@/components/CalEmbed";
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
              {t('contact_title')}
            </h1>
            <p className="text-xl md:text-2xl font-light text-cyan-300 max-w-3xl mx-auto">
              {t('contact_subtitle')}
            </p>
          </motion.section>

          {/* Cal.com Booking Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-bold text-cyan-300 mb-6 text-center">
              {t('contact_schedule_title')}
            </h2>
            <p className="text-lg text-neutral-300 mb-8 text-center">
              {t('contact_schedule_description')}
            </p>
            <div className="bg-[#0a0a2e]/80 border border-cyan-400/20 rounded-xl p-4 md:p-8 backdrop-blur-lg min-h-[600px]">
              <CalEmbed />
            </div>
          </motion.div>

          {/* Divider */}
          <div className="max-w-3xl mx-auto my-16 flex items-center gap-4">
            <div className="flex-1 h-px bg-cyan-400/30"></div>
            <span className="text-cyan-300 text-lg font-medium">{t('contact_or_message')}</span>
            <div className="flex-1 h-px bg-cyan-400/30"></div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0 }}
            className="max-w-3xl mx-auto bg-[#0a0a2e]/80 border border-cyan-400/20 rounded-xl p-8 md:p-12 backdrop-blur-lg"
          >
            {submitted ? (
              <div className="text-center py-12">
                <h2 className="text-3xl font-bold text-cyan-300 mb-4">{t('contact_thank_you')}</h2>
                <p className="text-lg text-neutral-300">{t('contact_message_sent')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-lg font-medium text-cyan-300 mb-2">{t('contact_your_name')}</label>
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
                  <label htmlFor="email" className="block text-lg font-medium text-cyan-300 mb-2">{t('contact_your_email')}</label>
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
                  <label htmlFor="organization" className="block text-lg font-medium text-cyan-300 mb-2">{t('contact_organization')}</label>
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
                  <label htmlFor="message" className="block text-lg font-medium text-cyan-300 mb-2">{t('contact_your_message')}</label>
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
                  <p className="text-neutral-400 mb-6">{t('contact_email_note')} <a href="mailto:info@lilamaya.org" className="text-cyan-300 hover:text-white underline">info@lilamaya.org</a>.</p>
                </div>
                <div className="text-center pt-4">
                  <button
                    type="submit"
                    className="inline-block bg-cyan-400 text-black px-12 py-4 text-lg font-bold uppercase hover:bg-white hover:text-black transition-colors tracking-widest transform hover:scale-105 rounded-lg"
                  >
                    {t('contact_send_button')}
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
