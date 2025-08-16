import { Shield } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      period: "2023 - Present",
      description: "Lead development of enterprise-level applications, managing a team of 5 developers and implementing modern DevOps practices to improve deployment efficiency by 40%."
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovations Inc",
      period: "2021 - 2023",
      description: "Developed and maintained scalable web applications using React, Node.js, and cloud services. Collaborated with cross-functional teams to deliver high-quality software solutions."
    },
    {
      title: "Junior Web Developer",
      company: "StartUp Hub",
      period: "2020 - 2021",
      description: "Started my professional journey working on various web development projects, learning modern frameworks and contributing to the development of customer-facing applications."
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">My career progression and achievements</p>
        </div>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></div>
          
          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div key={index} className="relative flex items-center">
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full border-4 border-white dark:border-dark-900 z-10">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-pulse"></div>
                </div>
                
                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                  <div className="bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center mb-3">
                      <Shield className="w-5 h-5 text-blue-500 mr-3" />
                      <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {experience.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{experience.title}</h3>
                    <h4 className="text-blue-500 font-medium mb-3">{experience.company}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{experience.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
