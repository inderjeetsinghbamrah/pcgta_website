import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import toast from "react-hot-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Your message has been received. We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
      <section id="contact" className="section-padding bg-muted/30" ref={ref}>
        <div className="container mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm tracking-widest uppercase">Reach Out</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-4">
              Contact Us
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-2 space-y-6"
            >
              <div className="glass-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="text-gold" size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-base">Office Address</h4>
                  <p className="text-sm md:text-base text-muted-foreground mt-1 leading-relaxed">
                    Government Polytechnic Campus,<br />
                    Sector 26, Chandigarh,<br />
                    Punjab, India - 160019
                  </p>
                </div>
              </div>
              <div className="glass-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="text-gold" size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-base">Phone</h4>
                  <p className="text-sm md:text-base text-muted-foreground mt-1">+91 172 2XXX XXX</p>
                </div>
              </div>
              <div className="glass-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="text-gold" size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-base">Email</h4>
                  <p className="text-sm md:text-base text-muted-foreground mt-1">info@gptga-punjab.org</p>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.form
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                onSubmit={handleSubmit}
                className="lg:col-span-3 glass-card p-6 md:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm md:text-base font-medium text-foreground mb-1.5 block">Name</label>
                  <input
                      type="text"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-md bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition"
                      placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm md:text-base font-medium text-foreground mb-1.5 block">Email</label>
                  <input
                      type="email"
                      required
                      maxLength={255}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-md bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition"
                      placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm md:text-base font-medium text-foreground mb-1.5 block">Subject</label>
                <input
                    type="text"
                    required
                    maxLength={200}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-md bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition"
                    placeholder="Subject of your message"
                />
              </div>
              <div>
                <label className="text-sm md:text-base font-medium text-foreground mb-1.5 block">Message</label>
                <textarea
                    required
                    maxLength={1000}
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-md bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition resize-none"
                    placeholder="Your message..."
                />
              </div>
              <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-md hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </section>
  );
};

export default ContactSection;
