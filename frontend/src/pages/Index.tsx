import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ObjectivesSection from "@/components/ObjectivesSection";
import NewsSection from "@/components/NewsSection";
import GallerySection from "@/components/GallerySection";
import DocumentsSection from "@/components/DocumentsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <HeroSection />
            <AboutSection />
            <ObjectivesSection />
            <NewsSection />
            <GallerySection />
            <DocumentsSection />
            <ContactSection />
            <Footer />
        </div>
    );
};

export default Index;
