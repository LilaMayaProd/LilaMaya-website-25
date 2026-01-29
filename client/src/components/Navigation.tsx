import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'pt', name: 'Português' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'pl', name: 'Polski' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'ar', name: 'العربية' },
  { code: 'zh', name: '中文' },
];

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    console.log(`Current language: ${i18n.language}`);
  }, [i18n.language]);

  const changeLanguage = (lng: string) => {
    console.log(`Changing language to ${lng}`);
    i18n.changeLanguage(lng);
    setIsMenuOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-24">
                  {languages.find((lang) => lang.code === i18n.language)?.name || 'Language'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem key={lang.code} onClick={() => changeLanguage(lang.code)}>
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            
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
          </div>
        </div>
      )}
    </nav>
  );
}
