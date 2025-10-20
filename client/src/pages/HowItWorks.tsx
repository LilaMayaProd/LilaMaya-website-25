import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";

export default function HowItWorks() {
  const { t } = useLanguage();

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
            {t('how_it_works_title')}
          </h1>
          
          <p className="text-xl text-center text-foreground/80 mb-20 leading-relaxed">
            {t('how_it_works_intro')}
          </p>

          {/* Steps */}
          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
              </div>
              <div className="flex-1 bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-6 hover:border-primary/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-primary mb-3">{t('step1_title')}</h3>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  {t('step1_description')}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
              </div>
              <div className="flex-1 bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-6 hover:border-primary/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-primary mb-3">{t('step2_title')}</h3>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  {t('step2_description')}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
              </div>
              <div className="flex-1 bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-6 hover:border-primary/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-primary mb-3">{t('step3_title')}</h3>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  {t('step3_description')}
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">4</span>
                </div>
              </div>
              <div className="flex-1 bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-6 hover:border-primary/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-primary mb-3">{t('step4_title')}</h3>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  {t('step4_description')}
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">5</span>
                </div>
              </div>
              <div className="flex-1 bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-6 hover:border-primary/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-primary mb-3">{t('step5_title')}</h3>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                  {t('step5_description')}
                </p>
              </div>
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

