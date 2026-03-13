import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, ArrowRight } from "lucide-react";

const newsItems = [
  {
    date: "March 5, 2026",
    title: "Annual General Meeting 2026 Announced",
    excerpt: "The AGM will be held at Government Polytechnic, Chandigarh. All members are requested to attend.",
    category: "Meeting",
  },
  {
    date: "February 20, 2026",
    title: "Pay Revision Committee Recommendations Submitted",
    excerpt: "GPTGA has submitted comprehensive recommendations to the State Pay Revision Committee for polytechnic teachers.",
    category: "Advocacy",
  },
  {
    date: "February 10, 2026",
    title: "Workshop on NEP 2020 Implementation",
    excerpt: "A two-day workshop was conducted to discuss the implementation of National Education Policy in polytechnics.",
    category: "Event",
  },
  {
    date: "January 25, 2026",
    title: "New Executive Committee Elected",
    excerpt: "The association has elected its new executive committee for the term 2026-2028 with unanimous support.",
    category: "Organisation",
  },
];

const NewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
      <section id="news" className="section-padding bg-background" ref={ref}>
        <div className="container mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm tracking-widest uppercase">Stay Updated</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-4">
              Latest News & Announcements
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {newsItems.map((item, i) => (
                <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="glass-card p-6 group hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                <span className="text-xs md:text-sm font-semibold px-2.5 py-1 rounded-full bg-gold/10 text-gold">
                  {item.category}
                </span>
                    <span className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground">
                  <Calendar size={14} />
                      {item.date}
                </span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3">{item.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-gold group-hover:gap-2 transition-all">
                Read More <ArrowRight size={14} />
              </span>
                </motion.article>
            ))}
          </div>
        </div>
      </section>
  );
};

export default NewsSection;
