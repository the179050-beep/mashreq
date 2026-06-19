import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LogIn } from "lucide-react";

const LOGO_URL = "https://media.base44.com/images/public/6a1de993e35c5598194e5ee2/2ba8837bd_1f4390be-e095-43c9-af46-9b5641f33bac-removebg-preview.png";

export default function SiteNav({ onLogin }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center ring-2 ring-primary/10">
            <img src={LOGO_URL} alt="Mashreq" className="h-8 w-auto object-contain" />
          </div>
          <span className={`font-extrabold text-lg hidden sm:block transition-colors ${scrolled ? "text-primary" : "text-white"}`}>
            بنك المشرق
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#services" className={`text-sm font-semibold transition-colors ${scrolled ? "text-foreground hover:text-primary" : "text-white/90 hover:text-white"}`}>
            الخدمات
          </a>
          <Link to="/watches" className={`text-sm font-semibold transition-colors ${scrolled ? "text-foreground hover:text-primary" : "text-white/90 hover:text-white"}`}>
            العروض
          </Link>
          <button
            onClick={onLogin}
            className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-accent/90 hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            <LogIn className="w-4 h-4" />
            تسجيل الدخول
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-lg px-4 py-4 space-y-3">
          <a href="#services" onClick={() => setMenuOpen(false)} className="block text-sm font-semibold text-foreground py-2">الخدمات</a>
          <Link to="/watches" onClick={() => setMenuOpen(false)} className="block text-sm font-semibold text-foreground py-2">العروض</Link>
          <button
            onClick={() => { setMenuOpen(false); onLogin(); }}
            className="w-full inline-flex items-center justify-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full text-sm font-bold"
          >
            <LogIn className="w-4 h-4" />
            تسجيل الدخول
          </button>
        </div>
      )}
    </nav>
  );
}