import React from "react";
import { useNavigate } from "react-router-dom";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import TopBanner from "@/components/home/TopBanner";
import StatsBar from "@/components/home/StatsBar";
import ServicesSection from "@/components/home/ServicesSection";
import TrustSection from "@/components/home/TrustSection";
import CtaBanner from "@/components/home/CtaBanner";

export default function Home() {
  const navigate = useNavigate();
  const goToLogin = () => navigate("/cib-login");
  const goToWatches = () => navigate("/watches");

  return (
    <div dir="rtl" className="bg-background min-h-screen overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <style>{`
        @keyframes floatA { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(2deg); } }
        @keyframes floatB { 0%, 100% { transform: translateY(0) rotate(0deg) scale(1); } 50% { transform: translateY(-15px) rotate(-2deg) scale(1.05); } }
        @keyframes pulseRing { 0% { transform: scale(0.95); opacity: 0.7; } 70% { transform: scale(1.4); opacity: 0; } 100% { transform: scale(1.4); opacity: 0; } }
      `}</style>
      <SiteNav onLogin={goToLogin} />
      <TopBanner onLogin={goToLogin} onWatches={goToWatches} />
      <StatsBar />
      <ServicesSection onCta={goToLogin} onWatchCta={goToWatches} />
      <TrustSection />
      <CtaBanner onCta={goToLogin} />
      <SiteFooter />
    </div>
  );
}