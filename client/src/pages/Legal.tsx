import { useTranslation } from "react-i18next";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Legal() {
  const { t } = useTranslation();

  usePageMeta({
    title: t("meta_legal_title"),
    description: t("meta_legal_desc"),
  });

  return (
    <main className="stage-surface">
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="max-w-3xl space-y-10">
            <div className="space-y-4">
              <p className="kicker-label">{t("legal_kicker")}</p>
              <h1 className="text-3xl sm:text-5xl font-bold text-[#F4F1EA]">
                {t("legal_title")}
              </h1>
            </div>

            <div className="space-y-6">
              <article className="editorial-panel rounded-xl p-6 sm:p-8 space-y-2.5">
                <h2 className="text-lg font-bold text-[#E5A93C]">{t("legal_pub_title")}</h2>
                <p className="text-sm sm:text-base text-[#D4D0C8] leading-relaxed">
                  {t("legal_pub_owner")}
                </p>
                <p className="text-sm sm:text-base text-[#B5BAC4]">{t("legal_pub_email")}</p>
                <p className="text-sm text-[#8E96A4]">{t("legal_pub_address")}</p>
              </article>

              <article className="editorial-panel rounded-xl p-6 sm:p-8 space-y-2.5">
                <h2 className="text-lg font-bold text-[#E5A93C]">{t("legal_host_title")}</h2>
                <p className="text-sm sm:text-base text-[#D4D0C8]">{t("legal_host_name")}</p>
                <p className="text-sm text-[#B5BAC4]">{t("legal_host_address")}</p>
              </article>

              <article className="editorial-panel rounded-xl p-6 sm:p-8 space-y-2.5">
                <h2 className="text-lg font-bold text-[#E5A93C]">{t("legal_ip_title")}</h2>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {t("legal_ip_body")}
                </p>
              </article>

              <article className="editorial-panel rounded-xl p-6 sm:p-8 space-y-2.5">
                <h2 className="text-lg font-bold text-[#E5A93C]">{t("legal_privacy_title")}</h2>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {t("legal_privacy_body")}
                </p>
              </article>

              <article className="editorial-panel rounded-xl p-6 sm:p-8 space-y-2.5">
                <h2 className="text-lg font-bold text-[#E5A93C]">{t("legal_analytics_title")}</h2>
                <p className="text-sm sm:text-base text-[#B5BAC4] leading-relaxed">
                  {t("legal_analytics_body")}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
