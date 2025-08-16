import { Trophy, Shield, Award } from "lucide-react";

export function CertificationsSection() {
  const certifications = [
    {
      title: "AWS Solutions Architect",
      issuer: "Amazon Web Services",
      description: "Certified in designing and deploying scalable systems on AWS",
      year: "2023",
      icon: Trophy,
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "Google Cloud Professional",
      issuer: "Google Cloud Platform",
      description: "Expert in cloud architecture and DevOps practices",
      year: "2023",
      icon: Shield,
      color: "from-blue-400 to-cyan-500"
    },
    {
      title: "React Developer Certification",
      issuer: "Meta (Facebook)",
      description: "Advanced React development and state management",
      year: "2022",
      icon: Award,
      color: "from-green-400 to-teal-500"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Professional achievements and recognitions</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-dark-700 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              <div className="text-center">
                <div className={`bg-gradient-to-r ${cert.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <cert.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-blue-500 font-medium mb-2">{cert.issuer}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{cert.description}</p>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-xs">
                  {cert.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
