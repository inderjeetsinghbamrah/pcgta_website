import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera } from "lucide-react";

const galleryPlaceholders = [
  { label: "Annual Conference 2025", span: "md:col-span-2 md:row-span-2" },
  { label: "Workshop Session", span: "" },
  { label: "Award Ceremony", span: "" },
  { label: "Team Meeting", span: "" },
  { label: "Campus Visit", span: "" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
      <section id="gallery" className="section-padding bg-muted/30" ref={ref}>
        <div className="container mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm tracking-widest uppercase">Memories</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-4">
              Photo Gallery
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-5xl mx-auto">
            {galleryPlaceholders.map((item, i) => (
                <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className={`${item.span} relative aspect-square bg-muted rounded-lg overflow-hidden group cursor-pointer`}
                >
                  <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center">
                    <Camera className="text-muted-foreground/40 mb-2" size={32} />
                    <span className="text-xs md:text-sm text-muted-foreground/60 text-center px-2">{item.label}</span>
                  </div>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                </motion.div>
            ))}
          </div>
          <p className="text-center text-sm md:text-base text-muted-foreground mt-8">
            Gallery images will be managed by admin through the dashboard.
          </p>
        </div>
      </section>
  );
};

export default GallerySection;
