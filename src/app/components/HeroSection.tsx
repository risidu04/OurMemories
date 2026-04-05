import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Heart, ChevronDown, Sparkles } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1699726256380-d1e393507b4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920";

const HEARTS_DATA = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + (i * 5.5) % 90}%`,
  size: 12 + (i % 5) * 5,
  duration: 9 + (i % 6) * 2.5,
  delay: (i * 0.7) % 6,
  opacity: 0.15 + (i % 5) * 0.07,
}));

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToNext = () => {
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ height: "100svh", minHeight: 600 }}
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0 scale-110" style={{ y: bgY }}>
        <img
          src={HERO_IMAGE}
          alt="romantic background"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(5,0,20,0.82) 0%, rgba(40,0,60,0.65) 40%, rgba(80,10,50,0.75) 70%, rgba(5,0,25,0.9) 100%)",
          }}
        />
      </motion.div>

      {/* Ambient glow blobs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          top: "10%",
          left: "5%",
          background: "radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          bottom: "10%",
          right: "5%",
          background: "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Floating hearts */}
      {HEARTS_DATA.map((h) => (
        <motion.span
          key={h.id}
          className="absolute select-none pointer-events-none"
          style={{ left: h.left, bottom: "-5%", fontSize: h.size, opacity: h.opacity }}
          animate={{ y: [0, -1400], opacity: [h.opacity, 0] }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            repeatDelay: 3 + (h.id % 5),
            ease: "easeOut",
          }}
        >
          {h.id % 3 === 0 ? "💕" : h.id % 3 === 1 ? "🌸" : "✨"}
        </motion.span>
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{ y: textY, opacity }}
      >
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div
            className="flex items-center gap-2 px-5 py-2 rounded-full"
            style={{
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.15)",
              boxShadow: "0 4px 20px rgba(236,72,153,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <Sparkles size={14} className="text-pink-300" />
            <span
              style={{
                fontFamily: "Dancing Script, cursive",
                color: "rgba(255,200,220,0.95)",
                fontSize: "1.05rem",
              }}
            >
              A message just for you
            </span>
            <Sparkles size={14} className="text-purple-300" />
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-white mb-6"
          style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(3.5rem, 10vw, 7.5rem)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            textShadow: "0 0 60px rgba(236,72,153,0.4), 0 2px 20px rgba(0,0,0,0.5)",
          }}
        >
          For My Love ❤️
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mb-10 mx-auto max-w-xl"
          style={{
            fontFamily: "Dancing Script, cursive",
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            color: "rgba(255, 220, 235, 0.88)",
            lineHeight: 1.8,
          }}
        >
          In every heartbeat, in every breath, in every moment —<br />
          it has always been you, and it will always be you.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          whileHover={{
            scale: 1.06,
            boxShadow: "0 0 50px rgba(236,72,153,0.6), 0 0 80px rgba(167,139,250,0.3)",
          }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToNext}
          className="relative inline-flex items-center gap-3 px-10 py-4 rounded-full text-white cursor-pointer"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "1rem",
            letterSpacing: "0.08em",
            background:
              "linear-gradient(135deg, rgba(236,72,153,0.3) 0%, rgba(167,139,250,0.25) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.25)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2), 0 0 20px rgba(236,72,153,0.2)",
          }}
        >
          <Heart size={18} className="fill-pink-400 text-pink-400" />
          Start the Journey
          <Heart size={18} className="fill-purple-400 text-purple-400" />
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        onClick={scrollToNext}
        style={{ color: "rgba(255,255,255,0.4)" }}
      >
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          scroll
        </span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
