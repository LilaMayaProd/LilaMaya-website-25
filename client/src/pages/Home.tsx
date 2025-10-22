import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import Navigation from '@/components/Navigation';
import { useEffect } from 'react';

export default function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const heroOpacity = Math.max(0, 1 - scrolled / 500);
      document.documentElement.style.setProperty('--hero-opacity', heroOpacity.toString());
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero graphic - fixed position */}
      <div className="fixed top-0 right-0 w-[700px] h-[700px] opacity-80 pointer-events-none z-0">
        <img 
          src="/hero-graphic.svg" 
          alt="LilaMaya broadcast network" 
          className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(100,150,255,0.5)]"
        />
            <Footer />
    </div>

      {/* Hero section */}
      <main className="relative z-10">
        <div className="min-h-screen flex flex-col justify-center container max-w-4xl py-20 transition-opacity duration-500" style={{opacity: 'var(--hero-opacity, 1)'}}>
          <div className="space-y-8">
            {/* Main title */}
            <h1 className="text-8xl md:text-9xl font-bold tracking-tight bg-gradient-to-r from-[#4169e1] via-[#6a5acd] to-[#8b00ff] bg-clip-text text-transparent">
              {t('hero_title')}
            </h1>

            {/* Subtitle */}
            <h2 className="text-3xl md:text-4xl font-light text-primary tracking-wide">
              {t('hero_subtitle')}
            </h2>

            {/* Description lines */}
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed max-w-3xl">
              {t('hero_description')}
            </p>

            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-3xl">
              {t('hero_tagline')}
            </p>
                <Footer />
    </div>
              <Footer />
    </div>

        {/* Transformation section */}
        <section className="py-32 px-4 bg-gradient-to-b from-background to-background/50">
          <div className="container max-w-6xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              {t('transformation_headline')}
            </h2>
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-4xl">
              {t('transformation_description')}
            </p>
                <Footer />
    </div>
        </section>

        {/* Capabilities grid */}
        <section className="py-32 px-4">
          <div className="container max-w-7xl">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 text-foreground">
              {t('capabilities_headline')}
            </h2>

            <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
              {/* Capability 1 */}
              <div className="space-y-6">
                <div className="w-20 h-20 border-4 border-primary rounded-lg flex items-center justify-center">
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                      <Footer />
    </div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4169e1] via-[#6a5acd] to-[#8b00ff] bg-clip-text text-transparent">
                  {t('capability1_title')}
                </h3>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  {t('capability1_description')}
                </p>
                    <Footer />
    </div>

              {/* Capability 2 */}
              <div className="space-y-6">
                <div className="w-20 h-20 border-4 border-[#f4af1b] rounded-lg flex items-center justify-center">
                  <svg className="w-12 h-12 text-[#f4af1b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                      <Footer />
    </div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4169e1] via-[#6a5acd] to-[#8b00ff] bg-clip-text text-transparent">
                  {t('capability2_title')}
                </h3>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  {t('capability2_description')}
                </p>
                    <Footer />
    </div>

              {/* Capability 3 */}
              <div className="space-y-6">
                <div className="w-20 h-20 border-4 border-[#a855f7] rounded-lg flex items-center justify-center">
                  <svg className="w-12 h-12 text-[#a855f7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                      <Footer />
    </div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4169e1] via-[#6a5acd] to-[#8b00ff] bg-clip-text text-transparent">
                  {t('capability3_title')}
                </h3>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  {t('capability3_description')}
                </p>
                    <Footer />
    </div>

              {/* Capability 4 */}
              <div className="space-y-6">
                <div className="w-20 h-20 border-4 border-[#34d399] rounded-lg flex items-center justify-center">
                  <svg className="w-12 h-12 text-[#34d399]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                      <Footer />
    </div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4169e1] via-[#6a5acd] to-[#8b00ff] bg-clip-text text-transparent">
                  {t('capability4_title')}
                </h3>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  {t('capability4_description')}
                </p>
                    <Footer />
    </div>

              {/* Capability 5 */}
              <div className="space-y-6 md:col-span-2 md:w-1/2 md:mx-auto">
                <div className="w-20 h-20 border-4 border-[#60a5fa] rounded-lg flex items-center justify-center">
                  <svg className="w-12 h-12 text-[#60a5fa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                      <Footer />
    </div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4169e1] via-[#6a5acd] to-[#8b00ff] bg-clip-text text-transparent">
                  {t('capability5_title')}
                </h3>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                  {t('capability5_description')}
                </p>
                    <Footer />
    </div>
                  <Footer />
    </div>
                <Footer />
    </div>
        </section>

        {/* CTA section */}
        <section className="py-32 px-4 bg-gradient-to-b from-background/50 to-background">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
              {t('cta_headline')}
            </h2>
            <p className="text-xl md:text-2xl text-foreground/80 mb-12 leading-relaxed">
              {t('cta_description')}
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-primary text-primary-foreground px-12 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity"
            >
              {t('cta_button')}
            </a>
                <Footer />
    </div>
        </section>
      </main>
          <Footer />
    </div>
  );
}

