import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { SUPPORTED_LANGUAGES, SupportedLanguage, setLanguage } from "@/i18n";
import { trackEvent } from "@/utils/analytics";

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeLang = (i18n.language?.split("-")[0] || "en") as SupportedLanguage;

  const navItems = [
    { href: "/infrastructure", label: t("nav_technology") },
    { href: "/creative", label: t("nav_creative") },
    { href: "/monetisation", label: t("nav_monetisation") },
    { href: "/process", label: t("nav_process") },
    { href: "/about", label: t("nav_about") },
  ];

  const handleLangChange = (lng: SupportedLanguage) => {
    setLanguage(lng);
    trackEvent("language_switch", { lang: lng });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B0D10]/90 backdrop-blur-md">
      <nav aria-label="Primary" className="container">
        <div className="flex items-center justify-between h-16 md:h-[72px] gap-4">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5 text-[#F4F1EA] hover:text-[#E5A93C] transition-colors"
          >
            <span
              className="w-2.5 h-2.5 rounded-[2px] bg-[#E5A93C] shrink-0"
              aria-hidden="true"
            />
            <span className="font-[Syne] font-bold text-xl tracking-tight">LilaMaya</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#E5A93C]"
                      : "text-[#D4D0C8] hover:text-[#F4F1EA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Controls: Clean FR | EN | DE Toggle + Primary CTA */}
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-md border border-white/10 bg-[#13171F] p-0.5 font-mono text-xs"
            >
              {SUPPORTED_LANGUAGES.map((lng) => {
                const selected = activeLang === lng;
                return (
                  <button
                    key={lng}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleLangChange(lng)}
                    className={`px-2 py-1 rounded-[4px] uppercase tracking-wider transition-colors ${
                      selected
                        ? "bg-[#E5A93C] text-[#0B0D10] font-bold"
                        : "text-[#9CA3AF] hover:text-[#F4F1EA]"
                    }`}
                  >
                    {lng}
                  </button>
                );
              })}
            </div>

            <Link
              href="/contact"
              onClick={() => trackEvent("nav_cta_click", { from: location })}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#E5A93C] text-[#0B0D10] text-sm font-semibold hover:bg-[#F2C15A] transition-colors whitespace-nowrap"
            >
              {t("nav_cta")}
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md text-[#F4F1EA] hover:bg-white/10 transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0E1117]">
          <div className="container py-5 flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className={`px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                location === "/" ? "bg-white/5 text-[#E5A93C]" : "text-[#F4F1EA] hover:bg-white/5"
              }`}
            >
              {t("nav_home")}
            </Link>
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    isActive ? "bg-white/5 text-[#E5A93C]" : "text-[#F4F1EA] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => {
                  setIsMenuOpen(false);
                  trackEvent("mobile_nav_cta_click", { from: location });
                }}
                className="block w-full text-center px-4 py-3 rounded-md bg-[#E5A93C] text-[#0B0D10] font-semibold text-sm hover:bg-[#F2C15A] transition-colors"
              >
                {t("nav_cta")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
