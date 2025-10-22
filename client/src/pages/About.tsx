import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('about_hero_title')}
          </h1>
          <p className="text-2xl md:text-3xl text-yellow-400 mb-8 font-semibold">
            {t('about_hero_subtitle')}
          </p>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
            {t('about_hero_p1')}
          </p>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            {t('about_hero_p2')}
          </p>
              <Footer />
    </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent to-blue-950/20">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('about_what_title')}
          </h2>
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>{t('about_what_p1')}</p>
            <p>{t('about_what_p2')}</p>
            <p>{t('about_what_p3')}</p>
                <Footer />
    </div>
              <Footer />
    </div>
      </section>

      {/* Why We Exist Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('about_why_title')}
          </h2>
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>{t('about_why_p1')}</p>
            <p>{t('about_why_p2')}</p>
                <Footer />
    </div>
              <Footer />
    </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent to-blue-950/20">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('about_philosophy_title')}
          </h2>
          <div className="grid gap-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-6 hover:border-yellow-400/50 transition-all">
                <p className="text-xl font-semibold text-yellow-400 mb-2">
                  {t(`about_philosophy_${num}_title`)}
                </p>
                <p className="text-gray-300">
                  {t(`about_philosophy_${num}_desc`)}
                </p>
                    <Footer />
    </div>
            ))}
                <Footer />
    </div>
              <Footer />
    </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('about_vision_title')}
          </h2>
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            <p className="text-xl italic">{t('about_vision_p1')}</p>
            <p>{t('about_vision_p2')}</p>
            <p>{t('about_vision_p3')}</p>
            <p className="text-xl font-semibold text-yellow-400">{t('about_vision_p4')}</p>
            <p>{t('about_vision_p5')}</p>
                <Footer />
    </div>
              <Footer />
    </div>
      </section>

      {/* Careers Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-blue-950/20 to-transparent">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
            {t('about_careers_title')}
          </h2>
          <div className="space-y-6 text-lg text-gray-300 leading-relaxed mb-10">
            <p>{t('about_careers_p1')}</p>
            <p>{t('about_careers_p2')}</p>
            <p>{t('about_careers_p3')}</p>
                <Footer />
    </div>
          <Link href="/contact">
            <a className="inline-block bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105">
              {t('about_careers_button')}
            </a>
          </Link>
              <Footer />
    </div>
      </section>
          <Footer />
    </div>
  );
}
