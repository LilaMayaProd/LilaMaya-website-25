import { useLanguage } from '@/contexts/LanguageContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Legal() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#00154f]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8" style={{ wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
            {t('legal_title')}
          </h1>
          
          <div className="prose prose-invert max-w-none">
            {/* Owner and Publication Director */}
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                {t('legal_publisher_title')}
              </h2>
              <p className="text-gray-300 leading-relaxed mb-2">
                <strong className="text-white">{t('legal_owner_name')}</strong>
              </p>
              <p className="text-gray-300 leading-relaxed mb-2">
                {t('legal_owner_description')}
              </p>
              <p className="text-gray-300 leading-relaxed mb-2">
                {t('legal_email')}
              </p>
              <p className="text-gray-300 leading-relaxed">
                {t('legal_address')}
              </p>
            </div>

            {/* Hosting Provider */}
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                {t('legal_hosting_title')}
              </h2>
              <p className="text-gray-300 leading-relaxed mb-2">
                <strong className="text-white">{t('legal_hosting_name')}</strong>
              </p>
              <p className="text-gray-300 leading-relaxed">
                {t('legal_hosting_address')}
              </p>
            </div>

            {/* Initiative Note */}
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8 mb-8">
              <p className="text-gray-300 leading-relaxed italic">
                {t('legal_initiative_note')}
              </p>
            </div>

            {/* Intellectual Property */}
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                {t('legal_intellectual_title')}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t('legal_intellectual_content')}
              </p>
            </div>

            {/* Personal Data */}
            <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-yellow-400 mb-4">
                {t('legal_data_title')}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {t('legal_data_content')}
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

