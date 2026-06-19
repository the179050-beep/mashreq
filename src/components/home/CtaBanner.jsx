import React from "react";
import { Lock, ArrowLeft } from "lucide-react";

export default function CtaBanner({ onCta }) {
  return (
    <section className="px-4 py-16" dir="rtl">
      <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden">
        <div className="bg-gradient-to-l from-primary via-[#0c5ea8] to-[#083b6d] p-10 md:p-14 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,_white_1px,_transparent_1px)] bg-[length:24px_24px]" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right">
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl font-extrabold leading-tight">ابدأ رحلتك المصرفية الآن</h3>
              <p className="text-white/85 max-w-xl">سجّل دخولك واستمتع بخدمات بنكية متكاملة مع أعلى معايير الأمان.</p>
            </div>
            <button
              onClick={onCta}
              className="shrink-0 inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-full font-bold shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              <Lock className="w-4 h-4" />
              تسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}