import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect } from "react";

export default function Home() {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      document.documentElement.style.setProperty('--scroll-y', scrollY.toString());
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Language toggle button - top right */}
      <div className="absolute top-6 right-6 z-20">
        <Button 
          onClick={toggleLanguage}
          variant="outline"
          className="bg-background/80 backdrop-blur-sm border-primary/30 hover:bg-primary/10 hover:border-primary text-foreground font-semibold"
        >
          {t('switch_language')}
        </Button>
      </div>

      {/* Hero graphic - fixed position so it stays while scrolling */}
      <div className="fixed top-0 right-0 w-[700px] h-[700px] opacity-80 pointer-events-none z-0">
        <img 
          src="/hero-graphic.svg" 
          alt="LilaMaya broadcast network" 
          className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(100,150,255,0.5)]"
        />
      </div>

      {/* Main content */}
      <main className="container relative z-10">
        <div className="min-h-screen flex flex-col justify-center max-w-4xl py-20 transition-opacity duration-500" style={{opacity: 'var(--hero-opacity, 1)'}}>
          <style>{`
            @media (min-width: 768px) {
              .min-h-screen {
                --hero-opacity: calc(1 - min(1, max(0, var(--scroll-y, 0) / 400)));
              }
            }
          `}</style>
          {/* Hero section */}
          <div className="space-y-8">
            {/* Main title */}
            <h1 className="text-8xl md:text-9xl font-bold tracking-tight text-foreground">
              {t('hero_title')}
            </h1>

            {/* Subtitle */}
            <h2 className="text-3xl md:text-4xl font-light text-primary tracking-wide">
              {t('hero_subtitle')}
            </h2>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed max-w-3xl">
              {t('hero_tagline')}
            </p>

            {/* Description */}
            <p className="text-lg md:text-xl text-secondary-foreground font-medium max-w-2xl pt-4">
              {t('hero_description')}
            </p>
          </div>

        </div>
      </main>

      {/* What we do section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container max-w-6xl">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 text-foreground">
            {t('what_we_do')}
          </h2>

          <div className="space-y-16">
            {/* Service 1 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service1_title')}
              </h3>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service1_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service1_description')}
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service2_title')}
              </h3>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service2_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service2_description')}
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service3_title')}
              </h3>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service3_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service3_description')}
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service4_title')}
              </h3>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service4_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service4_description')}
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all duration-300">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                {t('service5_title')}
              </h3>
              <p className="text-lg text-secondary-foreground font-semibold mb-4">
                {t('service5_subtitle')}
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('service5_description')}
              </p>
            </div>
          </div>

          {/* Bottom spacer */}
          <div className="h-20"></div>
        </div>
      </section>

      {/* Light blue gradient overlay for depth and visibility */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-700/60 via-blue-600/40 to-blue-500/30 -z-10"></div>
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/30 via-transparent to-transparent -z-10"></div>
    </div>
  );
}

