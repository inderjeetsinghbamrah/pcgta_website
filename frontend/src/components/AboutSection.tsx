import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, BookOpen, Shield, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Member Teachers" },
  { icon: BookOpen, value: "50+", label: "Polytechnics" },
  { icon: Shield, value: "30+", label: "Years of Service" },
  { icon: Award, value: "100+", label: "Achievements" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
      <section id="about" className="section-padding bg-background" ref={ref}>
        <div className="container mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm tracking-widest uppercase">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-4">
              About the Association
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-muted-foreground leading-relaxed mb-6 text-base md:text-lg">
                The Government Polytechnic Teachers Gazetted Association (GPTGA) Punjab is a
                registered body committed to safeguarding the professional interests and welfare
                of gazetted teaching staff serving in government polytechnics across the state of Punjab.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base md:text-lg">
                Our association works tirelessly to ensure that our members receive fair treatment,
                proper career advancement opportunities, and a dignified working environment. We actively
                engage with the government and policy-makers to advocate for policies that uplift
                technical education standards.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Beyond teacher welfare, we are deeply invested in the quality of technical education
                imparted to students. We believe that empowered teachers create empowered students,
                and our efforts contribute to building a skilled workforce for Punjab's future.
              </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                  <div
                      key={stat.label}
                      className="glass-card p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <stat.icon className="mx-auto mb-3 text-gold" size={28} />
                    <div className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm md:text-base text-muted-foreground mt-1">{stat.label}</div>
                  </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
  );
};

export default AboutSection;
