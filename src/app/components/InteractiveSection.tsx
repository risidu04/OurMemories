import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

interface ExplodingHeart {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  emoji: string;
  color: string;
  rotation: number;
}

const HEART_EMOJIS = ["❤️", "💕", "💖", "💗", "💝", "🌸", "✨", "💫", "🩷", "💜"];
const COLORS = ["#ec4899", "#f43f5e", "#a855f7", "#c084fc", "#fb7185", "#f9a8d4", "#e879f9"];

function generateHearts(count: number, cx: number, cy: number): ExplodingHeart[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const speed = 80 + Math.random() * 200;
    return {
      id: i,
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 60,
      size: 16 + Math.random() * 28,
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 360,
    };
  });
}

const LOVE_MESSAGES = [
  "To the moon and back — infinitely! 🌙",
  "More than all the stars in the universe ✨",
  "So much it fills every moment ❤️",
  "Deeper than any ocean, higher than any sky 💫",
  "More than words could ever say 💕",
  "Enough to fill a thousand lifetimes 🌸",
];

export function InteractiveSection() {
  const [hearts, setHearts] = useState<ExplodingHeart[]>([]);
  const [clickCount, setClickCount] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    if (!buttonRef.current || !containerRef.current) return;

    const btnRect = buttonRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const cx = btnRect.left + btnRect.width / 2 - containerRect.left;
    const cy = btnRect.top + btnRect.height / 2 - containerRect.top;

    const newHearts = generateHearts(30, cx, cy);
    setHearts(newHearts);
    setClickCount((c) => c + 1);
    setMessage(LOVE_MESSAGES[Math.floor(Math.random() * LOVE_MESSAGES.length)]);

    setTimeout(() => {
      setHearts([]);
    }, 3000);
  };

  return (
    <section
      id="interactive"
      className="relative w-full py-32 px-4 overflow-hidden flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #120020 0%, #1e0035 50%, #12001e 100%)",
        minHeight: "80vh",
      }}
    >
      {/* Background glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Particles background */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            left: `${5 + (i * 4.7) % 90}%`,
            top: `${5 + (i * 5.3) % 90}%`,
            background: i % 2 === 0 ? "rgba(236,72,153,0.6)" : "rgba(167,139,250,0.6)",
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + (i % 4),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      <div ref={containerRef} className="relative z-10 text-center max-w-2xl w-full mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.5))" }}
            />
            <Sparkles size={18} className="text-purple-400" />
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: "linear-gradient(270deg, transparent, rgba(167,139,250,0.5))" }}
            />
          </div>
          <h2
            className="text-white mb-4"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2.2rem, 6vw, 4rem)",
              fontWeight: 300,
              letterSpacing: "-0.01em",
            }}
          >
            How Much I Love You?
          </h2>
          <p
            style={{
              fontFamily: "Dancing Script, cursive",
              fontSize: "1.15rem",
              color: "rgba(255,200,220,0.7)",
            }}
          >
            Press the button to find out...
          </p>
        </motion.div>

        {/* Counter */}
        <AnimatePresence mode="wait">
          {clickCount > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8"
            >
              <div
                className="inline-flex flex-col items-center gap-1 px-8 py-4 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  I love you
                </span>
                <motion.span
                  key={clickCount}
                  initial={{ scale: 1.4, color: "#ec4899" }}
                  animate={{ scale: 1, color: "#f9a8d4" }}
                  transition={{ duration: 0.4 }}
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "3.5rem",
                    fontWeight: 300,
                    lineHeight: 1,
                  }}
                >
                  {(clickCount * 1000000).toLocaleString()}×
                </motion.span>
                <span
                  style={{
                    fontFamily: "Dancing Script, cursive",
                    fontSize: "1rem",
                    color: "rgba(255,200,220,0.7)",
                  }}
                >
                  and counting...
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message */}
        <AnimatePresence mode="wait">
          {message && hearts.length > 0 && (
            <motion.div
              key={clickCount}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
              style={{
                fontFamily: "Dancing Script, cursive",
                fontSize: "1.5rem",
                color: "rgba(255,180,210,0.9)",
                textShadow: "0 0 20px rgba(236,72,153,0.4)",
              }}
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Button */}
        <motion.button
          ref={buttonRef}
          whileHover={{
            scale: 1.06,
            boxShadow:
              "0 0 60px rgba(236,72,153,0.7), 0 0 100px rgba(167,139,250,0.3), 0 0 20px rgba(236,72,153,0.5)",
          }}
          whileTap={{ scale: 0.94 }}
          onClick={handleClick}
          className="relative inline-flex items-center gap-3 px-10 py-5 rounded-full cursor-pointer"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "1.05rem",
            letterSpacing: "0.05em",
            color: "white",
            background:
              "linear-gradient(135deg, rgba(236,72,153,0.4) 0%, rgba(167,139,250,0.35) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.25)",
            boxShadow:
              "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2), 0 0 30px rgba(236,72,153,0.2)",
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <Heart size={20} className="fill-pink-400 text-pink-400" />
          </motion.span>
          Click to see how much I love you 💕
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.5 }}
          >
            <Heart size={20} className="fill-purple-400 text-purple-400" />
          </motion.span>
        </motion.button>

        {/* Exploding hearts */}
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.div
              key={`${heart.id}-${clickCount}`}
              className="absolute pointer-events-none select-none"
              style={{
                left: heart.x,
                top: heart.y,
                fontSize: heart.size,
                zIndex: 50,
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
              animate={{
                x: heart.vx,
                y: heart.vy + 150,
                opacity: 0,
                scale: [0, 1.2, 0.9, 0],
                rotate: heart.rotation,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, ease: [0.2, 0.8, 0.4, 1] }}
            >
              {heart.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
