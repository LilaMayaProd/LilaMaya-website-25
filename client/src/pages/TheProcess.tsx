import { useTranslation } from "react-i18next";
import { ClipboardCheck, Wrench, Radio, TrendingUp } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import CtaBand from "@/components/CtaBand";

export default function TheProcess() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_process_title"),
    description: t("meta_process_desc"),
  });

  const steps = [
    {
      num: "01",
      time: t("proc_s1_time"),
      title: t("proc_s1_title"),
      desc: t("proc_s1_desc"),
      icon: ClipboardCheck,
    },
    {
      num: "02",
      time: t("proc_s2_time"),
      title: t("proc_s2_title"),
      desc: t("proc_s2_desc"),
      icon: Wrench,
    },
    {
      num: "03",
      time: t("proc_s3_time"),
      title: t("proc_s3_title"),
      desc: t("proc_s3_desc"),
      icon: Radio,
    },
    {
      num: "04",
      time: t("proc_s4_time"),
      title: t("proc_s4_title"),
      desc: t("proc_s4_desc"),
      icon: TrendingUp,
    },
  ];

  return (
    <main className="stage-surface">
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="max-w-3xl space-y-5">
            <p className="kicker-label">{t("proc_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA] leading-[1.08]">
              {t("proc_hero_title")}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("proc_hero_subtitle")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.num}
                  className="editorial-panel rounded-xl p-7 sm:p-8 space-y-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#E5A93C]">
                        {step.num}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E96A4]">
                        {step.time}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/25 flex items-center justify-center text-[#E5A93C]">
                      <Icon size={18} />
                    </div>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F4F1EA]">
                    {step.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                    {step.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title={t("proc_cta_title")}
        description={t("proc_cta_desc")}
        buttonLabel={t("proc_cta_button")}
        href="/contact?topic=assessment"
        eventSource="process_cta"
      />
    </main>
  );
}
