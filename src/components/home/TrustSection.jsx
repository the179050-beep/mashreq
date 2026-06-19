import React from "react";
import { Shield, Zap, Award, CheckCircle2 } from "lucide-react";

const items = [
  { icon: Shield, title: "حماية بنكية متقدمة", desc: "تشفير من الدرجة المصرفية لجميع بياناتك ومعاملاتك على مدار الساعة." },
  { icon: Zap, title: "تجربة فائقة السرعة", desc: "تنفيذ معاملاتك في ثوانٍ مع واجهة استخدام سهلة وحديثة." },
  { icon: Award, title: "عروض حصرية", desc: "هدايا وعروض محدودة لعملاء CIB المميزين فقط." },
  { icon: CheckCircle2, title: "دعم 24/7", desc: "فريق دعم متخصص متاح دائماً للإجابة عن استفساراتك." },
];

export default function TrustSection() {
  return (
    <section className="bg-secondary/40 py-20 px-4 relative" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm text-primary font-bold text-sm mb-4 border border-primary/10">
            <Award className="w-4 h-4" />
            لماذا تختارنا
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            ثقة لا تتزعزع
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-3">
            أكثر من <span className="text-primary font-bold">50 عاماً</span> من الخبرة في تقديم أفضل الخدمات المصرفية في المنطقة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <div key={i} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-border/40 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 h-full">
                <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-white mb-4 shadow-md shadow-primary/20 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{it.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}