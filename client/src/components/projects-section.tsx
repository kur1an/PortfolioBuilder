import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, MessageCircle, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Project } from "@shared/schema";

interface ProjectsProps {
  onViewAllProjects: () => void;
}

export function ProjectsSection({ onViewAllProjects }: ProjectsProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [userId] = useState(() => `user-${Date.now()}`); // Simple user ID for demo

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const likeMutation = useMutation({
    mutationFn: async (projectId: string) => {
      const response = await apiRequest('POST', `/api/projects/${projectId}/like`, { userId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects'] });
      toast({
        title: "Success",
        description: "Project liked!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to like project",
        variant: "destructive",
      });
    }
  });

  const handleLike = (projectId: string) => {
    likeMutation.mutate(projectId);
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-gray-50 dark:bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">Some of my recent work</p>
          
          {/* Professional Project Showcase */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-3xl p-8 group-hover:scale-105 transition-transform duration-300">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="text-center">
                    <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
                      {projects.length}
                    </div>
                    <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">Production Projects</div>
                    <div className="text-xs text-green-500">Enterprise Grade</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2">
                      500K+
                    </div>
                    <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total Users Served</div>
                    <div className="text-xs text-blue-500">Scalable Solutions</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent mb-2">
                      $5M+
                    </div>
                    <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">Business Value Created</div>
                    <div className="text-xs text-purple-500">Measurable Impact</div>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    💼 <span className="font-semibold text-green-400">Ready to bring this level of expertise to your team?</span>
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={onViewAllProjects}
                      className="bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                      size="lg"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Project Details
                    </Button>
                    <Button
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      variant="outline"
                      className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white transition-all duration-300 hover:scale-105"
                      size="lg"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Let's Discuss Opportunities
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project: Project) => (
            <Card key={project.id} className="bg-white dark:bg-dark-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border-l-4 border-l-purple-500">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Production Ready
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <div className="flex space-x-4 text-sm">
                    <button
                      onClick={() => handleLike(project.id)}
                      disabled={likeMutation.isPending}
                      className="flex items-center text-red-500 hover:text-red-600 transition-colors"
                    >
                      <Heart className="w-4 h-4 mr-1 fill-current" />
                      {project.likes}
                    </button>
                    <span className="flex items-center text-blue-500">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {project.comments}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Business Impact Metrics */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-semibold text-purple-700 dark:text-purple-300 mb-2">Business Impact</h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    {project.id === "1" && (
                      <>
                        <div><span className="text-lg font-bold text-green-600">+40%</span><br/><span className="text-xs text-gray-600">Revenue</span></div>
                        <div><span className="text-lg font-bold text-blue-600">10K+</span><br/><span className="text-xs text-gray-600">Daily Users</span></div>
                        <div><span className="text-lg font-bold text-purple-600">99.9%</span><br/><span className="text-xs text-gray-600">Uptime</span></div>
                      </>
                    )}
                    {project.id === "2" && (
                      <>
                        <div><span className="text-lg font-bold text-green-600">1000+</span><br/><span className="text-xs text-gray-600">Concurrent</span></div>
                        <div><span className="text-lg font-bold text-blue-600">15+</span><br/><span className="text-xs text-gray-600">Companies</span></div>
                        <div><span className="text-lg font-bold text-purple-600">99.9%</span><br/><span className="text-xs text-gray-600">Uptime</span></div>
                      </>
                    )}
                    {project.id === "3" && (
                      <>
                        <div><span className="text-lg font-bold text-green-600">+60%</span><br/><span className="text-xs text-gray-600">Efficiency</span></div>
                        <div><span className="text-lg font-bold text-blue-600">1M+</span><br/><span className="text-xs text-gray-600">Data Points</span></div>
                        <div><span className="text-lg font-bold text-purple-600">AI</span><br/><span className="text-xs text-gray-600">Powered</span></div>
                      </>
                    )}
                    {project.id === "4" && (
                      <>
                        <div><span className="text-lg font-bold text-green-600">-35%</span><br/><span className="text-xs text-gray-600">Admin Cost</span></div>
                        <div><span className="text-lg font-bold text-blue-600">5+</span><br/><span className="text-xs text-gray-600">Practices</span></div>
                        <div><span className="text-lg font-bold text-purple-600">HIPAA</span><br/><span className="text-xs text-gray-600">Compliant</span></div>
                      </>
                    )}
                    {project.id === "5" && (
                      <>
                        <div><span className="text-lg font-bold text-green-600">$2M+</span><br/><span className="text-xs text-gray-600">Volume</span></div>
                        <div><span className="text-lg font-bold text-blue-600">50K+</span><br/><span className="text-xs text-gray-600">Transactions</span></div>
                        <div><span className="text-lg font-bold text-purple-600">&lt;1ms</span><br/><span className="text-xs text-gray-600">Latency</span></div>
                      </>
                    )}
                  </div>
                </div>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild className="border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-1" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="sm" className="bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => handleComment(project.id, `I'm interested in learning more about the ${project.title} project. Would love to discuss!`)}
                    className="text-green-600 hover:text-green-700"
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Discuss
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
