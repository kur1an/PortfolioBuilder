import { Briefcase, Code, Lightbulb, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HireMeSection() {
  const services = [
    {
      title: "Full-Time Position",
      icon: Briefcase,
      description: "Join your team as a dedicated full-stack developer",
      features: [
        "Long-term commitment",
        "Team integration",
        "Full project ownership"
      ],
      buttonText: "Discuss Opportunity",
      gradient: "from-purple-500 to-blue-500"
    },
    {
      title: "Freelance Projects",
      icon: Code,
      description: "Custom web applications and solutions",
      features: [
        "Project-based work",
        "Flexible timeline",
        "Custom solutions"
      ],
      buttonText: "Start Project",
      gradient: "from-blue-500 to-teal-500"
    },
    {
      title: "Consultation",
      icon: Lightbulb,
      description: "Technical advice and architecture planning",
      features: [
        "Technical guidance",
        "Code reviews",
        "Architecture design"
      ],
      buttonText: "Book Consultation",
      gradient: "from-teal-500 to-green-500"
    }
  ];

  const downloadResume = () => {
    // This would typically download or open a resume file
    window.open('/resume.pdf', '_blank');
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's Work <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Choose how we can collaborate</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${service.gradient} rounded-2xl p-8 text-white text-center hover:scale-105 transition-all duration-300 cursor-pointer group`}
            >
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/30 transition-colors duration-300">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/90 mb-6">{service.description}</p>
              <ul className="text-left text-white/80 space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <div className="w-1 h-1 bg-white rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                onClick={scrollToContact}
                className="bg-white text-gray-900 hover:bg-gray-100 font-semibold transition-all duration-300"
              >
                {service.buttonText}
              </Button>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button
            onClick={downloadResume}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg transition-all duration-300 mr-4 mb-4 sm:mb-0"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Resume
          </Button>
          <Button
            onClick={scrollToContact}
            size="lg"
            variant="outline"
            className="bg-white/10 dark:bg-white/5 backdrop-blur-sm border-gray-300 dark:border-gray-600 hover:bg-white/20 dark:hover:bg-white/10"
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Me
          </Button>
        </div>
      </div>
    </section>
  );
}
