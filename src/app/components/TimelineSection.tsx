import { useState } from "react";
import { motion } from "motion/react";
import { Heart, MapPin, Calendar, Edit2, Upload, Check } from "lucide-react";

const INITIAL_MEMORIES = [
  {
    id: 1,
    date: "The Day We Met",
    location: "A place I'll never forget",
    caption: "The moment our eyes met, time stood still. I knew then that you were going to change my life completely.",
    image: "/timeline/1.jpg",
    emoji: "🌅",
  },
  {
    id: 2,
    date: "Our First Date",
    location: "Under the golden lights",
    caption: "You wore that smile that made the whole restaurant disappear. It was just us, and the world felt perfect.",
    image: "https://images.unsplash.com/photo-1760669348847-6a53d9f7ec46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    emoji: "🕯️",
  },
  {
    id: 3,
    date: "When I Knew",
    location: "In the quiet moments",
    caption: "It was in the small things — the way you hold my hand, the warmth in your touch, that I knew you were home.",
    image: "https://images.unsplash.com/photo-1763713512977-08db380b8ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    emoji: "🌙",
  },
  {
    id: 4,
    date: "Our Adventure",
    location: "Under a million stars",
    caption: "Lying under the stars with you, I realized: the entire universe conspired to bring us together. And I'm so grateful.",
    image: "https://images.unsplash.com/photo-1505737169121-33571a7848b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    emoji: "⭐",
  },
];

const glassCard = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
  borderRadius: 24,
};

export function TimelineSection() {
  const [memories, setMemories] = useState(INITIAL_MEMORIES);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editCaption, setEditCaption] = useState("");

  const handleImageChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, image: url } : m)));
    }
  };

  const startEditing = (id: number, currentCaption: string) => {
    setEditingId(id);
    setEditCaption(currentCaption);
  };

  const saveEditing = (id: number) => {
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, caption: editCaption } : m)));
    setEditingId(null);
  };

  return (
    <section
      id="timeline"
      className="relative w-full py-32 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #060014 0%, #100028 30%, #1a0035 70%, #0d001f 100%)",
      }}
    >
      {/* Background glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 800,
          height: 800,
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-20 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div
            className="h-px flex-1 max-w-24"
            style={{ background: "linear-gradient(90deg, transparent, rgba(236,72,153,0.5))" }}
          />
          <Heart size={18} className="fill-pink-400 text-pink-400" />
          <div
            className="h-px flex-1 max-w-24"
            style={{ background: "linear-gradient(270deg, transparent, rgba(236,72,153,0.5))" }}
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
          Our Story
        </h2>
        <p
          style={{
            fontFamily: "Dancing Script, cursive",
            fontSize: "1.2rem",
            color: "rgba(255,200,220,0.7)",
          }}
        >
          Every chapter, a treasure. Every moment, a gift.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto z-10">
        {/* Center line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block origin-top"
          style={{
            background:
              "linear-gradient(180deg, rgba(236,72,153,0.6) 0%, rgba(167,139,250,0.6) 50%, rgba(236,72,153,0.3) 100%)",
            transform: "translateX(-50%)",
            boxShadow: "0 0 20px rgba(236,72,153,0.3)",
          }}
        />

        <div className="space-y-16 md:space-y-24">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true, margin: "-80px" }}
              className={`relative flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8 md:gap-12`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center w-10 h-10 rounded-full z-20"
                style={{
                  background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
                  boxShadow: "0 0 25px rgba(236,72,153,0.6), 0 0 50px rgba(236,72,153,0.2)",
                }}
              >
                <span style={{ fontSize: 18 }}>{memory.emoji}</span>
              </motion.div>

              {/* Card */}
              <div className="flex-1 w-full md:max-w-[44%]">
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    boxShadow:
                      "0 16px 60px rgba(0,0,0,0.5), 0 0 40px rgba(236,72,153,0.15), inset 0 1px 0 rgba(255,255,255,0.15)",
                  }}
                  transition={{ duration: 0.3 }}
                  style={glassCard}
                  className="overflow-hidden group/card relative"
                >
                  {/* Image Container with Hover to Change Image */}
                  <div className="relative h-52 overflow-hidden group/img">
                    <motion.img
                      src={memory.image}
                      alt={memory.date}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(0deg, rgba(10,0,30,0.7) 0%, transparent 50%)",
                      }}
                    />

                    {/* Add Photo Button Overlay inside image */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                      <label className="cursor-pointer px-4 py-2 rounded-full flex items-center gap-2 text-white border border-white/40 transition-colors"
                        style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(4px)" }}
                      >
                        <Upload size={16} />
                        <span className="text-sm font-medium tracking-wide">Change Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageChange(memory.id, e)}
                        />
                      </label>
                    </div>

                    {/* Emoji badge */}
                    <div
                      className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center z-10"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        fontSize: 18,
                      }}
                    >
                      {memory.emoji}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 relative">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar size={13} style={{ color: "rgba(236,72,153,0.8)" }} />
                      <span
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "0.7rem",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: "rgba(236,72,153,0.8)",
                        }}
                      >
                        {memory.date}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin size={12} style={{ color: "rgba(167,139,250,0.7)" }} />
                        <span
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: "0.75rem",
                            color: "rgba(200,180,255,0.7)",
                          }}
                        >
                          {memory.location}
                        </span>
                      </div>

                      {/* Edit Text Button */}
                      {editingId !== memory.id && (
                        <button
                          onClick={() => startEditing(memory.id, memory.caption)}
                          className="opacity-0 group-hover/card:opacity-100 transition-opacity text-pink-400 hover:text-white bg-pink-500/10 hover:bg-pink-500/30 p-1.5 rounded-full"
                          title="Edit Caption"
                        >
                          <Edit2 size={14} />
                        </button>
                      )}
                    </div>

                    {/* Editable / Viewable Caption */}
                    {editingId === memory.id ? (
                      <div className="relative mt-2">
                        <textarea
                          value={editCaption}
                          onChange={(e) => setEditCaption(e.target.value)}
                          className="w-full bg-black/40 text-white p-3 rounded-lg border border-pink-500/40 focus:outline-none focus:border-pink-500/80"
                          style={{
                            fontFamily: "Dancing Script, cursive",
                            fontSize: "1.15rem",
                            lineHeight: 1.7,
                            minHeight: "100px",
                            resize: "vertical"
                          }}
                          autoFocus
                        />
                        <button
                          onClick={() => saveEditing(memory.id)}
                          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-pink-500 text-white hover:bg-pink-600 flex items-center justify-center transition-colors shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                        >
                          <Check size={16} />
                        </button>
                      </div>
                    ) : (
                      <p
                        style={{
                          fontFamily: "Dancing Script, cursive",
                          fontSize: "1.15rem",
                          color: "rgba(255,230,240,0.85)",
                          lineHeight: 1.7,
                        }}
                      >
                        {memory.caption}
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Spacer for the other side */}
              <div className="flex-1 max-w-[44%] hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
