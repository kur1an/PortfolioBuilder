import { 
  SiJavascript, 
  SiPython, 
  SiTypescript, 
  SiReact, 
  SiNodedotjs, 
  SiVuedotjs, 
  SiExpress, 
  SiMongodb, 
  SiPostgresql, 
  SiAmazonwebservices, 
  SiFirebase 
} from "react-icons/si";
import { Coffee } from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", icon: SiJavascript, color: "text-yellow-500" },
        { name: "Python", icon: SiPython, color: "text-blue-500" },
        { name: "Java", icon: Coffee, color: "text-red-500" },
        { name: "TypeScript", icon: SiTypescript, color: "text-purple-500" },
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React", icon: SiReact, color: "text-cyan-500" },
        { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
        { name: "Vue.js", icon: SiVuedotjs, color: "text-green-400" },
        { name: "Express", icon: SiExpress, color: "text-yellow-400" },
      ]
    },
    {
      title: "Databases & Cloud",
      skills: [
        { name: "MongoDB", icon: SiMongodb, color: "text-orange-500" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-600" },
        { name: "AWS", icon: SiAmazonwebservices, color: "text-orange-400" },
        { name: "Firebase", icon: SiFirebase, color: "text-red-500" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Dot Grid Background */}
      <div 
        className="absolute inset-0 opacity-30 dark:opacity-20" 
        style={{ 
          backgroundImage: 'radial-gradient(circle, rgb(59 130 246) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      ></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Technologies I work with</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className="bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 group"
            >
              <h3 className="text-xl font-semibold mb-6 text-center">{category.title}</h3>
              <div className="grid grid-cols-4 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="flex flex-col items-center group-hover:scale-110 transition-transform duration-300"
                  >
                    <skill.icon className={`text-3xl ${skill.color} mb-2`} />
                    <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
