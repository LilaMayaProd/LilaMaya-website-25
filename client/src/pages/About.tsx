import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";

export default function About() {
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
            {t('about_title')}
          </h1>

          <div className="space-y-8">
            {/* Mission */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-primary mb-4">{t('about_mission_title')}</h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('about_mission_description')}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-primary mb-4">{t('about_vision_title')}</h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {t('about_vision_description')}
              </p>
            </div>

            {/* Story */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-primary mb-4">{t('about_story_title')}</h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed mb-4">
                {t('about_story_description')}
              </p>
            </div>

            {/* Values */}
            <div className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-primary mb-6">{t('about_values_title')}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold text-secondary-foreground mb-2">{t('value1_title')}</h3>
                  <p className="text-foreground/80">{t('value1_description')}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary-foreground mb-2">{t('value2_title')}</h3>
                  <p className="text-foreground/80">{t('value2_description')}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary-foreground mb-2">{t('value3_title')}</h3>
                  <p className="text-foreground/80">{t('value3_description')}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary-foreground mb-2">{t('value4_title')}</h3>
                  <p className="text-foreground/80">{t('value4_description')}</p>
                </div>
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

