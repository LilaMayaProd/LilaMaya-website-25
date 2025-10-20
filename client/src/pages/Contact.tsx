import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navigation />

      {/* Hero graphic - fixed position */}
      <div className="fixed top-0 right-0 w-[700px] h-[700px] opacity-60 pointer-events-none z-0">
        <img 
          src="/hero-graphic.svg" 
          alt="LilaMaya broadcast network" 
          className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(100,150,255,0.5)]"
        />
      </div>

      {/* Main content */}
      <main className="container relative z-10 pt-24 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 text-foreground">
            {t('contact_title')}
          </h1>

          <p className="text-xl text-center text-foreground/80 mb-12 leading-relaxed">
            {t('contact_intro')}
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Info */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">{t('contact_info_title')}</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-secondary-foreground mb-1">{t('contact_email_label')}</h3>
                  <p className="text-foreground/90">contact@lilamaya.com</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-secondary-foreground mb-1">{t('contact_phone_label')}</h3>
                  <p className="text-foreground/90">+33 (0)1 XX XX XX XX</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-secondary-foreground mb-1">{t('contact_address_label')}</h3>
                  <p className="text-foreground/90">
                    Paris, France
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">{t('contact_form_title')}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground/90 mb-1">
                    {t('contact_name_label')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-md bg-background/50 border border-primary/20 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground/90 mb-1">
                    {t('contact_email_label')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-md bg-background/50 border border-primary/20 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-foreground/90 mb-1">
                    {t('contact_organization_label')}
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md bg-background/50 border border-primary/20 text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground/90 mb-1">
                    {t('contact_message_label')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-md bg-background/50 border border-primary/20 text-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
                >
                  {t('contact_submit_button')}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Light blue gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-700/60 via-blue-600/40 to-blue-500/30 -z-10"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/30 via-transparent to-transparent -z-10"></div>
    </div>
  );
}

