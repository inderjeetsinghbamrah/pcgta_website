import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Download, ExternalLink } from "lucide-react";

const documents = [
  { title: "Association Constitution", date: "Updated Jan 2026", type: "PDF" },
  { title: "Annual Report 2025-26", date: "Published Feb 2026", type: "PDF" },
  { title: "Pay Revision Memorandum", date: "Submitted Dec 2025", type: "PDF" },
  { title: "NEP 2020 Guidelines for Polytechnics", date: "Received Nov 2025", type: "PDF" },
  { title: "Meeting Minutes - Executive Committee", date: "March 2026", type: "DOC" },
  { title: "Membership Application Form", date: "Current", type: "PDF" },
];

const DocumentsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
      <section id="documents" className="section-padding bg-background" ref={ref}>
        <div className="container mx-auto">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm tracking-widest uppercase">Resources</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-4">
              Important Documents
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {documents.map((doc, i) => (
                <motion.div
                    key={doc.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="glass-card p-4 md:p-5 flex items-center gap-4 group hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                    <FileText className="text-gold" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-sm md:text-base truncate group-hover:text-primary transition-colors">
                      {doc.title}
                    </h4>
                    <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                      {doc.date} • {doc.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                      <Download size={16} />
                    </button>
                    <button className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </motion.div>
            ))}
          </div>
          <p className="text-center text-sm md:text-base text-muted-foreground mt-8">
            Documents are maintained and updated by the association admin.
          </p>
        </div>
      </section>
  );
};

export default DocumentsSection;
