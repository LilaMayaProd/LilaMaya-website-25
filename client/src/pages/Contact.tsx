import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { CheckCircle2, AlertCircle, Send, Mail } from "lucide-react";
import CalEmbed from "@/components/CalEmbed";
import { usePageMeta } from "@/hooks/usePageMeta";
import { trackEvent } from "@/utils/analytics";

const VALID_TOPICS = ["assessment", "tech", "models", "touring", "other"] as const;
type TopicKey = (typeof VALID_TOPICS)[number];

interface FormState {
  name: string;
  email: string;
  organization: string;
  city: string;
  capacity: string;
  topic: TopicKey;
  message: string;
  botcheck: string;
}

function getInitialTopic(): TopicKey {
  if (typeof window === "undefined") return "assessment";
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("topic") || params.get("subject") || "").toLowerCase();
  if ((VALID_TOPICS as readonly string[]).includes(raw)) {
    return raw as TopicKey;
  }
  if (raw.includes("white") || raw.includes("tech")) return "tech";
  if (raw.includes("model") || raw.includes("rev")) return "models";
  if (raw.includes("tour")) return "touring";
  return "assessment";
}

export default function Contact() {
  const { t, i18n } = useTranslation();

  usePageMeta({
    title: t("meta_contact_title"),
    description: t("meta_contact_desc"),
  });

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    organization: "",
    city: "",
    capacity: "",
    topic: getInitialTopic(),
    message: "",
    botcheck: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    setFormData((prev) => ({ ...prev, topic: getInitialTopic() }));
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[LilaMaya] ${formData.organization || formData.name || "Venue Inquiry"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Venue/Org: ${formData.organization}`,
        `City/Country: ${formData.city}`,
        `Capacity: ${formData.capacity}`,
        `Topic: ${formData.topic}`,
        "",
        formData.message,
      ].join("\n")
    );
    return `mailto:info@lilamaya.org?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[LilaMaya Inquiry] ${formData.organization || formData.name} (${formData.capacity || "Venue"})`,
          from_name: "LilaMaya Website",
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          organization: formData.organization,
          city: formData.city,
          capacity: formData.capacity,
          topic: formData.topic,
          language: i18n.language,
          message: formData.message,
          botcheck: false,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        trackEvent("contact_form_submitted", {
          topic: formData.topic,
          capacity: formData.capacity || "unspecified",
          lang: i18n.language,
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      organization: "",
      city: "",
      capacity: "",
      topic: "assessment",
      message: "",
      botcheck: "",
    });
    setStatus("idle");
  };

  return (
    <main className="stage-surface">
      {/* Header */}
      <section className="py-16 sm:py-24 border-b border-white/[0.08]">
        <div className="container">
          <div className="max-w-3xl space-y-4">
            <p className="kicker-label">{t("contact_kicker")}</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA] leading-[1.08]">
              {t("contact_title")}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BAC4] leading-relaxed">
              {t("contact_subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Cal.com Discovery Call */}
      <section className="py-14 md:py-20 border-b border-white/[0.08]">
        <div className="container space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
              {t("contact_cal_title")}
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0BC] leading-relaxed">
              {t("contact_cal_desc")}
            </p>
          </div>

          <div className="editorial-panel rounded-xl p-3 sm:p-5 overflow-hidden">
            <CalEmbed />
          </div>
        </div>
      </section>

      {/* Written Inquiry via Web3Forms */}
      <section className="py-14 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E96A4]">
                {t("contact_or_divider")}
              </span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="editorial-panel rounded-xl p-6 sm:p-10 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                {t("contact_form_title")}
              </h2>

              {status === "success" ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 size={44} className="text-[#E5A93C] mx-auto" />
                  <h3 className="text-2xl font-bold text-[#F4F1EA]">
                    {t("contact_success_title")}
                  </h3>
                  <p className="text-base text-[#B5BAC4] max-w-md mx-auto">
                    {t("contact_success_desc")}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-white/15 text-sm font-medium text-[#F4F1EA] hover:bg-white/5 transition-colors"
                  >
                    {t("contact_send_another")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot field for Web3Forms spam filtering */}
                  <input
                    type="text"
                    name="botcheck"
                    value={formData.botcheck}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#E5E1D8]">
                        {t("contact_name")} *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t("contact_name_placeholder")}
                        className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B7280] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#E5E1D8]">
                        {t("contact_email")} *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t("contact_email_placeholder")}
                        className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B7280] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-org" className="block text-sm font-medium text-[#E5E1D8]">
                        {t("contact_org")} *
                      </label>
                      <input
                        id="contact-org"
                        name="organization"
                        type="text"
                        required
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder={t("contact_org_placeholder")}
                        className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B7280] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-city" className="block text-sm font-medium text-[#E5E1D8]">
                        {t("contact_city")}
                      </label>
                      <input
                        id="contact-city"
                        name="city"
                        type="text"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder={t("contact_city_placeholder")}
                        className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B7280] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-capacity" className="block text-sm font-medium text-[#E5E1D8]">
                        {t("contact_capacity")}
                      </label>
                      <select
                        id="contact-capacity"
                        name="capacity"
                        value={formData.capacity}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors"
                      >
                        <option value="">{t("contact_cap_select")}</option>
                        <option value="50-200">{t("contact_cap_50_200")}</option>
                        <option value="200-500">{t("contact_cap_200_500")}</option>
                        <option value="500-1000">{t("contact_cap_500_1000")}</option>
                        <option value="other">{t("contact_cap_other")}</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-topic" className="block text-sm font-medium text-[#E5E1D8]">
                        {t("contact_topic")}
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={formData.topic}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors"
                      >
                        <option value="assessment">{t("contact_topic_assessment")}</option>
                        <option value="tech">{t("contact_topic_tech")}</option>
                        <option value="models">{t("contact_topic_models")}</option>
                        <option value="touring">{t("contact_topic_touring")}</option>
                        <option value="other">{t("contact_topic_other")}</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#E5E1D8]">
                      {t("contact_message")} *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t("contact_message_placeholder")}
                      className="w-full px-4 py-3 rounded-md bg-[#0C0F14] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B7280] text-sm focus:border-[#E5A93C] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#D94B4B]/40 bg-[#D94B4B]/10 p-4 flex items-start gap-3 text-sm text-[#FCA5A5]"
                    >
                      <AlertCircle size={18} className="shrink-0 mt-0.5 text-[#D94B4B]" />
                      <div className="space-y-2">
                        <p>{t("contact_error_generic")}</p>
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 text-[#F4F1EA] underline hover:text-[#E5A93C]"
                        >
                          <Mail size={14} />
                          <span>info@lilamaya.org</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-xs text-[#9CA3AF]">
                      {t("contact_direct_note")}{" "}
                      <a
                        href="mailto:info@lilamaya.org"
                        className="text-[#E5A93C] hover:underline"
                      >
                        info@lilamaya.org
                      </a>
                    </p>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#E5A93C] text-[#0B0D10] font-semibold text-sm hover:bg-[#F2C15A] disabled:opacity-60 transition-colors"
                    >
                      <Send size={15} />
                      <span>
                        {status === "submitting" ? t("contact_sending") : t("contact_send")}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
