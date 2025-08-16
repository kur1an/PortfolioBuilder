import { useState, useEffect } from "react";
import { Mail, Github, Linkedin, ChevronDown } from "lucide-react";

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = ['Full Stack Developer', 'Software Engineer', 'UI/UX Enthusiast', 'Problem Solver'];

  useEffect(() => {
    const typeRole = () => {
      const current = roles[roleIndex];
      
      if (isDeleting) {
        setCurrentRole(current.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else {
        setCurrentRole(current.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }

      if (!isDeleting && charIndex === current.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(typeRole, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full opacity-20 animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-teal-400 to-purple-400 rounded-full opacity-20 animate-float-slow"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-black mb-6">
          <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 bg-clip-text text-transparent animate-gradient">
            Amith Kurian Joseph
          </span>
        </h1>
        
        <div className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 h-8">
          <span className="border-r-2 border-blue-500 animate-typing overflow-hidden whitespace-nowrap">
            {currentRole}
          </span>
        </div>
        
        <div className="flex justify-center space-x-6 mb-12">
          <a 
            href="mailto:amith@example.com" 
            className="group bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-blue-500 transition-all duration-300 hover:scale-110"
          >
            <Mail className="w-6 h-6 group-hover:text-white transition-colors" />
          </a>
          <a 
            href="https://linkedin.com/in/amithkurianjoseph" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-blue-500 transition-all duration-300 hover:scale-110"
          >
            <Linkedin className="w-6 h-6 group-hover:text-white transition-colors" />
          </a>
          <a 
            href="https://github.com/amithkurianjoseph" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-blue-500 transition-all duration-300 hover:scale-110"
          >
            <Github className="w-6 h-6 group-hover:text-white transition-colors" />
          </a>
        </div>
        
        <div className="animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400 mx-auto" />
        </div>
      </div>
    </section>
  );
}
