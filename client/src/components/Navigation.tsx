import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
];

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  useEffect(() => {
    console.log(`Current language: ${i18n.language}`);
  }, [i18n.language]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.lang-dropdown')) {
        setIsLangDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const changeLanguage = (lng: string) => {
    console.log(`Changing language to ${lng}`);
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);
    setIsLangDropdownOpen(false);
    setIsMenuOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const getCurrentLanguage = () => {
    const currentLang = languages.find((lang) => lang.code === i18n.language);
    return currentLang || languages[0];
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-white font-bold text-xl hover:text-cyan-400 transition-colors">
            LilaMaya
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-white hover:text-cyan-400 transition-colors font-medium text-sm">{t('nav_home')}</Link>
            <Link href="/infrastructure" className="text-white hover:text-cyan-400 transition-colors font-medium text-sm">{t('nav_tech_setups')}</Link>
            <Link href={"/creative"} className="text-white hover:text-cyan-400 transition-colors font-medium text-sm">{t('nav_creative')}</Link>
            <Link href={"/monetisation"} className="text-white hover:text-cyan-400 transition-colors font-medium text-sm">{t("nav_monetization")}</Link>
            <Link href="/process" className="text-white hover:text-cyan-400 transition-colors font-medium text-sm">{t('nav_process')}</Link>
            <Link href="/contact" className="text-white hover:text-cyan-400 transition-colors font-medium text-sm">{t('nav_contact')}</Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Custom Language Dropdown */}
            <div className="relative lang-dropdown">
              <Button
                variant="outline"
                className="flex items-center gap-2 min-w-[120px] justify-between bg-transparent border-cyan-400/50 text-white hover:bg-cyan-400/20 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLangDropdownOpen(!isLangDropdownOpen);
                }}
              >
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline">{getCurrentLanguage().name}</span>
                  <span className="sm:hidden">{getCurrentLanguage().code.toUpperCase()}</span>
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
              </Button>
              
              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-black/95 border border-cyan-400/30 backdrop-blur-xl shadow-xl z-[100] max-h-[500px] overflow-y-auto rounded-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-cyan-400/20 transition-colors ${
                        i18n.language === lang.code ? 'bg-cyan-400/30 text-cyan-300' : 'text-white'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className="font-medium">{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white hover:text-cyan-400 transition-all duration-200 p-2 hover:bg-white/10 rounded-md group"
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

      {isMenuOpen && (
        <div className="md:hidden absolute top-16 right-0 w-full bg-black/90 border-t border-white/10 shadow-xl">
          <div className="py-4">
            <Link href="/" onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t('nav_home')}</Link>
            <Link href="/infrastructure" onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t('nav_tech_setups')}</Link>
            <Link href={"/creative"} onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t('nav_creative')}</Link>
            <Link href={"/monetisation"} onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t("nav_monetization")}</Link>
            <Link href="/process" onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t('nav_process')}</Link>
            <Link href="/contact" onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t('nav_contact')}</Link>
            <div className="my-2 border-t border-white/10"></div>
            <Link href="/about" onClick={closeMenu} className="block px-6 py-3 text-white hover:bg-white/10 hover:text-cyan-400 transition-all duration-200">{t('nav_about')}</Link>
            
            {/* Mobile Language Selection */}
            <div className="my-2 border-t border-white/10"></div>
            <div className="px-6 py-2 text-cyan-400 text-sm font-bold uppercase tracking-wider">Language</div>
            <div className="grid grid-cols-2 gap-1 px-4 pb-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`px-3 py-2 text-left flex items-center gap-2 hover:bg-cyan-400/20 transition-colors ${
                    i18n.language === lang.code ? 'bg-cyan-400/30 text-cyan-300' : 'text-white'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span className="text-sm">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
