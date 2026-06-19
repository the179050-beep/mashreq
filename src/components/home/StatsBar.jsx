import React from "react";
import { Shield, Star, Zap } from "lucide-react";

const stats = [
  { icon: Shield, text: "حماية", highlight: "100%" },
  { icon: Star, text: "مليون عميل", highlight: "+2" },
  { icon: Zap, text: "خدمة فورية", highlight: "24/7" },
];

export default function StatsBar() {
  return (
    <section className="bg-background py-10 px-4 relative z-20 border-b border-border shadow-sm" dir="rtl">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10 md:gap-24">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="flex items-center gap-4 group hover:scale-105 transition-transform duration-300">
              <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-secondary shadow-inner border border-border/50">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex flex-row-reverse items-baseline gap-1.5">
                <span className="text-foreground font-semibold text-lg">{stat.text}</span>
                <span className="text-primary font-bold text-xl">{stat.highlight}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}