import React from "react";
import { AccordionItem } from "../../components/common/Accordion";
import Card from "../../components/common/Card";
import { useLanguage } from "../../context/LanguageContext";

function FAQ() {
  const { lang, isRTL, t } = useLanguage();
  const isAr = lang === "ar";

  const items = isAr
    ? [
        {
          q: "هل المنصة موجهة للأفراد؟",
          a: "لا. المنصة مخصصة لحسابات الأعمال فقط: شركات أدوية/موردين، ومشترين مثل صيدليات/مصحات/مختبرات/تجار.",
        },
        {
          q: "هل التسجيل مجاني؟",
          a: "نعم في المرحلة الحالية. قد تُضاف باقات للشركات لاحقًا (مثل مزايا تقارير أو إبراز).",
        },
        {
          q: "لماذا تطلبون مستندات؟",
          a: "لرفع مستوى الثقة وتقليل الحسابات الوهمية. مستندات الشركات إلزامية للتحقق، أما المشترون فقد تُطلب حسب نوع المنشأة.",
        },
        {
          q: "هل المنصة تبيع الأدوية مباشرة؟",
          a: "المنصة تنظّم الطلبات والتواصل وتوثّق السجل (طلبات/فواتير). البيع والتوريد يتم وفق اتفاق الأطراف.",
        },
        {
          q: "هل الأسعار موحدة؟",
          a: "لا. كل شركة تحدد أسعارها وتوفرها. المنصة تساعدك على مقارنة الخيارات بسرعة.",
        },
        {
          q: "كيف تتم عملية التوصيل؟",
          a: "التوصيل غالبًا يتم عبر الشركة/المورد أو حسب الاتفاق. ستظهر ملاحظات التوصيل في تفاصيل الطلب.",
        },
        {
          q: "هل يمكنني التعامل مع أكثر من شركة؟",
          a: "نعم. يمكنك طلب نفس الصنف من أكثر من شركة أو تقسيم الطلب حسب التوفر والسعر.",
        },
        {
          q: "كيف أحصل على دعم؟",
          a: "من صفحة تواصل معنا. يمكنك إرسال رسالة أو التواصل عبر الهاتف/واتساب (حسب ما سيتم تفعيله).",
        },
      ]
    : [
        {
          q: "Is this platform for individuals?",
          a: "No. It is built for business accounts only: suppliers and buyers such as pharmacies, clinics, labs, and traders.",
        },
        {
          q: "Is registration free?",
          a: "Yes for the current phase. Supplier plans may be added later (e.g., analytics or listing highlights).",
        },
        {
          q: "Why do you request documents?",
          a: "To improve trust and reduce fake accounts. Supplier documents are required for verification; buyers may be asked depending on business type.",
        },
        {
          q: "Do you sell medicines directly?",
          a: "The platform organizes requests, communication, and history (orders/invoices). Actual supply terms are handled by the parties.",
        },
        {
          q: "Are prices unified?",
          a: "No. Each supplier manages their own prices and availability. We help you compare quickly.",
        },
        {
          q: "How does delivery work?",
          a: "Delivery is typically handled by the supplier or by agreement. Delivery notes appear in the order details.",
        },
        {
          q: "Can I work with multiple suppliers?",
          a: "Yes. You can request the same item from multiple suppliers or split orders by price and availability.",
        },
        {
          q: "How can I get support?",
          a: "Use the Contact page. You can send a message or reach us by phone/WhatsApp (as enabled).",
        },
      ];

  return (
    <div className="space-y-4 md:space-y-6">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("faqTitle")}</h1>
          <p className="text-sm text-neutral-700">{t("faqSubtitle")}</p>
        </div>
      </Card>

      <Card className="p-5">
        <div className="space-y-3">
          {items.map((it) => (
            <AccordionItem key={it.q} title={it.q}>
              <p className="text-sm text-neutral-700 leading-relaxed mt-2">{it.a}</p>
            </AccordionItem>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default FAQ;
