import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#00154f]/50 border-t border-blue-800/20 py-8 px-4 mt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          {/* Left: Brand */}
          <div className="text-center md:text-left">
            <p className="text-gray-400">
              <span className="font-semibold text-gray-300">LilaMaya</span> — {t('footer_tagline')}
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 text-gray-400">
            <Link href="/" className="hover:text-yellow-400 transition-colors">
              {t('nav_home')}
            </Link>
            <Link href="/about" className="hover:text-yellow-400 transition-colors">
              {t('nav_about')}
            </Link>
            <Link href="/contact" className="hover:text-yellow-400 transition-colors">
              {t('nav_contact')}
            </Link>
          </div>

          {/* Right: Copyright & Legal */}
          <div className="text-center md:text-right text-gray-500 text-xs">
            <p>
              {t('footer_copyright')}
              {' | '}
              <Link href="/legal" className="hover:text-yellow-400 transition-colors">
                {t('footer_legal_notice')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
