import { useTranslation } from "react-i18next";
import { usePageMeta } from "@/hooks/usePageMeta";
import CtaBand from "@/components/CtaBand";

export default function About() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_about_title"),
    description: t("meta_about_desc"),
  });

  const principles = [1, 2, 3, 4, 5].map((n) => ({
    num: `0${n}`,
    title: t(`about_pr${n}_title`),
    desc: t(`about_pr${n}_desc`),
  }));

  return (
    <main className="stage-surface">
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="max-w-3xl space-y-6">
            <p className="kicker-label">{t("about_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA] leading-[1.08]">
              {t("about_hero_title")}
            </h1>
            <div className="space-y-5 pt-2 text-base sm:text-lg text-[#C7C3BA] leading-relaxed">
              <p>{t("about_p1")}</p>
              <p>{t("about_p2")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-white/[0.08]">
        <div className="container space-y-10">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F4F1EA]">
            {t("about_principles_title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((item) => (
              <article
                key={item.num}
                className="editorial-panel rounded-xl p-7 space-y-3"
              >
                <p className="font-mono text-xs text-[#E5A93C]">{item.num}</p>
                <h3 className="text-xl font-bold text-[#F4F1EA]">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={t("about_cta_title")}
        description={t("about_cta_desc")}
        buttonLabel={t("about_cta_button")}
        href="/contact?topic=assessment"
        eventSource="about_cta"
      />
    </main>
  );
}
