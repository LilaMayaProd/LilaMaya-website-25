import { useTranslation } from "react-i18next";
import { ShieldCheck } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import CtaBand from "@/components/CtaBand";

export default function Monetisation() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_monetisation_title"),
    description: t("meta_monetisation_desc"),
  });

  const layers = [
    { tag: t("mon_layer1_tag"), title: t("mon_layer1_title"), desc: t("mon_layer1_desc") },
    { tag: t("mon_layer2_tag"), title: t("mon_layer2_title"), desc: t("mon_layer2_desc") },
    { tag: t("mon_layer3_tag"), title: t("mon_layer3_title"), desc: t("mon_layer3_desc") },
    { tag: t("mon_layer4_tag"), title: t("mon_layer4_title"), desc: t("mon_layer4_desc") },
  ];

  return (
    <main className="stage-surface">
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="max-w-3xl space-y-5">
            <p className="kicker-label">{t("mon_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA] leading-[1.08] break-words">
              {t("mon_hero_title")}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("mon_hero_subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Four-Layer Realistic Revenue Stack */}
      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {layers.map((layer) => (
              <article
                key={layer.tag}
                className="editorial-panel rounded-xl p-7 sm:p-9 space-y-4"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
                  {layer.tag}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                  {layer.title}
                </h2>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {layer.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Grounded Rights Workflows */}
      <section className="py-16 md:py-20 border-b border-white/[0.08] bg-[#0F1218]">
        <div className="container">
          <div className="max-w-3xl flex flex-col sm:flex-row items-start gap-5">
            <div className="w-11 h-11 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/25 flex items-center justify-center text-[#E5A93C] shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                {t("mon_rights_title")}
              </h2>
              <p className="text-base text-[#B5BAC4] leading-relaxed">
                {t("mon_rights_desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={t("mon_cta_title")}
        description={t("mon_cta_desc")}
        buttonLabel={t("mon_cta_button")}
        href="/contact?topic=models"
        eventSource="monetisation_cta"
      />
    </main>
  );
}
