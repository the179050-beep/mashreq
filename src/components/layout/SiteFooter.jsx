import React from "react";
import { Shield } from "lucide-react";

const LOGO_URL = "https://media.base44.com/images/public/6a1de993e35c5598194e5ee2/2ba8837bd_1f4390be-e095-43c9-af46-9b5641f33bac-removebg-preview.png";

export default function SiteFooter() {
  return (
    <footer className="bg-primary text-white" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
              <img src={LOGO_URL} alt="Mashreq" className="h-9 w-auto object-contain" />
            </div>
            <div>
              <h4 className="font-bold text-lg">بنك المشرق</h4>
              <p className="text-white/70 text-sm">Mashreq Bank</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Shield className="w-4 h-4" />
            <span>محمي بأعلى معايير الأمان المصرفية</span>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-white/50 text-xs">
          © 2026 Mashreq Bank — جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}