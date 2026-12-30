import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { trackEvent } from "@/utils/analytics";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_home_title"),
    description: t("meta_home_desc"),
  });

  const proofItems = [
    { label: t("home_proof_1_label"), value: t("home_proof_1_value") },
    { label: t("home_proof_2_label"), value: t("home_proof_2_value") },
    { label: t("home_proof_3_label"), value: t("home_proof_3_value") },
    { label: t("home_proof_4_label"), value: t("home_proof_4_value") },
  ];

  const models = [
    {
      tag: t("home_model1_tag"),
      title: t("home_model1_title"),
      desc: t("home_model1_desc"),
      bullets: [t("home_model1_b1"), t("home_model1_b2"), t("home_model1_b3")],
      highlighted: true,
    },
    {
      tag: t("home_model2_tag"),
      title: t("home_model2_title"),
      desc: t("home_model2_desc"),
      bullets: [t("home_model2_b1"), t("home_model2_b2"), t("home_model2_b3")],
      highlighted: false,
    },
    {
      tag: t("home_model3_tag"),
      title: t("home_model3_title"),
      desc: t("home_model3_desc"),
      bullets: [t("home_model3_b1"), t("home_model3_b2"), t("home_model3_b3")],
      highlighted: false,
    },
  ];

  const comparisonRows = [1, 2, 3, 4, 5].map((i) => ({
    label: t(`home_comp_r${i}_label`),
    traditional: t(`home_comp_r${i}_trad`),
    lilamaya: t(`home_comp_r${i}_lm`),
  }));

  return (
    <main className="stage-surface">
      {/* Editorial Cinematic Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="absolute inset-0">
          <img
            src="/images/stage-hero.jpg"
            alt="Live European concert hall stage with a discreet balcony-mounted 4K PTZ camera"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,13,16,0.96) 0%, rgba(11,13,16,0.84) 55%, rgba(11,13,16,0.52) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,13,16,0.2) 0%, rgba(11,13,16,0.85) 100%)",
            }}
          />
        </div>

        <div className="container relative z-10 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl space-y-6">
            <p className="kicker-label">{t("home_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#F4F1EA] leading-[1.08]">
              {t("home_hero_title")}
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#D4D0C8] leading-relaxed max-w-2xl">
              {t("home_hero_subtitle")}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/contact?topic=assessment"
                onClick={() => trackEvent("hero_primary_cta_click")}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#E5A93C] text-[#0B0D10] font-semibold text-sm sm:text-base hover:bg-[#F2C15A] transition-colors"
              >
                <span>{t("home_cta_primary")}</span>
                <ArrowRight size={18} />
              </Link>
              <a
                href="#models"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-white/15 bg-white/[0.04] text-[#F4F1EA] font-medium text-sm sm:text-base hover:bg-white/[0.08] transition-colors"
              >
                {t("home_cta_secondary")}
              </a>
            </div>
            <p className="pt-4 font-mono text-xs text-[#9CA3AF]">
              {t("home_hero_caption")}
            </p>
          </div>
        </div>
      </section>

      {/* Key Facts Strip */}
      <section className="border-b border-white/[0.08] bg-[#0F1218]">
        <div className="container py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {proofItems.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E96A4]">
                  {item.label}
                </p>
                <p className="text-base sm:text-lg font-semibold text-[#F4F1EA]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="max-w-3xl space-y-5">
            <p className="kicker-label">{t("home_problem_kicker")}</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA] leading-tight">
              {t("home_problem_title")}
            </h2>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("home_problem_body")}
            </p>
          </div>
        </div>
      </section>

      {/* Two Venue Archetypes */}
      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="kicker-label">{t("home_archetypes_kicker")}</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA] leading-tight">
              {t("home_archetypes_title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <article className="editorial-panel rounded-xl p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
                  {t("home_arch1_tag")}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                  {t("home_arch1_title")}
                </h3>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {t("home_arch1_desc")}
                </p>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-white/[0.08] text-sm text-[#DDD9D0]">
                {[t("home_arch1_point1"), t("home_arch1_point2"), t("home_arch1_point3")].map(
                  (pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check size={16} className="text-[#E5A93C] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  )
                )}
              </ul>
            </article>

            <article className="editorial-panel rounded-xl p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
                  {t("home_arch2_tag")}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                  {t("home_arch2_title")}
                </h3>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {t("home_arch2_desc")}
                </p>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-white/[0.08] text-sm text-[#DDD9D0]">
                {[t("home_arch2_point1"), t("home_arch2_point2"), t("home_arch2_point3")].map(
                  (pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check size={16} className="text-[#E5A93C] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  )
                )}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Flexible Commercial Models */}
      <section id="models" className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="kicker-label">{t("home_models_kicker")}</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA] leading-tight">
              {t("home_models_title")}
            </h2>
            <p className="text-base sm:text-lg text-[#A8B0BC] leading-relaxed">
              {t("home_models_subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {models.map((model) => (
              <div
                key={model.title}
                className={`rounded-xl p-7 flex flex-col justify-between space-y-6 ${
                  model.highlighted
                    ? "bg-[#171C26] border border-[#E5A93C]/40"
                    : "editorial-panel"
                }`}
              >
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A93C]">
                    {model.tag}
                  </p>
                  <h3 className="text-xl font-bold text-[#F4F1EA]">{model.title}</h3>
                  <p className="text-sm text-[#B5BAC4] leading-relaxed">{model.desc}</p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-white/[0.08] text-sm text-[#DDD9D0]">
                  {model.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check size={15} className="text-[#E5A93C] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Old Way vs LilaMaya Comparison */}
      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="kicker-label">{t("home_comparison_kicker")}</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA] leading-tight">
              {t("home_comparison_title")}
            </h2>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-hidden rounded-xl border border-white/10 bg-[#11151C]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#161B24]">
                  <th className="py-4 px-6 font-mono text-xs uppercase tracking-[0.14em] text-[#8E96A4] w-1/5">
                    &nbsp;
                  </th>
                  <th className="py-4 px-6 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA3AF] w-2/5 border-l border-white/10">
                    {t("home_comp_col_trad")}
                  </th>
                  <th className="py-4 px-6 font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C] w-2/5 border-l border-white/10">
                    {t("home_comp_col_lm")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-white/[0.07] last:border-b-0">
                    <td className="py-4 px-6 font-mono text-xs uppercase tracking-wider text-[#D4D0C8]">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#9CA3AF] border-l border-white/[0.07]">
                      {row.traditional}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#F4F1EA] font-medium border-l border-white/[0.07] bg-[#E5A93C]/[0.03]">
                      {row.lilamaya}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile paired cards (zero squished columns or unlabeled rows) */}
          <div className="md:hidden space-y-4">
            {comparisonRows.map((row) => (
              <div
                key={row.label}
                className="editorial-panel rounded-xl p-5 space-y-3.5"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
                  {row.label}
                </p>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#8E96A4]">
                    {t("home_comp_col_trad")}
                  </p>
                  <p className="text-sm text-[#9CA3AF]">{row.traditional}</p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#E5A93C]">
                    {t("home_comp_col_lm")}
                  </p>
                  <p className="text-sm text-[#F4F1EA] font-medium">{row.lilamaya}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Venue CTA */}
      <CtaBand
        kicker={t("home_founding_kicker")}
        title={t("home_founding_title")}
        description={t("home_founding_desc")}
        buttonLabel={t("home_founding_cta")}
        href="/contact?topic=assessment"
        eventSource="home_founding"
      />
    </main>
  );
}
