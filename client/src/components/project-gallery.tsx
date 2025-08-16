import { useQuery } from "@tanstack/react-query";
import { X, Github, ExternalLink, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@shared/schema";

interface ProjectGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectGallery({ isOpen, onClose }: ProjectGalleryProps) {
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['/api/projects'],
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50">
      <div className="min-h-screen flex flex-col">
        <div className="flex items-center justify-between p-8">
          <h2 className="text-2xl font-bold text-white">All Projects</h2>
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-white hover:text-gray-300"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
              <p className="text-white/60 mt-4">Loading all projects...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project: Project) => (
                <div 
                  key={project.id} 
                  className="bg-white dark:bg-dark-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{project.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex space-x-4">
                        <span className="flex items-center text-sm text-gray-500">
                          <Heart className="w-4 h-4 mr-1 text-red-500" />
                          {project.likes}
                        </span>
                        <span className="flex items-center text-sm text-gray-500">
                          <MessageCircle className="w-4 h-4 mr-1 text-blue-500" />
                          {project.comments}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      {project.githubUrl && (
                        <Button size="sm" variant="outline" asChild className="flex-1">
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-1" />
                            Code
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button size="sm" className="flex-1" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Live
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
