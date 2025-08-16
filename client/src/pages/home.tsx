import { useState } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { CertificationsSection } from "@/components/certifications-section";
import { HireMeSection } from "@/components/hire-me-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { SearchOverlay } from "@/components/search-overlay";
import { ProjectGallery } from "@/components/project-gallery";
import { Chatbot } from "@/components/chatbot";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProjectGalleryOpen, setIsProjectGalleryOpen] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 text-gray-900 dark:text-white transition-colors duration-300">
      <Navigation onSearchOpen={() => setIsSearchOpen(true)} />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection onViewAllProjects={() => setIsProjectGalleryOpen(true)} />
      <ExperienceSection />
      <CertificationsSection />
      <HireMeSection />
      <ContactSection />
      <Footer />
      
      <SearchOverlay 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
      <ProjectGallery 
        isOpen={isProjectGalleryOpen} 
        onClose={() => setIsProjectGalleryOpen(false)} 
      />
      <Chatbot />
    </div>
  );
}
