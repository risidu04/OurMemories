import { useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 3,
  duration: 3 + Math.random() * 5,
  delay: Math.random() * 4,
  opacity: 0.2 + Math.random() * 0.6,
  color: i % 3 === 0 ? "#ec4899" : i % 3 === 1 ? "#a855f7" : "#f472b6",
}));

const FLOATING_HEARTS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: 5 + (i * 8.3) % 90,
  size: 14 + (i % 5) * 6,
  duration: 8 + (i % 5) * 3,
  delay: i * 0.9,
  emoji: i % 4 === 0 ? "💕" : i % 4 === 1 ? "✨" : i % 4 === 2 ? "🌸" : "💜",
}));

const GLOWING_WORDS = ["I", "Love", "You", "Forever", "❤️"];

export function FinalSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string; life: number;
    }> = [];

    const addParticles = () => {
      for (let i = 0; i < 2; i++) {
        const colors = ["rgba(236,72,153", "rgba(167,139,250", "rgba(244,114,182"];
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 10,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -(0.3 + Math.random() * 0.8),
          size: 1 + Math.random() * 2.5,
          opacity: 0.6 + Math.random() * 0.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
        });
      }
    };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      addParticles();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.003;
        p.opacity = p.life * 0.7;

        if (p.life <= 0 || p.y < -10) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color},${p.opacity})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="final"
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{
        minHeight: "100svh",
        background: "linear-gradient(160deg, #050010 0%, #0d0025 30%, #150030 60%, #05000f 100%)",
      }}
    >
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.8 }}
      />

      {/* Static ambient particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          animate={{
            opacity: [0, p.opacity, 0],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating hearts */}
      {FLOATING_HEARTS.map((h) => (
        <motion.span
          key={h.id}
          className="absolute pointer-events-none select-none"
          style={{ left: `${h.x}%`, bottom: "-5%", fontSize: h.size }}
          animate={{ y: [0, -1500], opacity: [0.4, 0] }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            repeatDelay: 2 + (h.id % 4),
            ease: "easeOut",
          }}
        >
          {h.emoji}
        </motion.span>
      ))}

      {/* Big ambient glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 800,
          height: 800,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(236,72,153,0.12) 0%, rgba(167,139,250,0.08) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        {/* Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <div
            className="h-px flex-1 max-w-32"
            style={{ background: "linear-gradient(90deg, transparent, rgba(236,72,153,0.6))" }}
          />
          <div className="flex items-center gap-2">
            <Heart size={14} className="fill-pink-400 text-pink-400" />
            <span
              style={{
                fontFamily: "Dancing Script, cursive",
                fontSize: "1.1rem",
                color: "rgba(255,200,220,0.7)",
              }}
            >
              Now and always
            </span>
            <Heart size={14} className="fill-pink-400 text-pink-400" />
          </div>
          <div
            className="h-px flex-1 max-w-32"
            style={{ background: "linear-gradient(270deg, transparent, rgba(236,72,153,0.6))" }}
          />
        </motion.div>

        {/* Animated glowing words */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-10"
          style={{ maxWidth: 900, margin: "0 auto 2.5rem" }}
        >
          {GLOWING_WORDS.map((word, i) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, y: 40, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                type: "spring",
                stiffness: 80,
              }}
              viewport={{ once: true }}
            >
              <motion.span
                animate={{
                  textShadow: [
                    `0 0 20px rgba(236,72,153,0.4), 0 0 60px rgba(236,72,153,0.2)`,
                    `0 0 40px rgba(236,72,153,0.9), 0 0 80px rgba(167,139,250,0.5), 0 0 120px rgba(236,72,153,0.2)`,
                    `0 0 20px rgba(236,72,153,0.4), 0 0 60px rgba(236,72,153,0.2)`,
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(3rem, 10vw, 7.5rem)",
                  fontWeight: 300,
                  color: "white",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  display: "inline-block",
                }}
              >
                {word}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          viewport={{ once: true }}
          className="mb-12 max-w-lg mx-auto"
          style={{
            fontFamily: "Dancing Script, cursive",
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            color: "rgba(255,200,220,0.75)",
            lineHeight: 1.8,
          }}
        >
          Today. Tomorrow. In every lifetime we're given. <br />
          You are my forever, my always, my everything. 💕
        </motion.p>

        {/* Glass signature card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.1, type: "spring", stiffness: 80 }}
          viewport={{ once: true }}
          className="inline-flex flex-col items-center gap-4 px-10 py-7 rounded-3xl mx-auto"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 16px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 60px rgba(236,72,153,0.08)",
          }}
        >
          {/* Pulsing heart */}
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(236,72,153,0.35) 0%, rgba(167,139,250,0.3) 100%)",
                border: "1px solid rgba(236,72,153,0.4)",
                boxShadow:
                  "0 0 30px rgba(236,72,153,0.4), 0 0 60px rgba(236,72,153,0.15)",
              }}
            >
              <Heart size={28} className="fill-pink-400 text-pink-400" />
            </div>
          </motion.div>

          <div className="text-center">
            <p
              style={{
                fontFamily: "Dancing Script, cursive",
                fontSize: "1.5rem",
                color: "rgba(255,200,220,0.9)",
                marginBottom: "0.25rem",
              }}
            >
              Made with infinite love
            </p>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              Just for you, always
            </p>
          </div>

          {/* Small hearts row */}
          <div className="flex items-center gap-2">
            {["💕", "💖", "💗", "💝", "💘"].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -5, 0], scale: [1, 1.1, 1] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
                style={{ fontSize: 18 }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}