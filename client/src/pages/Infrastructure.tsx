import { useTranslation } from "react-i18next";
import { Camera, Cpu, Radio, Sliders } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import CtaBand from "@/components/CtaBand";

export default function Infrastructure() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_tech_title"),
    description: t("meta_tech_desc"),
  });

  const features = [
    {
      icon: Camera,
      title: t("tech_f1_title"),
      desc: t("tech_f1_desc"),
    },
    {
      icon: Cpu,
      title: t("tech_f2_title"),
      desc: t("tech_f2_desc"),
    },
    {
      icon: Radio,
      title: t("tech_f3_title"),
      desc: t("tech_f3_desc"),
    },
    {
      icon: Sliders,
      title: t("tech_f4_title"),
      desc: t("tech_f4_desc"),
    },
  ];

  return (
    <main className="stage-surface">
      {/* Header */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="container space-y-10">
          <div className="max-w-3xl space-y-5">
            <p className="kicker-label">{t("tech_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA] leading-[1.08]">
              {t("tech_hero_title")}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("tech_hero_subtitle")}
            </p>
          </div>

          <figure className="space-y-3">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12151B]">
              <img
                src="/images/studio-rig.jpg"
                alt="Venue control desk with quad-view 4K monitor and wall-mounted PTZ camera overlooking stage"
                className="w-full h-auto max-h-[540px] object-cover"
              />
            </div>
            <figcaption className="font-mono text-xs text-[#8E96A4]">
              {t("tech_image_caption")}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Core Specs */}
      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container space-y-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA]">
            {t("tech_specs_title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="editorial-panel rounded-xl p-7 sm:p-8 space-y-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/25 flex items-center justify-center text-[#E5A93C]">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-[#F4F1EA]">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Existing Gear Compatibility */}
      <section className="py-16 md:py-20 border-b border-white/[0.08] bg-[#0F1218]">
        <div className="container">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
              {t("tech_add_title")}
            </h2>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("tech_add_desc")}
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title={t("tech_cta_title")}
        description={t("tech_cta_desc")}
        buttonLabel={t("tech_cta_button")}
        href="/contact?topic=tech"
        eventSource="infrastructure_cta"
      />
    </main>
  );
}
