import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/[0.08] bg-[#080A0D] mt-20">
      <div className="container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#F4F1EA]">
              <span
                className="w-2.5 h-2.5 rounded-[2px] bg-[#E5A93C]"
                aria-hidden="true"
              />
              <span className="font-[Syne] font-bold text-xl tracking-tight">LilaMaya</span>
            </Link>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-sm">
              {t("footer_tagline")}
            </p>
            <p className="text-xs font-mono text-[#7A8291]">
              info@lilamaya.org · {t("footer_location")}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
              {t("footer_nav_heading")}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#C7C3BA]">
              <li>
                <Link href="/infrastructure" className="hover:text-[#F4F1EA] transition-colors">
                  {t("nav_technology")}
                </Link>
              </li>
              <li>
                <Link href="/creative" className="hover:text-[#F4F1EA] transition-colors">
                  {t("nav_creative")}
                </Link>
              </li>
              <li>
                <Link href="/monetisation" className="hover:text-[#F4F1EA] transition-colors">
                  {t("nav_monetisation")}
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-[#F4F1EA] transition-colors">
                  {t("nav_process")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F4F1EA] transition-colors">
                  {t("nav_about")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F4F1EA] transition-colors">
                  {t("nav_contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Founding Venue CTA */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
              {t("footer_cta_heading")}
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              {t("footer_cta_desc")}
            </p>
            <Link
              href="/contact?topic=assessment"
              onClick={() => trackEvent("footer_cta_click")}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#E5A93C] text-[#0B0D10] text-sm font-semibold hover:bg-[#F2C15A] transition-colors text-center"
            >
              <span>{t("footer_cta_button")}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.08] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A8291]">
          <p>
            &copy; {new Date().getFullYear()} LilaMaya. {t("footer_rights")}
          </p>
          <Link href="/legal" className="hover:text-[#F4F1EA] transition-colors">
            {t("footer_legal")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
