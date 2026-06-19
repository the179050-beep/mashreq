import React from "react";
import { motion } from "framer-motion";
import { CreditCard, Wallet, Send, Watch, ArrowLeft, ChevronLeft } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: CreditCard,
    title: "بطاقات الائتمان",
    desc: "بطاقات ائتمانية بمزايا حصرية ومكافآت استثنائية لكل عملية شراء.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Wallet,
    title: "الحسابات المصرفية",
    desc: "حسابات توفير وجارية مرنة مع عوائد تنافسية وإدارة سهلة.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Send,
    title: "التحويلات الفورية",
    desc: "أرسل واستقبل الأموال محلياً ودولياً في ثوانٍ وبأقل الرسوم.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Watch,
    title: "عروض الساعات الذكية",
    desc: "احصل على ساعة ذكية فاخرة مجاناً مع حسابك الجديد.",
    color: "bg-amber-50 text-amber-600",
    isWatch: true,
  },
];

export default function ServicesSection({ onCta, onWatchCta }) {
  return (
    <section id="services" className="bg-background py-20 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-primary font-bold text-sm mb-4 border border-primary/10">
            <CreditCard className="w-4 h-4" />
            خدماتنا المصرفية
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            كل ما تحتاجه في مكان واحد
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-3">
            حلول مصرفية متكاملة تلبّي جميع احتياجاتك المالية بسهولة وأمان
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-6">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-accent rounded-full" />
            <div className="w-12 h-1 bg-primary rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card
                  onClick={() => svc.isWatch ? onWatchCta() : onCta()}
                  className="group cursor-pointer border-border/40 hover:border-primary/30 p-6 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-500 h-full flex flex-col"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${svc.color} mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{svc.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{svc.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                    <span>المزيد</span>
                    <ChevronLeft className="w-4 h-4" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}