import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Menu, X } from "lucide-react";
import { HeroSection } from "./components/HeroSection";
import { TimelineSection } from "./components/TimelineSection";
import { GallerySection } from "./components/GallerySection";
import { LoveLetterSection } from "./components/LoveLetterSection";
import { InteractiveSection } from "./components/InteractiveSection";
import { FinalSection } from "./components/FinalSection";

const NAV_ITEMS = [
  { label: "Our Story", href: "#timeline" },
  { label: "Gallery", href: "#gallery" },
  { label: "Letter", href: "#letter" },
  { label: "Love", href: "#interactive" },
  { label: "Forever", href: "#final" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4"
        style={{
          background: scrolled
            ? "rgba(5,0,20,0.8)"
            : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "none",
          transition: "all 0.4s ease",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart size={18} className="fill-pink-400 text-pink-400" />
          </motion.div>
          <span
            style={{
              fontFamily: "Dancing Script, cursive",
              fontSize: "1.2rem",
              color: "rgba(255,200,220,0.9)",
            }}
          >
            For My Love
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="px-4 py-2 rounded-full cursor-pointer transition-all duration-300"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.8rem",
                letterSpacing: "0.05em",
                color: "rgba(255,255,255,0.6)",
                background: "transparent",
                border: "none",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "rgba(255,200,220,0.95)";
                (e.target as HTMLElement).style.background = "rgba(255,255,255,0.07)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                (e.target as HTMLElement).style.background = "transparent";
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-full"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          {mobileOpen ? (
            <X size={16} className="text-white" />
          ) : (
            <Menu size={16} className="text-white" />
          )}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-4 right-4 z-40 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(10,0,30,0.92)",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
            }}
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => scrollTo(item.href)}
                className="w-full px-6 py-4 text-left flex items-center gap-3 cursor-pointer"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.9rem",
                  color: "rgba(255,220,235,0.85)",
                  background: "transparent",
                  border: "none",
                  borderBottom:
                    i < NAV_ITEMS.length - 1
                      ? "1px solid rgba(255,255,255,0.06)"
                      : "none",
                }}
              >
                <Heart size={12} className="fill-pink-400 text-pink-400 opacity-60" />
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <div
      className="w-full min-h-screen"
      style={{
        background: "#05000f",
        fontFamily: "Inter, sans-serif",
        scrollBehavior: "smooth",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; padding: 0; overflow-x: hidden; }
        button { outline: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #05000f; }
        ::-webkit-scrollbar-thumb { 
          background: linear-gradient(180deg, #ec4899, #8b5cf6); 
          border-radius: 4px; 
        }
      `}</style>

      <Navbar />

      {/* Sections */}
      <div id="hero">
        <HeroSection />
      </div>

      <TimelineSection />
      <GallerySection />
      <LoveLetterSection />
      <InteractiveSection />
      <FinalSection />
    </div>
  );
}
