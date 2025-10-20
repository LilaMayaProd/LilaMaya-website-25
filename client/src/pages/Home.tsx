import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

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

      {/* Hero graphic - positioned in corner */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-30 pointer-events-none">
        <img 
          src="/hero-graphic.svg" 
          alt="LilaMaya broadcast network" 
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main content */}
      <main className="container relative z-10">
        <div className="min-h-screen flex flex-col justify-center max-w-4xl py-20">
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

          {/* Spacer for scroll effect */}
          <div className="h-screen"></div>
        </div>
      </main>

      {/* Subtle gradient overlay for depth */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-secondary/10 -z-10"></div>
    </div>
  );
}

