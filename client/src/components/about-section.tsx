import { FileText } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800" 
              alt="Amith Kurian Joseph Profile" 
              className="w-80 h-80 rounded-full mx-auto object-cover border-8 border-gradient-to-r from-purple-500 to-blue-500 shadow-2xl"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 animate-pulse-slow"></div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              I'm a passionate Full Stack Developer with expertise in modern web technologies. I love creating innovative solutions that bridge the gap between design and functionality, delivering exceptional user experiences that make a lasting impact.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              With a strong foundation in both frontend and backend development, I specialize in building scalable applications using cutting-edge technologies and best practices in software architecture.
            </p>
            
            <div className="bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Research Publications</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <FileText className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Machine Learning Applications in Web Development</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">International Conference on Software Engineering, 2024</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <FileText className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Optimizing Database Performance for Real-time Applications</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Journal of Database Systems, 2023</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
