import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, Heart, Upload } from "lucide-react";

interface Photo {
  id: number;
  src: string;
  caption: string;
  span: string;
}

export function GallerySection() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotos((prev) => [
        ...prev,
        {
          id: Date.now(),
          src: url,
          caption: "A new memory",
          span: "row-span-1",
        },
      ]);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <section
      id="gallery"
      className="relative w-full py-32 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0d001f 0%, #180030 50%, #0d001f 100%)",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          top: "40%",
          right: "-10%",
          background: "radial-gradient(circle, rgba(236,72,153,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div
            className="h-px flex-1 max-w-24"
            style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.5))" }}
          />
          <span style={{ fontSize: 20 }}>🌸</span>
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
          Our Gallery
        </h2>
        <p
          style={{
            fontFamily: "Dancing Script, cursive",
            fontSize: "1.2rem",
            color: "rgba(255,200,220,0.7)",
          }}
        >
          Frozen moments, eternal memories
        </p>
      </motion.div>

      {/* Photo Grid */}
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[220px]">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`relative overflow-hidden cursor-pointer group ${index === 1 ? "row-span-2" : ""
                }`}
              style={{
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightbox(photo)}
            >
              <motion.img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-end justify-between p-4"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(10,0,40,0.85) 0%, rgba(40,0,60,0.4) 50%, transparent 100%)",
                }}
              >
                <p
                  style={{
                    fontFamily: "Dancing Script, cursive",
                    fontSize: "1.05rem",
                    color: "rgba(255,220,235,0.95)",
                  }}
                >
                  {photo.caption}
                </p>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileHover={{ scale: 1.2 }}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  <ZoomIn size={14} className="text-white" />
                </motion.div>
              </div>

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{
                  boxShadow: "inset 0 0 30px rgba(236,72,153,0.15), 0 0 40px rgba(236,72,153,0.1)",
                  borderRadius: 20,
                  border: "1px solid rgba(236,72,153,0.3)",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Add Photo Button below gallery grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            style={{ display: "none" }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="group relative px-6 py-3 rounded-full flex items-center gap-3 text-white overflow-hidden cursor-pointer"
            style={{
              background: "rgba(236,72,153,0.15)",
              border: "1px solid rgba(236,72,153,0.3)",
              boxShadow: "0 8px 32px rgba(236,72,153,0.15)",
            }}
          >
            <div className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(90deg, rgba(236,72,153,0.2) 0%, rgba(167,139,250,0.2) 100%)"
              }}
            />
            <Upload size={18} className="text-pink-300 relative z-10" />
            <span className="font-medium tracking-wide relative z-10" style={{ fontFamily: "Inter, sans-serif" }}>Add a New Memory</span>
          </button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.9)" }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-3xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 60px rgba(236,72,153,0.15)",
              }}
            >
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="w-full object-cover"
                style={{ maxHeight: "75vh" }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(10,0,30,0.9) 0%, transparent 100%)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="flex items-center gap-2">
                  <Heart size={16} className="fill-pink-400 text-pink-400" />
                  <p
                    style={{
                      fontFamily: "Dancing Script, cursive",
                      fontSize: "1.3rem",
                      color: "rgba(255,220,235,0.95)",
                    }}
                  >
                    {lightbox.caption}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <X size={16} className="text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
