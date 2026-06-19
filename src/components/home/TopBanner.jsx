import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Award } from "lucide-react";

const LOGO_URL = "https://media.base44.com/images/public/6a1de993e35c5598194e5ee2/2ba8837bd_1f4390be-e095-43c9-af46-9b5641f33bac-removebg-preview.png";

export default function TopBanner({ onLogin, onWatches }) {
  return (
    <section className="relative w-full overflow-hidden -mt-16 pt-16" dir="rtl">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#0c5ea8] to-[#083b6d]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)",
          backgroundSize: "32px 32px, 48px 48px",
        }}
      />

      <div className="absolute top-10 right-1/4 w-96 h-96 bg-accent/30 rounded-full blur-[110px] pointer-events-none" style={{ animation: "floatA 6s ease-in-out infinite" }} />
      <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-cyan-400/20 rounded-full blur-[80px] pointer-events-none" style={{ animation: "floatB 8s ease-in-out infinite" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mb-8"
        >
          <span className="absolute inset-0 rounded-full bg-white/30" style={{ animation: "pulseRing 2s ease-out infinite" }} />
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white shadow-2xl flex items-center justify-center ring-4 ring-white/30">
            <img src={LOGO_URL} alt="Mashreq" className="h-20 sm:h-24 w-auto object-contain" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-3 max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 text-accent font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            مرحباً بك في تجربة بنكية جديدة
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            بنك المشرق
            <span className="block text-accent mt-2">Mashreq Bank</span>
          </h1>
          <p className="text-white/85 text-lg sm:text-xl font-medium mt-4 max-w-2xl mx-auto">
            خدماتك المصرفية بين يديك — أمان، سرعة وثقة في كل معاملة
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
        >
          <a
            href="#services"
            className="inline-flex items-center gap-2 bg-white text-primary px-7 py-3 rounded-full font-bold shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            استكشف الخدمات
            <ArrowLeft className="w-4 h-4" />
          </a>
          <button
            onClick={onWatches}
            className="inline-flex items-center gap-2 bg-accent/90 text-white px-7 py-3 rounded-full font-bold shadow-xl hover:bg-accent hover:shadow-2xl hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            <Award className="w-4 h-4" />
            عرض الساعات الذكية
          </button>
        </motion.div>
      </div>

      <div className="relative">
        <svg viewBox="0 0 1440 80" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
          <path d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
}