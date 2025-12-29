import React from "react";
import Card from "../../components/common/Card";
import { AccordionItem } from "../../components/common/Accordion";
import { useLanguage } from "../../context/LanguageContext";

function Terms() {
  const { t, lang, isRTL } = useLanguage();
  const isAr = lang === "ar";

  const sections = isAr
    ? [
        {
          title: "1) نطاق الخدمة",
          body: "المنصة تُستخدم لتنظيم الطلبات والتواصل بين الشركات والمشترين. لا نضمن شروط البيع أو التوريد إلا إذا تم الاتفاق عليها بين الأطراف.",
        },
        {
          title: "2) الحسابات المسموح بها",
          body: "المنصة مخصصة لحسابات الأعمال فقط. قد يتم طلب مستندات للتحقق، ويمكن تعليق الحساب في حال عدم اكتمال التحقق أو إساءة الاستخدام.",
        },
        {
          title: "3) مسؤولية المستخدم",
          body: "يلتزم المستخدم بتقديم معلومات صحيحة واحترام القوانين المحلية وعدم استخدام المنصة لمنتجات غير مسموح بها.",
        },
        {
          title: "4) تعليق أو إنهاء الحساب",
          body: "نحتفظ بحق تعليق أو إنهاء الحساب عند مخالفة الشروط أو الاشتباه في نشاط غير قانوني.",
        },
      ]
    : [
        {
          title: "1) Service scope",
          body: "The platform helps organize orders and communication between suppliers and buyers. Sales and delivery terms depend on the parties.",
        },
        {
          title: "2) Eligible accounts",
          body: "Business accounts only. Verification documents may be required, and accounts can be suspended if verification is incomplete or misuse is detected.",
        },
        {
          title: "3) User responsibility",
          body: "Users must provide accurate information, comply with local laws, and avoid listing prohibited products.",
        },
        {
          title: "4) Suspension/termination",
          body: "We may suspend or terminate accounts that violate these terms or show unlawful activity.",
        },
      ];

  return (
    <div className="space-y-4">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("termsOfUse")}</h1>
          <p className="text-sm text-neutral-700">
            {isAr
              ? "هذه صفحة شروط استخدام مختصرة (تصميم أولي). يمكن توسيعها لاحقًا بنص قانوني رسمي." 
              : "This is a short terms page (design-only). You can later replace it with a formal legal text."}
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

export default Terms;
