import { motion } from "motion/react";
import { Heart, Feather } from "lucide-react";

const LETTER_LINES = [
  "My dearest love,",
  "",
  "There are no words grand enough to describe what you mean to me. You are the quiet that calms my storms, the light that guides me home, and the laughter that makes every day worth living.",
  "",
  "With you, I have discovered what it truly means to feel safe — not from the world, but within it. Your presence is my favorite place to be. Your smile is the one thing that can unravel any bad day in an instant.",
  "",
  "I want you to know: every single version of you — the tired, the silly, the vulnerable — I love them all. I choose you, today, tomorrow, and in every life I'm given.",
  "",
  "You are not just the love of my life. You are the reason I believe in magic.",
  "",
  "Forever and always yours,",
  "With all my heart ❤️",
];

export function LoveLetterSection() {
  return (
    <section
      id="letter"
      className="relative w-full py-32 px-4 overflow-hidden flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #0d001f 0%, #1a0030 40%, #250040 70%, #120020 100%)",
        minHeight: "80vh",
      }}
    >
      {/* Background glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 400,
          height: 400,
          top: "20%",
          left: "10%",
          background: "radial-gradient(circle, rgba(167,139,250,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Floating decorative elements */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none text-pink-400 opacity-20 select-none"
          style={{
            left: `${10 + i * 15}%`,
            top: `${15 + (i % 3) * 25}%`,
            fontSize: 12 + (i % 3) * 6,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        >
          {["✿", "❀", "♡", "✦", "❋", "✾"][i]}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-3xl w-full mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: "linear-gradient(90deg, transparent, rgba(236,72,153,0.5))" }}
            />
            <Feather size={18} className="text-pink-400" />
            <div
              className="h-px flex-1 max-w-24"
              style={{ background: "linear-gradient(270deg, transparent, rgba(236,72,153,0.5))" }}
            />
          </div>
          <h2
            className="text-white mb-2"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2.2rem, 6vw, 4rem)",
              fontWeight: 300,
              letterSpacing: "-0.01em",
            }}
          >
            A Letter From My Heart
          </h2>
        </motion.div>

        {/* Glass letter card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative p-8 md:p-12"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow:
              "0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 40px rgba(236,72,153,0.08)",
            borderRadius: 32,
          }}
        >
          {/* Corner ornament */}
          <div
            className="absolute top-5 left-5 w-6 h-6 opacity-30"
            style={{
              borderTop: "1.5px solid rgba(236,72,153,0.8)",
              borderLeft: "1.5px solid rgba(236,72,153,0.8)",
              borderRadius: "4px 0 0 0",
            }}
          />
          <div
            className="absolute top-5 right-5 w-6 h-6 opacity-30"
            style={{
              borderTop: "1.5px solid rgba(236,72,153,0.8)",
              borderRight: "1.5px solid rgba(236,72,153,0.8)",
              borderRadius: "0 4px 0 0",
            }}
          />
          <div
            className="absolute bottom-5 left-5 w-6 h-6 opacity-30"
            style={{
              borderBottom: "1.5px solid rgba(236,72,153,0.8)",
              borderLeft: "1.5px solid rgba(236,72,153,0.8)",
              borderRadius: "0 0 0 4px",
            }}
          />
          <div
            className="absolute bottom-5 right-5 w-6 h-6 opacity-30"
            style={{
              borderBottom: "1.5px solid rgba(236,72,153,0.8)",
              borderRight: "1.5px solid rgba(236,72,153,0.8)",
              borderRadius: "0 0 4px 0",
            }}
          />

          {/* Letter content */}
          <div className="space-y-0">
            {LETTER_LINES.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                style={{
                  fontFamily: "Dancing Script, cursive",
                  fontSize:
                    index === 0
                      ? "1.5rem"
                      : index === LETTER_LINES.length - 1 ||
                        index === LETTER_LINES.length - 2
                      ? "1.25rem"
                      : "1.15rem",
                  color:
                    index === 0
                      ? "rgba(255,180,210,0.95)"
                      : index >= LETTER_LINES.length - 2
                      ? "rgba(255,180,210,0.9)"
                      : "rgba(255,230,240,0.8)",
                  lineHeight: line === "" ? "0.8" : "1.9",
                  marginBottom: line === "" ? "0.8rem" : 0,
                  fontWeight: index === 0 ? 600 : 400,
                }}
              >
                {line || "\u00A0"}
              </motion.p>
            ))}
          </div>

          {/* Heart seal at bottom */}
          <motion.div
            className="flex justify-center mt-8"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8, type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(236,72,153,0.3) 0%, rgba(167,139,250,0.3) 100%)",
                border: "1px solid rgba(236,72,153,0.4)",
                boxShadow: "0 0 20px rgba(236,72,153,0.3)",
              }}
            >
              <Heart size={22} className="fill-pink-400 text-pink-400" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
