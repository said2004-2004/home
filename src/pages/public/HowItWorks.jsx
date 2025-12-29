import React from "react";
import Card from "../../components/common/Card";
import { AccordionItem } from "../../components/common/Accordion";
import { useLanguage } from "../../context/LanguageContext";

function HowItWorks() {
  const { t, isRTL } = useLanguage();

  const buyerSteps = [t("buyerStep1"), t("buyerStep2"), t("buyerStep3"), t("buyerStep4")];
  const companySteps = [t("companyStep1"), t("companyStep2"), t("companyStep3"), t("companyStep4")];

  const Steps = ({ items }) => (
    <ol className="space-y-3">
      {items.map((s, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <span className="shrink-0 w-7 h-7 rounded-full bg-neutral-950 text-white text-xs font-bold inline-flex items-center justify-center">
            {idx + 1}
          </span>
          <p className="text-sm text-neutral-700 leading-relaxed">{s}</p>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="space-y-4 md:space-y-6">
      <Card className="p-5 md:p-8">
        <div className={`space-y-3 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("howTitle")}</h1>
          <p className="text-sm md:text-base text-neutral-700 leading-relaxed">{t("howSubtitle")}</p>
        </div>
      </Card>

      <Card className="p-5">
        <div className="space-y-3">
          <AccordionItem title={t("howBuyerTitle")}>
            <div className="mt-2">
              <Steps items={buyerSteps} />
              <div className="mt-4 border border-neutral-200 rounded-2xl p-4 bg-white/70">
                <p className="text-xs font-semibold text-neutral-950 mb-1">{t("buyerNoteTitle")}</p>
                <p className="text-sm text-neutral-700 leading-relaxed">{t("buyerNoteBody")}</p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title={t("howCompanyTitle")}>
            <div className="mt-2">
              <Steps items={companySteps} />
              <div className="mt-4 border border-neutral-200 rounded-2xl p-4 bg-white/70">
                <p className="text-xs font-semibold text-neutral-950 mb-1">{t("companyNoteTitle")}</p>
                <p className="text-sm text-neutral-700 leading-relaxed">{t("companyNoteBody")}</p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title={t("howDeliveryTitle")}>
            <div className="text-sm text-neutral-700 leading-relaxed mt-2 space-y-2">
              <p>{t("howDeliveryP1")}</p>
              <p>{t("howDeliveryP2")}</p>
            </div>
          </AccordionItem>
        </div>
      </Card>
    </div>
  );
}

export default HowItWorks;
