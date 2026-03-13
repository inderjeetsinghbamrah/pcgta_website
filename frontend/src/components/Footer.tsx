import { Heart } from "lucide-react";

const Footer = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
      <footer className="bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-heading font-bold text-xl mb-3 text-white">PCGTA Punjab</h3>
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                Polytechnic College Gazetted Teachers' Association — working for teacher welfare,
                protecting rights, and advancing technical education in Punjab.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-base mb-3 uppercase tracking-wider text-white">Quick Links</h4>
              <div className="flex flex-col gap-2">
                {["#about", "#objectives", "#news", "#documents", "#contact"].map((href) => (
                    <button
                        key={href}
                        onClick={() => scrollTo(href)}
                        className="text-sm md:text-base text-white/85 hover:text-white transition-colors text-left capitalize"
                    >
                      {href.replace("#", "")}
                    </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-base mb-3 uppercase tracking-wider text-white">Contact</h4>
              <div className="text-sm md:text-base text-white/85 space-y-2">
                <p>Govt. Polytechnic Campus, Chandigarh</p>
                <p>info@gptga-punjab.org</p>
                <p>+91 172 2XXX XXX</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-white/80">
              © {new Date().getFullYear()} PCGTA Punjab. All rights reserved.
            </p>
            <p className="text-sm text-white/80 flex items-center gap-1">
              Made with <Heart size={14} className="text-white" /> for Technical Education
            </p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;
