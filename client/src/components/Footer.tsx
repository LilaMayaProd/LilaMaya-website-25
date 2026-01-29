import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative z-10 w-full py-12 bg-black/75 backdrop-blur-xl border-t border-cyan-400/20 mt-48">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Left: Brand & Tagline */}
          <div>
            <h3 className="font-bold text-xl text-white mb-2">LilaMaya</h3>
            <p className="text-neutral-400 text-sm">{t('hero_subtitle')}</p>
          </div>

          {/* Center: Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-cyan-300 mb-4">Menu</h4>
            <div className="flex flex-col gap-2 text-neutral-300">
              <Link href="/" className="hover:text-white transition-colors">{t('nav_home')}</Link>
              <Link href="/about" className="hover:text-white transition-colors">{t('nav_about')}</Link>
              <Link href="/contact" className="hover:text-white transition-colors">{t('nav_contact')}</Link>
            </div>
          </div>

          {/* Right: Call to Action */}
          <div className="text-center md:text-right">
            <h4 className="font-bold uppercase tracking-widest text-cyan-300 mb-4">Take the Next Step</h4>
            <a 
              href="/contact" 
              className="inline-block bg-cyan-400 text-black px-8 py-3 text-base font-bold uppercase hover:bg-white hover:text-black transition-colors tracking-widest transform hover:scale-105"
            >
              {t('contact_cta_button')}
            </a>
          </div>
        </div>
        <div className="border-t border-cyan-900/50 mt-8 pt-6 text-center text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} LilaMaya. All Rights Reserved. | <Link href="/legal" className="hover:text-white">Legal Notice</Link></p>
        </div>
      </div>
    </footer>
  );
}
