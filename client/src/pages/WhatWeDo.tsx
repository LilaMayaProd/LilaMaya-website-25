import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedHeroBackground from '@/components/AnimatedHeroBackground';
import Navigation from "@/components/Navigation";

export default function WhatWeDo() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedHeroBackground />
      <div className="relative z-10">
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
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-20 text-foreground">
            {t('what_we_do')}
          </h1>

          <div className="space-y-16">
            {/* Service 1 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service1_title')}
              </h2>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service1_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service1_description')}
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service2_title')}
              </h2>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service2_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service2_description')}
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service3_title')}
              </h2>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service3_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service3_description')}
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service4_title')}
              </h2>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service4_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service4_description')}
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service5_title')}
              </h2>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service5_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service5_description')}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Light blue gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-700/60 via-blue-600/40 to-blue-500/30 -z-10"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/30 via-transparent to-transparent -z-10"></div>
      </div>
    </div>
  );
}

