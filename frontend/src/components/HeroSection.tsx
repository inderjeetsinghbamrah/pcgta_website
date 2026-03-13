import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
      <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover blur-[2px] brightness-[0.4] scale-105" />
          <div className="absolute inset-0 bg-[hsl(220,30%,12%)/0.88]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220,30%,10%)/0.5] via-transparent to-[hsl(220,30%,10%)/0.7]" />
        </div>

        <div className="relative z-10 container mx-auto text-center px-5 pt-20">
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block mb-6">
            <span className="px-4 py-1.5 text-xs md:text-sm font-semibold tracking-widest uppercase text-white/90 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm">
              Established for Excellence
            </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6 max-w-4xl mx-auto drop-shadow-lg">
              Polytechnic College Gazetted
              <span className="block mt-2 text-gradient-gold drop-shadow-none">Teachers' Association</span>
              <span className="block text-xl sm:text-2xl md:text-3xl font-normal mt-3 text-white/80">
              Punjab
            </span>
            </h1>
          </motion.div>

          <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
          >
            Dedicated to the welfare of polytechnic teachers, protecting their rights,
            and the overall upliftment of students & technical education across Punjab.
          </motion.p>

          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md sm:max-w-none mx-auto pb-24 sm:pb-0"
          >
            <button
                onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-accent text-accent-foreground font-semibold rounded-md hover:brightness-110 transition-all shadow-lg text-sm sm:text-base"
            >
              Learn More About Us
            </button>
            <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-white text-white font-semibold rounded-md hover:bg-white/10 transition-all text-sm sm:text-base"
            >
              Get In Touch
            </button>
          </motion.div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
                d="M0 40L60 36C120 32 240 24 360 28C480 32 600 48 720 52C840 56 960 48 1080 40C1200 32 1320 24 1380 20L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V40Z"
                className="fill-background"
            />
          </svg>
        </div>
      </section>
  );
};

export default HeroSection;
