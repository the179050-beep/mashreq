import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Gift, Award, Lock, Shield, Palette, ShoppingCart, ChevronLeft, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";

const watches = [
  { name: "ساعة اورورا البنفسجي", description: "ألوان لافتة وعصرية تجعلك محط الأنظار — مثالية لمن يبحث عن التميّز.", color: "بنفسجي", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/d1f281814_cibbankdash-elkqgt66_manus_space_watch-purple_fe9e6a0d_7ac2a8af.jpg" },
  { name: "ساعة اورورا ابيض", description: "تصميم أنيق وفخيم بلون أبيض نقي — تضفي لمسة عصرية مميزة على مظهرك.", color: "أبيض", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/3e5baac85_cibbankdash-elkqgt66_manus_space_watch-white_9d72ac02_09c75fd0.jpg" },
  { name: "ساعة اورورا اخضر", description: "تصميم ناعم بلون هادئ يعكس الأناقة والبساطة — مثالية للإطلالات اليومية.", color: "أخضر", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/dabfd5203_cibbankdash-elkqgt66_manus_space_watch-green_22679453_95bc43bd.jpg" },
  { name: "ساعة اورورا المريخي", description: "لون دافئ وناعم يعكس الرقي والأناقة — اختيارك المثالي لكل مناسبة.", color: "روز جولد", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/c92f1b8e3_cibbankdash-elkqgt66_manus_space_watch-rosegold_d9498af6_d07ac97b.jpg" },
  { name: "ساعة اورورا اسود", description: "أناقة كلاسيكية بلمسة فاخرة — تجمع بين الفخامة والأداء في تصميم عصري.", color: "أسود", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/706d6e274_cibbankdash-elkqgt66_manus_space_watch-black_342908dd_0a863039.jpg" },
  { name: "ساعة اورورا البرتقالي", description: "لون دافئ وجذّاب يعكس الحيوية — اختيارك الأمثل لإطلالة مشرقة.", color: "برتقالي", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/b9c6548ae_cibbankdash-elkqgt66_manus_space_watch-orange_e141c053_b4aef98a.jpg" },
  { name: "ساعة اورورا الذهبي", description: "لمسة ذهبية فاخرة تعكس الرقي والتميّز — ساعة تليق بذوقك الرفيع.", color: "ذهبي", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/e0a31cadd_cibbankdash-elkqgt66_manus_space_watch-gold_322d7cf1_b7c0a2b2.jpg" },
  { name: "ساعة اورورا الفضي", description: "تصميم فضي لامع يعكس الفخامة العصرية — اختيارك الأمثل للمناسبات الراقية.", color: "فضي", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/a69ae8340_cibbankdash-elkqgt66_manus_space_watch-silver_fd3b201d_b1402724.jpg" },
  { name: "ساعة اورورا الأزرق", description: "لون أزرق كلاسيكي يجمع بين الأناقة والثقة — مثالية لكل الأوقات.", color: "أزرق", image_url: "https://media.base44.com/images/public/69f967cf21df4410ea08a168/57041acb2_cibbankdash-elkqgt66_manus_space_watch-blue_d8e7dc43_f929a4df.jpg" },
];

export default function Watches() {
  const navigate = useNavigate();
  const goToLogin = () => navigate("/cib-login");

  return (
    <div dir="rtl" className="bg-background min-h-screen overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <style>{`
        @keyframes floatA { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-20px) scale(1.05); } }
        @keyframes floatB { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(20px) scale(0.95); } }
      `}</style>

      <SiteNav onLogin={goToLogin} />

      <section className="relative w-full overflow-hidden -mt-16 pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#0c5ea8] to-[#083b6d]" />
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/69f967cf21df4410ea08a168/0a9e07c38_cibbankdash-elkqgt66_manus_space_watches-banner_7ad5fb5b_4168b3d8.jpg"
            alt="الساعات الذكية"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8 }} className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 text-accent font-bold text-sm">
              <Gift className="w-4 h-4" />
              عرض حصري لعملاء Mashreq
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-xl tracking-tight leading-tight">
              مجموعة الساعات الذكية
              <span className="block text-accent mt-2">الحصرية</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 font-medium max-w-2xl mx-auto">
              اختر ساعتك المفضلة واحصل عليها <span className="text-accent font-bold">مجاناً</span>
            </p>
            <div className="flex items-center justify-center gap-2 pt-2 text-white/80 text-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>الكمية محدودة — لا تفوت الفرصة</span>
            </div>
          </motion.div>
        </div>

        <svg viewBox="0 0 1440 80" className="relative w-full h-12 sm:h-16" preserveAspectRatio="none">
          <path d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
        </svg>
      </section>

      <div className="relative z-20 -mt-4 mx-4">
        <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-xl border border-border/50 p-2">
          <div className="flex flex-wrap items-center justify-center divide-x divide-x-reverse divide-border/50">
            {[
              { icon: ShoppingCart, text: "عرض مجاني", highlight: "100%", color: "bg-amber-100 text-amber-600" },
              { icon: Shield, text: "ضمان", highlight: "24 شهر", color: "bg-blue-100 text-blue-600" },
              { icon: Palette, text: "ألوان متاحة", highlight: "9", color: "bg-emerald-100 text-emerald-600" },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="flex items-center gap-3 px-6 py-4 flex-1 justify-center min-w-[200px]">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full shadow-inner ${f.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-foreground font-semibold text-sm whitespace-nowrap">
                    {f.text} <span className="font-bold">{f.highlight}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="text-center mb-14 mt-16 px-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground font-bold text-sm mb-4">
          <Award className="w-4 h-4" />
          المجموعة الكاملة
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
          اختر اللون الذي يناسب أسلوبك
        </h2>
        <p className="text-muted-foreground text-base max-w-2xl mx-auto">
          9 ألوان عصرية، تصميم فاخر، وأداء استثنائي
        </p>
        <div className="flex items-center justify-center gap-1.5 mt-6">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <div className="w-3 h-1 bg-accent rounded-full" />
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>
      </div>

      <section className="bg-background pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {watches.map((watch, index) => (
              <Card key={index} onClick={goToLogin}
                className="border-border/40 hover:border-primary/30 overflow-hidden group hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 flex flex-col h-full rounded-3xl cursor-pointer relative">
                <div className="absolute top-4 left-4 z-20">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-white text-xs font-bold shadow-md">
                    <Gift className="w-3 h-3" />
                    مجاناً
                  </span>
                </div>

                <div className="relative pt-12 pb-6 px-6 flex items-center justify-center bg-gradient-to-br from-secondary/40 to-secondary/10 flex-grow overflow-hidden">
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-white text-primary hover:bg-white border border-primary/20 shadow-sm font-semibold">
                      {watch.color}
                    </Badge>
                  </div>
                  <img src={watch.image_url} alt={watch.name} loading="lazy"
                    className="w-48 h-48 sm:w-56 sm:h-56 object-contain group-hover:scale-110 group-hover:-rotate-2 transition-all duration-700 drop-shadow-2xl relative z-10"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </div>

                <div className="p-8 pt-6 text-center flex flex-col items-center flex-grow justify-end bg-card relative">
                  <h3 className="text-xl font-bold text-foreground mb-3">{watch.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-[280px] mx-auto min-h-[60px]">
                    {watch.description}
                  </p>
                  <button onClick={(e) => { e.stopPropagation(); goToLogin(); }}
                    className="w-full max-w-[220px] py-3 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 transition-all shadow-md">
                    اطلب الآن
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden">
          <div className="bg-gradient-to-l from-primary via-[#0c5ea8] to-[#083b6d] p-10 md:p-14 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,_white_1px,_transparent_1px)] bg-[length:24px_24px]" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right">
              <div className="space-y-2">
                <h3 className="text-2xl md:text-3xl font-extrabold leading-tight">اطلب ساعتك الآن قبل نفاذ الكمية</h3>
                <p className="text-white/85 max-w-xl">سجل دخولك واحجز ساعتك المجانية في خطوات بسيطة.</p>
              </div>
              <button onClick={goToLogin}
                className="shrink-0 inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-full font-bold shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all">
                <Lock className="w-4 h-4" />
                ابدأ الطلب
              </button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}