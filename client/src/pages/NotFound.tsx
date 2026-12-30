import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main className="stage-surface py-28 sm:py-36">
      <div className="container">
        <div className="max-w-lg mx-auto text-center space-y-5">
          <p className="font-mono text-sm tracking-[0.2em] text-[#E5A93C]">
            {t("notfound_title")}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F4F1EA]">
            {t("notfound_subtitle")}
          </h1>
          <p className="text-base text-[#A8B0BC] leading-relaxed">
            {t("notfound_desc")}
          </p>
          <div className="pt-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E5A93C] text-[#0B0D10] font-semibold text-sm hover:bg-[#F2C15A] transition-colors"
            >
              <ArrowLeft size={16} />
              <span>{t("notfound_button")}</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
