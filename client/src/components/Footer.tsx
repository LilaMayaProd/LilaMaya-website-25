import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#00154f] border-t border-blue-800/30 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-blue-600 via-slate-600 to-purple-700 bg-clip-text text-transparent">
              LilaMaya
            </h3>
            <p className="text-gray-300 leading-relaxed mb-2">
              {t('footer_tagline_1')}
            </p>
            <p className="text-gray-300 leading-relaxed">
              {t('footer_tagline_2')}
            </p>
            <p className="text-gray-400 mt-4 italic">
              {t('footer_location')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4">
              {t('footer_quick_links')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  {t('nav_home')}
                </Link>
              </li>
              <li>
                <Link href="/production" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  {t('nav_production')}
                </Link>
              </li>
              <li>
                <Link href="/programming" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  {t('nav_programming')}
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  {t('nav_how_it_works')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  {t('nav_about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  {t('nav_contact')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact & Legal */}
        <div className="border-t border-blue-800/30 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm mb-1">{t('footer_contact_label')}</p>
            <a href="mailto:info@lilamaya.org" className="text-yellow-400 hover:text-yellow-300 transition-colors">
              info@lilamaya.org
            </a>
          </div>
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">
              {t('footer_copyright')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
