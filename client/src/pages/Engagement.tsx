import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Globe, MessageCircle, Users, Award, Archive, TrendingUp } from 'lucide-react';

export default function Engagement() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#00154f]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a]/30 to-transparent">      <Footer />
    </div>
        <div className="container mx-auto relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 via-slate-400 to-purple-600 bg-clip-text text-transparent">
            {t('engagement_hero_title')}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mb-8">
            {t('engagement_hero_subtitle')}
          </p>
          <p className="text-lg text-white/80 max-w-4xl leading-relaxed">
            {t('engagement_hero_description')}
          </p>
              <Footer />
    </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            {t('engagement_capabilities_title')}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Capability 1 */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-white" size={24} />
                    <Footer />
    </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t('engagement_cap1_title')}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('engagement_cap1_desc')}
              </p>
                  <Footer />
    </div>

            {/* Capability 2 */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="text-white" size={24} />
                    <Footer />
    </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t('engagement_cap2_title')}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('engagement_cap2_desc')}
              </p>
                  <Footer />
    </div>

            {/* Capability 3 */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
                    <Footer />
    </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t('engagement_cap3_title')}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('engagement_cap3_desc')}
              </p>
                  <Footer />
    </div>

            {/* Capability 4 */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-white" size={24} />
                    <Footer />
    </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t('engagement_cap4_title')}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('engagement_cap4_desc')}
              </p>
                  <Footer />
    </div>

            {/* Capability 5 */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Archive className="text-white" size={24} />
                    <Footer />
    </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t('engagement_cap5_title')}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('engagement_cap5_desc')}
              </p>
                  <Footer />
    </div>

            {/* Capability 6 */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="text-white" size={24} />
                    <Footer />
    </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {t('engagement_cap6_title')}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {t('engagement_cap6_desc')}
              </p>
                  <Footer />
    </div>
                <Footer />
    </div>
              <Footer />
    </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-[#1e3a8a]/20">
        <div className="container mx-auto max-w-4xl space-y-20">
          {/* Global Reach */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              {t('engagement_section1_title')}
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section1_p1')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section1_p2')}
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#f4af1b] rounded-full mt-2 flex-shrink-0">      <Footer />
    </div>
                <p className="text-white/80">{t('engagement_section1_bullet1')}</p>
                    <Footer />
    </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#f4af1b] rounded-full mt-2 flex-shrink-0">      <Footer />
    </div>
                <p className="text-white/80">{t('engagement_section1_bullet2')}</p>
                    <Footer />
    </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#f4af1b] rounded-full mt-2 flex-shrink-0">      <Footer />
    </div>
                <p className="text-white/80">{t('engagement_section1_bullet3')}</p>
                    <Footer />
    </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#f4af1b] rounded-full mt-2 flex-shrink-0">      <Footer />
    </div>
                <p className="text-white/80">{t('engagement_section1_bullet4')}</p>
                    <Footer />
    </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#f4af1b] rounded-full mt-2 flex-shrink-0">      <Footer />
    </div>
                <p className="text-white/80">{t('engagement_section1_bullet5')}</p>
                    <Footer />
    </div>
                  <Footer />
    </div>
            <p className="text-lg text-white/80 leading-relaxed italic">
              {t('engagement_section1_conclusion')}
            </p>
                <Footer />
    </div>

          {/* Interactive Audiences */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              {t('engagement_section2_title')}
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section2_p1')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section2_p2')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              {t('engagement_section2_p3')}
            </p>
                <Footer />
    </div>

          {/* Artist Spotlights */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              {t('engagement_section3_title')}
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section3_p1')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              {t('engagement_section3_p2')}
            </p>
                <Footer />
    </div>

          {/* Community Projects */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              {t('engagement_section4_title')}
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section4_p1')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section4_p2')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              {t('engagement_section4_p3')}
            </p>
                <Footer />
    </div>

          {/* Digital Archive */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              {t('engagement_section5_title')}
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('engagement_section5_p1')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              {t('engagement_section5_p2')}
            </p>
                <Footer />
    </div>
              <Footer />
    </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            {t('engagement_cta_title')}
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            {t('engagement_cta_description')}
          </p>
          <Link href="/contact">
            <Button className="bg-[#f4af1b] hover:bg-[#f4af1b]/90 text-[#00154f] font-bold px-8 py-6 text-lg">
              {t('cta_button')}
            </Button>
          </Link>
              <Footer />
    </div>
      </section>
          <Footer />
    </div>
  );
}
