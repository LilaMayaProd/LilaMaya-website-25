import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Simple math CAPTCHA
  const num1 = 7;
  const num2 = 3;
  const correctAnswer = num1 + num2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (parseInt(captchaAnswer) !== correctAnswer) {
      alert(t('contact_captcha_error'));
      return;
    }

    // In a real application, this would send to a backend API
    // For now, we'll just show a success message
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', organization: '', message: '' });
      setCaptchaAnswer('');
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('contact_hero_title')}
          </h1>
          <p className="text-2xl md:text-3xl text-yellow-400 mb-8 font-semibold">
            {t('contact_hero_subtitle')}
          </p>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            {t('contact_hero_description')}
          </p>
              <Footer />
    </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 pb-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
              {t('contact_form_title')}
            </h2>
            
            {submitted ? (
              <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-6 text-center">
                <p className="text-xl text-green-400 font-semibold">{t('contact_success')}</p>
                    <Footer />
    </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    {t('contact_name_label')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-blue-950/50 border border-blue-800/50 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                      <Footer />
    </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    {t('contact_email_label')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-blue-950/50 border border-blue-800/50 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                      <Footer />
    </div>

                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-gray-300 mb-2">
                    {t('contact_organization_label')}
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-blue-950/50 border border-blue-800/50 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                      <Footer />
    </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    {t('contact_message_label')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-blue-950/50 border border-blue-800/50 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                  />
                      <Footer />
    </div>

                {/* CAPTCHA */}
                <div className="bg-blue-950/30 border border-blue-800/50 rounded-lg p-4">
                  <label htmlFor="captcha" className="block text-sm font-medium text-gray-300 mb-2">
                    {t('contact_captcha_label')}: {num1} + {num2} = ?
                  </label>
                  <input
                    type="number"
                    id="captcha"
                    value={captchaAnswer}
                    onChange={(e) => setCaptchaAnswer(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-blue-950/50 border border-blue-800/50 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                      <Footer />
    </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105"
                >
                  {t('contact_submit_button')}
                </button>
              </form>
            )}
                <Footer />
    </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
                {t('contact_info_title')}
              </h2>
              <p className="text-gray-400 mb-6 italic">{t('contact_info_subtitle')}</p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400/20 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                        <Footer />
    </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{t('contact_email_label')}</p>
                    <a href="mailto:info@lilamaya.org" className="text-xl text-yellow-400 hover:text-yellow-300 transition-colors">
                      info@lilamaya.org
                    </a>
                        <Footer />
    </div>
                      <Footer />
    </div>
                    <Footer />
    </div>
                  <Footer />
    </div>

            {/* Additional Info */}
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">
                {t('contact_response_title')}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {t('contact_response_description')}
              </p>
                  <Footer />
    </div>
                <Footer />
    </div>
              <Footer />
    </div>
            <Footer />
    </div>
          <Footer />
    </div>
  );
}
