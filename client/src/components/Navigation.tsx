import { useState } from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 relative overflow-hidden">
      {/* Animated background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-gray-900/90 to-black/90 animate-pulse"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(71, 85, 105, 0.5) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 50%, rgba(55, 65, 81, 0.5) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 80%, rgba(31, 41, 55, 0.5) 0%, transparent 50%)
            `,
            animation: 'swirl 20s ease-in-out infinite',
          }}
        ></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo/Brand */}
          <Link href="/" className="text-white font-bold text-xl hover:text-primary transition-colors">
            LilaMaya
          </Link>

          {/* Center: Main Navigation with redundant links */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-white hover:text-primary transition-colors font-medium text-sm">
              {t('nav_home')}
            </Link>
            <Link href="/production" className="text-white hover:text-primary transition-colors font-medium text-sm">
              {language === 'fr' ? 'Tech Setups' : 'Tech Setups'}
            </Link>
            <Link href="/programming" className="text-white hover:text-primary transition-colors font-medium text-sm">
              {language === 'fr' ? 'Créatif' : 'Creative'}
            </Link>
            <Link href="/revenue" className="text-white hover:text-primary transition-colors font-medium text-sm">
              {language === 'fr' ? 'Monétisation' : 'Monetisation'}
            </Link>
            <Link href="/how-it-works" className="text-white hover:text-primary transition-colors font-medium text-sm">
              {t('nav_how_it_works')}
            </Link>
            <Link href="/contact" className="text-white hover:text-primary transition-colors font-medium text-sm">
              {t('nav_contact')}
            </Link>
          </div>

          {/* Right: Language Toggle and Hamburger Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded text-xs text-white hover:bg-white/10 transition-colors font-medium"
            >
              {language === 'fr' ? 'EN' : 'FR'}
            </button>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-primary transition-all duration-200 p-2 hover:bg-white/10 rounded-md group"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={24} className="transition-transform duration-200 group-hover:rotate-90" />
              ) : (
                <Menu size={24} className="transition-transform duration-200 group-hover:scale-110" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Hamburger Dropdown Menu - Right-aligned */}
      {isMenuOpen && (
        <div className="absolute top-16 right-0 w-80 border-l border-white/10 shadow-xl relative overflow-hidden">
          {/* Animated background effect for dropdown */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-gray-900/90 to-black/90 animate-pulse"></div>
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                background: `
                  radial-gradient(ellipse at 20% 50%, rgba(71, 85, 105, 0.5) 0%, transparent 50%),
                  radial-gradient(ellipse at 80% 50%, rgba(55, 65, 81, 0.5) 0%, transparent 50%),
                  radial-gradient(ellipse at 50% 80%, rgba(31, 41, 55, 0.5) 0%, transparent 50%)
                `,
                animation: 'swirl 20s ease-in-out infinite',
              }}
            ></div>
          </div>
          <div className="py-4">
            <div className="px-6 py-2 text-xs uppercase tracking-wide text-white/60 font-semibold">
              {t('nav_what_we_do')}
            </div>
            <Link
              href="/production"
              onClick={closeMenu}
              className="block px-6 py-3 text-white hover:bg-white/10 hover:text-primary transition-all duration-200"
            >
              {t('nav_production')}
            </Link>
            <Link
              href="/programming"
              onClick={closeMenu}
              className="block px-6 py-3 text-white hover:bg-white/10 hover:text-primary transition-all duration-200"
            >
              {t('nav_programming')}
            </Link>
            <Link
              href="/engagement"
              onClick={closeMenu}
              className="block px-6 py-3 text-white hover:bg-white/10 hover:text-primary transition-all duration-200"
            >
              {t('nav_engagement')}
            </Link>
            <Link
              href="/revenue"
              onClick={closeMenu}
              className="block px-6 py-3 text-white hover:bg-white/10 hover:text-primary transition-all duration-200"
            >
              {t('nav_revenue')}
            </Link>
            <Link
              href="/growth"
              onClick={closeMenu}
              className="block px-6 py-3 text-white hover:bg-white/10 hover:text-primary transition-all duration-200"
            >
              {t('nav_growth')}
            </Link>
            
            <div className="my-4 border-t border-white/10"></div>
            
            <Link
              href="/about"
              onClick={closeMenu}
              className="block px-6 py-3 text-white hover:bg-white/10 hover:text-primary transition-all duration-200"
            >
              {t('nav_about')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

