import Navigation from '@/components/Navigation';
import AnimatedHeroBackground from '@/components/AnimatedHeroBackground';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { MessageCircle, MapPin, Settings, GraduationCap, Radio, Headphones, Lightbulb, TrendingUp, Users, Target } from 'lucide-react';

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    { icon: MessageCircle, number: 1, titleKey: 'how_step1_title', descKey: 'how_step1_desc' },
    { icon: MapPin, number: 2, titleKey: 'how_step2_title', descKey: 'how_step2_desc' },
    { icon: Settings, number: 3, titleKey: 'how_step3_title', descKey: 'how_step3_desc' },
    { icon: GraduationCap, number: 4, titleKey: 'how_step4_title', descKey: 'how_step4_desc' },
    { icon: Radio, number: 5, titleKey: 'how_step5_title', descKey: 'how_step5_desc' },
    { icon: Headphones, number: 6, titleKey: 'how_step6_title', descKey: 'how_step6_desc' },
    { icon: Lightbulb, number: 7, titleKey: 'how_step7_title', descKey: 'how_step7_desc' },
    { icon: TrendingUp, number: 8, titleKey: 'how_step8_title', descKey: 'how_step8_desc' },
    { icon: Users, number: 9, titleKey: 'how_step9_title', descKey: 'how_step9_desc' },
    { icon: Target, number: 10, titleKey: 'how_step10_title', descKey: 'how_step10_desc' },
  ];

  return (
    <div className="min-h-screen bg-[#00154f] relative">
      <AnimatedHeroBackground />
      <div className="relative z-10">
        <Navigation />
      
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a]/30 to-transparent"></div>
          <div className="container mx-auto relative z-10">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 via-slate-400 to-purple-600 bg-clip-text text-transparent" style={{ wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
              {t('how_hero_title')}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mb-8">
              {t('how_hero_subtitle')}
            </p>
            <p className="text-lg text-white/80 max-w-4xl leading-relaxed">
              {t('how_hero_description')}
            </p>
          </div>
        </section>

        {/* Steps Overview */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-8">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                          <Icon className="text-white" size={24} />
                        </div>
                        <div className="mt-2 text-center">
                          <span className="text-2xl font-bold text-[#f4af1b]">{step.number}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-3">
                          {t(step.titleKey)}
                        </h3>
                        <p className="text-white/70 leading-relaxed">
                          {t(step.descKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Detailed Process Sections */}
        <section className="py-20 px-4 bg-gradient-to-b from-transparent to-[#1e3a8a]/20">
          <div className="container mx-auto max-w-4xl space-y-16">
            {/* Step 1 Details */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {t('how_detail1_title')}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail1_p1')}
              </p>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail1_p2')}
              </p>
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 mt-6">
                <h4 className="text-lg font-bold text-[#f4af1b] mb-3">{t('how_expect')}</h4>
                <ul className="space-y-2 text-white/70">
                  <li>• {t('how_detail1_bullet1')}</li>
                  <li>• {t('how_detail1_bullet2')}</li>
                  <li>• {t('how_detail1_bullet3')}</li>
                  <li>• {t('how_detail1_bullet4')}</li>
                </ul>
              </div>
            </div>

            {/* Step 2 Details */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {t('how_detail2_title')}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail2_p1')}
              </p>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail2_p2')}
              </p>
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 mt-6">
                <h4 className="text-lg font-bold text-[#f4af1b] mb-3">{t('how_expect')}</h4>
                <ul className="space-y-2 text-white/70">
                  <li>• {t('how_detail2_bullet1')}</li>
                  <li>• {t('how_detail2_bullet2')}</li>
                  <li>• {t('how_detail2_bullet3')}</li>
                </ul>
              </div>
            </div>

            {/* Step 3 Details */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {t('how_detail3_title')}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail3_p1')}
              </p>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail3_p2')}
              </p>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_detail3_p3')}
              </p>
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 mt-6">
                <h4 className="text-lg font-bold text-[#f4af1b] mb-3">{t('how_expect')}</h4>
                <ul className="space-y-2 text-white/70">
                  <li>• {t('how_detail3_bullet1')}</li>
                  <li>• {t('how_detail3_bullet2')}</li>
                  <li>• {t('how_detail3_bullet3')}</li>
                  <li>• {t('how_detail3_bullet4')}</li>
                </ul>
              </div>
            </div>

            {/* Ongoing Support Summary */}
            <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-white/20 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-white mb-6">
                {t('how_ongoing_title')}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                {t('how_ongoing_p1')}
              </p>
              <p className="text-lg text-white/80 leading-relaxed">
                {t('how_ongoing_p2')}
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              {t('how_cta_title')}
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              {t('how_cta_description')}
            </p>
            <Link href="/contact">
              <Button className="bg-[#f4af1b] hover:bg-[#f4af1b]/90 text-[#00154f] font-bold px-8 py-6 text-lg">
                {t('cta_button')}
              </Button>
            </Link>
          </div>
        </section>
        
        <Footer />
      </div>
    </div>
  );
}
