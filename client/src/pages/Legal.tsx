import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";

export default function Legal() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0a0a2e] text-white font-sans">
      <Navigation />

      <div className="fixed inset-0 w-full h-full z-0">
        <AnimatedHeroBackground />
      </div>

      <main className="relative z-10 w-full overflow-hidden">
        <div className="container mx-auto px-4 py-32">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-16 tracking-tighter uppercase font-mono">
            {t("legal_title")}
          </h1>

          <div className="max-w-4xl mx-auto space-y-12">
            <div className="bg-[#0a0a2e]/70 border border-cyan-400/20 rounded-xl p-8 backdrop-blur-md">
              <h2 className="text-2xl font-bold text-cyan-300 mb-4 uppercase tracking-wider">{t("legal_publisher_title")}</h2>
              <p className="text-neutral-300 leading-relaxed">{t("legal_owner_name")}</p>
              <p className="text-neutral-300 leading-relaxed">{t("legal_owner_description")}</p>
              <p className="text-neutral-300 leading-relaxed">{t("legal_email")}</p>
              <p className="text-neutral-300 leading-relaxed">{t("legal_address")}</p>
            </div>

            <div className="bg-[#0a0a2e]/70 border border-cyan-400/20 rounded-xl p-8 backdrop-blur-md">
              <h2 className="text-2xl font-bold text-cyan-300 mb-4 uppercase tracking-wider">{t("legal_hosting_title")}</h2>
              <p className="text-neutral-300 leading-relaxed">{t("legal_hosting_name")}</p>
              <p className="text-neutral-300 leading-relaxed">{t("legal_hosting_address")}</p>
            </div>

            <div className="bg-[#0a0a2e]/70 border border-cyan-400/20 rounded-xl p-8 backdrop-blur-md">
              <p className="text-neutral-400 italic leading-relaxed">{t("legal_initiative_note")}</p>
            </div>

            <div className="bg-[#0a0a2e]/70 border border-cyan-400/20 rounded-xl p-8 backdrop-blur-md">
              <h2 className="text-2xl font-bold text-cyan-300 mb-4 uppercase tracking-wider">{t("legal_intellectual_title")}</h2>
              <p className="text-neutral-300 leading-relaxed">{t("legal_intellectual_content")}</p>
            </div>

            <div className="bg-[#0a0a2e]/70 border border-cyan-400/20 rounded-xl p-8 backdrop-blur-md">
              <h2 className="text-2xl font-bold text-cyan-300 mb-4 uppercase tracking-wider">{t("legal_data_title")}</h2>
              <p className="text-neutral-300 leading-relaxed">{t("legal_data_content")}</p>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  );
}
