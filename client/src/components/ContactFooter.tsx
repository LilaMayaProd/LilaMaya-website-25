import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';

export default function ContactFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-blue-950/50 border-t border-blue-900/30 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          {/* Left: Brand */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">LilaMaya</span>
            <span className="text-gray-500">·</span>
            <span>{t('footer_tagline')}</span>
          </div>

          {/* Center: Quick Links */}
          <div className="flex gap-6">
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

          {/* Right: Copyright and Legal Notice */}
          <div className="flex items-center gap-3">
            <span>{t('footer_copyright')}</span>
            <span className="text-gray-600">·</span>
            <Link href="/legal" className="hover:text-yellow-400 transition-colors text-xs">
              {t('footer_legal_notice')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

