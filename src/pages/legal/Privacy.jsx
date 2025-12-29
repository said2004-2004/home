import React from "react";
import Card from "../../components/common/Card";
import { AccordionItem } from "../../components/common/Accordion";
import { useLanguage } from "../../context/LanguageContext";

function Privacy() {
  const { t, lang, isRTL } = useLanguage();
  const isAr = lang === "ar";

  const sections = isAr
    ? [
        {
          title: "1) البيانات التي نجمعها",
          body: "معلومات الحساب (الاسم، الهاتف، البريد) ومستندات التحقق إن وُجدت، وبيانات الطلبات داخل المنصة.",
        },
        {
          title: "2) كيف نستخدم البيانات",
          body: "لتشغيل الخدمة والتحقق من الحسابات وتحسين تجربة الاستخدام ودعم العملاء.",
        },
        {
          title: "3) مشاركة البيانات",
          body: "قد نشارك بيانات الطلبات بين الطرفين (شركة/مشتري) لغرض تنفيذ الطلب فقط. لا نبيع بياناتك.",
        },
        {
          title: "4) الأمان والاحتفاظ",
          body: "نطبّق إجراءات حماية مناسبة. يمكن الاحتفاظ بالبيانات لفترة لازمة لتشغيل الخدمة والامتثال.",
        },
      ]
    : [
        {
          title: "1) Data we collect",
          body: "Account info (name, phone, email), verification documents (if provided), and order data within the platform.",
        },
        {
          title: "2) How we use data",
          body: "To operate the service, verify accounts, improve the experience, and provide support.",
        },
        {
          title: "3) Data sharing",
          body: "Order-related data may be shared between buyer and supplier to fulfill requests. We do not sell your data.",
        },
        {
          title: "4) Security & retention",
          body: "We apply reasonable security measures. Data may be retained as needed to operate the service and comply with requirements.",
        },
      ];

  return (
    <div className="space-y-4">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("privacyPolicy")}</h1>
          <p className="text-sm text-neutral-700">
            {isAr
              ? "هذه سياسة خصوصية مختصرة (تصميم أولي). يمكن تحديثها لاحقًا حسب متطلبات المنتج والقانون." 
              : "This is a short privacy policy (design-only). You can later update it for product and legal requirements."}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {sections.map((s) => (
            <AccordionItem key={s.title} title={s.title}>
              <p className="mt-2">{s.body}</p>
            </AccordionItem>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Privacy;
