import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

interface CtaBandProps {
  kicker?: string;
  title: string;
  description: string;
  buttonLabel: string;
  href?: string;
  eventSource: string;
}

export default function CtaBand({
  kicker,
  title,
  description,
  buttonLabel,
  href = "/contact",
  eventSource,
}: CtaBandProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="editorial-panel rounded-xl px-6 py-10 sm:px-10 sm:py-14 md:px-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            {kicker && <p className="kicker-label">{kicker}</p>}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F4F1EA] leading-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-[#A8B0BC] leading-relaxed">
              {description}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href={href}
              onClick={() => trackEvent("cta_band_click", { source: eventSource })}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#E5A93C] text-[#0B0D10] font-semibold text-sm sm:text-base hover:bg-[#F2C15A] transition-colors w-full sm:w-auto text-center"
            >
              <span>{buttonLabel}</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
