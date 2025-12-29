import React from "react";
import Card from "../../components/common/Card";
import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { t, isRTL } = useLanguage();

  const values = [t("value1"), t("value2"), t("value3"), t("value4")];

  return (
    <div className="space-y-4 md:space-y-6">
      <Card className="p-5 md:p-8">
        <div className={`space-y-3 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("aboutTitle")}</h1>
          <p className="text-sm md:text-base text-neutral-700 leading-relaxed">{t("aboutP1")}</p>
          <p className="text-sm md:text-base text-neutral-700 leading-relaxed">{t("aboutP2")}</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-5">
          <h2 className="text-sm font-bold text-neutral-950 mb-2">{t("missionTitle")}</h2>
          <p className="text-sm text-neutral-700 leading-relaxed">{t("missionBody")}</p>
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-bold text-neutral-950 mb-2">{t("visionTitle")}</h2>
          <p className="text-sm text-neutral-700 leading-relaxed">{t("visionBody")}</p>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="text-sm font-bold text-neutral-950 mb-3">{t("valuesTitle")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {values.map((v) => (
            <div key={v} className="border border-neutral-200 rounded-2xl p-4 bg-white/70">
              <p className="text-sm text-neutral-800 leading-relaxed">{v}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="text-sm font-bold text-neutral-950 mb-2">{t("whyNowTitle")}</h2>
        <div className="space-y-2">
          {[t("whyNow1"), t("whyNow2"), t("whyNow3")].map((x) => (
            <div key={x} className="border border-neutral-200 rounded-2xl p-4">
              <p className="text-sm text-neutral-700 leading-relaxed">{x}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default About;
