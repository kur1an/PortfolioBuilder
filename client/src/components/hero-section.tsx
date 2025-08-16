import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Mail, Github, Linkedin, ChevronDown, Code, Zap, Trophy } from "lucide-react";

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = ['Full Stack Developer', 'Software Engineer', 'UI/UX Enthusiast', 'Problem Solver'];

  const { data: projects = [] } = useQuery<any[]>({
    queryKey: ['/api/projects'],
  });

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
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-full opacity-20 animate-float blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 rounded-full opacity-20 animate-float-delayed blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-teal-400 via-green-400 to-purple-400 rounded-full opacity-20 animate-float-slow blur-3xl"></div>
        
        {/* Additional smaller orbs for depth */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-10 animate-bounce-slow blur-2xl"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-15 animate-pulse-slow blur-2xl"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-10 animate-float blur-xl"></div>
        
        {/* Particle-like effects */}
        <div className="absolute top-1/4 right-1/2 w-2 h-2 bg-blue-400 rounded-full opacity-40 animate-ping"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-purple-400 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-2/3 left-1/4 w-1.5 h-1.5 bg-teal-400 rounded-full opacity-50 animate-bounce"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-black mb-6">
          <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 bg-clip-text text-transparent animate-gradient">
            Amith Kurian Joseph
          </span>
        </h1>
        
        <div className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-4 h-8">
          <span className="border-r-2 border-blue-500 animate-typing overflow-hidden whitespace-nowrap">
            {currentRole}
          </span>
        </div>
        
        {/* Hiring Status & Value Proposition */}
        <div className="mb-8 space-y-3">
          <div className="inline-flex items-center bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
            <span className="text-green-400 font-semibold text-lg">Available for Immediate Hiring</span>
          </div>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Results-driven Full Stack Developer with <span className="text-blue-400 font-semibold">4+ years</span> of experience building 
            <span className="text-purple-400 font-semibold"> scalable web applications</span> that increase revenue and user engagement. 
            Ready to contribute to your team's success from day one.
          </p>
        </div>
        
        {/* Professional Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-12 max-w-5xl mx-auto">
          <div className="text-center group">
            <div className="relative bg-white/5 dark:bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-500 hover:scale-105 animate-glow">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                {projects.length}+
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <Code className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium">Projects</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">Production Ready</div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="relative bg-white/5 dark:bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-500 hover:scale-105 animate-glow" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                4+
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <Zap className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">Years Exp</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">Full Stack</div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="relative bg-white/5 dark:bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-green-500/30 transition-all duration-500 hover:scale-105 animate-glow" style={{ animationDelay: '0.6s' }}>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                99%
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Success</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">Project Rate</div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="relative bg-white/5 dark:bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:border-orange-500/30 transition-all duration-500 hover:scale-105 animate-glow" style={{ animationDelay: '0.9s' }}>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                50+
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-medium">Tech Skills</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">Mastered</div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center space-x-6 mb-12">
          <a 
            href="mailto:amith@example.com" 
            className="group bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-blue-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/25"
          >
            <Mail className="w-6 h-6 group-hover:text-white transition-colors" />
          </a>
          <a 
            href="https://linkedin.com/in/amithkurianjoseph" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-blue-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/25"
          >
            <Linkedin className="w-6 h-6 group-hover:text-white transition-colors" />
          </a>
          <a 
            href="https://github.com/amithkurianjoseph" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-blue-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/25"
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
