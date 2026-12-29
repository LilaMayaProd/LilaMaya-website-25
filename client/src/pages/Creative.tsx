import { useTranslation } from "react-i18next";
import { usePageMeta } from "@/hooks/usePageMeta";
import CtaBand from "@/components/CtaBand";

export default function Creative() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_creative_title"),
    description: t("meta_creative_desc"),
  });

  const blocks = [
    { tag: t("creative_b1_tag"), title: t("creative_b1_title"), desc: t("creative_b1_desc") },
    { tag: t("creative_b2_tag"), title: t("creative_b2_title"), desc: t("creative_b2_desc") },
    { tag: t("creative_b3_tag"), title: t("creative_b3_title"), desc: t("creative_b3_desc") },
    { tag: t("creative_b4_tag"), title: t("creative_b4_title"), desc: t("creative_b4_desc") },
  ];

  const formats = [
    { title: t("creative_fmt1_title"), desc: t("creative_fmt1_desc") },
    { title: t("creative_fmt2_title"), desc: t("creative_fmt2_desc") },
    { title: t("creative_fmt3_title"), desc: t("creative_fmt3_desc") },
  ];

  return (
    <main className="stage-surface">
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="max-w-3xl space-y-5">
            <p className="kicker-label">{t("creative_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA] leading-[1.08]">
              {t("creative_hero_title")}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("creative_hero_subtitle")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {blocks.map((block) => (
              <article
                key={block.tag}
                className="editorial-panel rounded-xl p-7 sm:p-8 space-y-4"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
                  {block.tag}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                  {block.title}
                </h2>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {block.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-white/[0.08] bg-[#0F1218]">
        <div className="container space-y-10">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA]">
            {t("creative_formats_title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {formats.map((format, idx) => (
              <div
                key={format.title}
                className="editorial-panel rounded-xl p-7 space-y-3"
              >
                <p className="font-mono text-xs text-[#E5A93C]">0{idx + 1}</p>
                <h3 className="text-lg font-bold text-[#F4F1EA]">{format.title}</h3>
                <p className="text-sm text-[#B5BAC4] leading-relaxed">{format.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={t("creative_cta_title")}
        description={t("creative_cta_desc")}
        buttonLabel={t("creative_cta_button")}
        href="/contact?topic=touring"
        eventSource="creative_cta"
      />
    </main>
  );
}
