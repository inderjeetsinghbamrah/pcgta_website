import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, GraduationCap, Scale, HeartHandshake, Lightbulb, Building2 } from "lucide-react";

const objectives = [
  {
    icon: ShieldCheck,
    title: "Protect Teacher Rights",
    description: "Safeguarding service conditions, pay scales, and professional dignity of all gazetted polytechnic teachers.",
  },
  {
    icon: HeartHandshake,
    title: "Teacher Welfare",
    description: "Ensuring comprehensive welfare measures including health benefits, retirement support, and family security.",
  },
  {
    icon: GraduationCap,
    title: "Student Upliftment",
    description: "Fostering an environment that enhances the quality of technical education for students across Punjab.",
  },
  {
    icon: Scale,
    title: "Policy Advocacy",
    description: "Engaging with government bodies to influence policies beneficial to technical education and its stakeholders.",
  },
  {
    icon: Lightbulb,
    title: "Innovation in Education",
    description: "Promoting modern teaching methodologies, industry-aligned curricula, and skill-based learning approaches.",
  },
  {
    icon: Building2,
    title: "Infrastructure Development",
    description: "Advocating for better facilities, laboratories, and resources in government polytechnic institutions.",
  },
];

const ObjectivesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
      <section id="objectives" className="section-padding bg-muted/30" ref={ref}>
        <div className="container mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm tracking-widest uppercase">Our Mission</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-4">
              Key Objectives
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
                <motion.div
                    key={obj.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="glass-card p-6 md:p-8 group hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                    <obj.icon className="text-gold" size={24} />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{obj.title}</h3>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{obj.description}</p>
                </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
};

export default ObjectivesSection;
