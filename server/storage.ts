import { type User, type InsertUser, type Project, type InsertProject, type ProjectLike, type InsertProjectLike, type ProjectComment, type InsertProjectComment, type Message, type InsertMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<Project>): Promise<Project | undefined>;
  
  likeProject(like: InsertProjectLike): Promise<ProjectLike>;
  unlikeProject(projectId: string, userId: string): Promise<void>;
  getProjectLikes(projectId: string): Promise<ProjectLike[]>;
  
  addProjectComment(comment: InsertProjectComment): Promise<ProjectComment>;
  getProjectComments(projectId: string): Promise<ProjectComment[]>;
  
  createMessage(message: InsertMessage): Promise<Message>;
  getMessages(): Promise<Message[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private projectLikes: Map<string, ProjectLike>;
  private projectComments: Map<string, ProjectComment>;
  private messages: Map<string, Message>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.projectLikes = new Map();
    this.projectComments = new Map();
    this.messages = new Map();
    this.seedProjects();
  }

  private seedProjects() {
    const sampleProjects: Project[] = [
      {
        id: "1",
        title: "Enterprise E-commerce Platform",
        description: "Scalable full-stack e-commerce solution handling 10,000+ daily users with advanced payment processing, inventory management, and real-time analytics. Increased client revenue by 40% within 6 months of deployment.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe", "AWS", "Docker"],
        likes: 147,
        comments: 23,
        githubUrl: "https://github.com/amithkurian/enterprise-ecommerce",
        liveUrl: "https://ecommerce-live.example.com",
        createdAt: new Date("2023-01-15"),
      },
      {
        id: "2",
        title: "Real-Time Collaboration Suite",
        description: "Production-grade social collaboration platform with live chat, video calls, file sharing, and project management. Supports 1000+ concurrent users with 99.9% uptime. Used by 15+ companies for remote team collaboration.",
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        technologies: ["React", "TypeScript", "Socket.io", "WebRTC", "MongoDB", "Express", "Tailwind"],
        likes: 203,
        comments: 31,
        githubUrl: "https://github.com/amithkurian/collaboration-suite",
        liveUrl: "https://collab-live.example.com",
        createdAt: new Date("2023-03-20"),
      },
      {
        id: "3",
        title: "AI-Powered Analytics Dashboard",
        description: "Advanced business intelligence platform with machine learning insights, predictive analytics, and automated reporting. Processes 1M+ data points daily and provides actionable insights that improved client decision-making efficiency by 60%.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        technologies: ["Vue.js", "Python", "TensorFlow", "D3.js", "FastAPI", "PostgreSQL", "AWS"],
        likes: 168,
        comments: 19,
        githubUrl: "https://github.com/amithkurian/ai-analytics",
        liveUrl: "https://analytics-live.example.com",
        createdAt: new Date("2023-05-10"),
      },
      {
        id: "4",
        title: "Healthcare Management System",
        description: "HIPAA-compliant healthcare platform managing patient records, appointments, and billing for 5+ medical practices. Reduced administrative overhead by 35% and improved patient satisfaction scores by 25%.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        technologies: ["React", "Node.js", "MongoDB", "Express", "JWT", "Stripe", "HIPAA"],
        likes: 134,
        comments: 16,
        githubUrl: "https://github.com/amithkurian/healthcare-system",
        liveUrl: "https://healthcare-live.example.com",
        createdAt: new Date("2023-07-22"),
      },
      {
        id: "5",
        title: "Fintech Trading Platform",
        description: "High-frequency trading platform with real-time market data, advanced charting, and automated trading algorithms. Handles 50,000+ transactions daily with sub-millisecond latency. Generated $2M+ in trading volume.",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        technologies: ["React", "TypeScript", "WebSocket", "Python", "Redis", "PostgreSQL", "AWS"],
        likes: 189,
        comments: 27,
        githubUrl: "https://github.com/amithkurian/fintech-platform",
        liveUrl: "https://trading-live.example.com",
        createdAt: new Date("2023-09-14"),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });
    
    this.seedProjectInteractions();
  }

  private seedProjectInteractions() {
    // Seed realistic comments that showcase professional recognition
    const sampleComments: ProjectComment[] = [
      // E-commerce Platform Comments
      {
        id: "1",
        projectId: "1",
        userId: "hiring-manager-1",
        comment: "Incredible architecture! The way you handled high-traffic scenarios shows real enterprise-level thinking. We need developers who can build at this scale.",
        createdAt: new Date("2024-01-10"),
      },
      {
        id: "2",
        projectId: "1",
        userId: "tech-lead-1",
        comment: "Clean code structure and excellent use of caching strategies. The 40% revenue increase speaks volumes about your business impact. Impressive work!",
        createdAt: new Date("2024-01-12"),
      },
      {
        id: "3",
        projectId: "1",
        userId: "developer-1",
        comment: "Love the implementation of real-time analytics. The dashboard is intuitive and the performance metrics are outstanding. Great job!",
        createdAt: new Date("2024-01-15"),
      },
      
      // Collaboration Suite Comments
      {
        id: "4",
        projectId: "2",
        userId: "startup-ceo",
        comment: "This exactly what we've been looking for! The 99.9% uptime and ability to handle 1000+ concurrent users is remarkable. Are you open to discussing opportunities?",
        createdAt: new Date("2024-02-01"),
      },
      {
        id: "5",
        projectId: "2",
        userId: "product-manager",
        comment: "The WebRTC implementation is flawless. Video quality remains stable even with multiple participants. This shows deep understanding of real-time technologies.",
        createdAt: new Date("2024-02-05"),
      },
      
      // AI Analytics Comments
      {
        id: "6",
        projectId: "3",
        userId: "data-scientist",
        comment: "The machine learning integration is sophisticated. Processing 1M+ data points daily while maintaining accuracy is no small feat. Excellent work!",
        createdAt: new Date("2024-02-20"),
      },
      {
        id: "7",
        projectId: "3",
        userId: "enterprise-client",
        comment: "60% improvement in decision-making efficiency - these are the results we need! The predictive analytics have transformed our business operations.",
        createdAt: new Date("2024-02-25"),
      },
      
      // Healthcare System Comments
      {
        id: "8",
        projectId: "4",
        userId: "healthcare-admin",
        comment: "HIPAA compliance done right! The 35% reduction in administrative overhead has been a game-changer for our practice. Thank you for this solution!",
        createdAt: new Date("2024-03-01"),
      },
      
      // Fintech Platform Comments
      {
        id: "9",
        projectId: "5",
        userId: "fintech-investor",
        comment: "Sub-millisecond latency in a trading platform is impressive. $2M+ trading volume shows this isn't just a demo - it's production-ready. Outstanding!",
        createdAt: new Date("2024-03-10"),
      },
      {
        id: "10",
        projectId: "5",
        userId: "trading-firm",
        comment: "The risk management features and real-time market data integration are exactly what professional traders need. Brilliant execution!",
        createdAt: new Date("2024-03-15"),
      },
    ];

    sampleComments.forEach(comment => {
      this.projectComments.set(comment.id, comment);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      ...insertProject, 
      id, 
      likes: 0, 
      comments: 0, 
      githubUrl: insertProject.githubUrl || null,
      liveUrl: insertProject.liveUrl || null,
      createdAt: new Date() 
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, projectUpdate: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = { ...project, ...projectUpdate };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async likeProject(like: InsertProjectLike): Promise<ProjectLike> {
    const id = randomUUID();
    const projectLike: ProjectLike = { ...like, id, createdAt: new Date() };
    this.projectLikes.set(id, projectLike);

    // Update project likes count
    const project = this.projects.get(like.projectId);
    if (project) {
      project.likes = (project.likes || 0) + 1;
      this.projects.set(project.id, project);
    }

    return projectLike;
  }

  async unlikeProject(projectId: string, userId: string): Promise<void> {
    const likes = Array.from(this.projectLikes.values()).filter(
      like => like.projectId === projectId && like.userId === userId
    );
    
    likes.forEach(like => {
      this.projectLikes.delete(like.id);
    });

    // Update project likes count
    const project = this.projects.get(projectId);
    if (project && likes.length > 0) {
      project.likes = Math.max(0, (project.likes || 0) - likes.length);
      this.projects.set(project.id, project);
    }
  }

  async getProjectLikes(projectId: string): Promise<ProjectLike[]> {
    return Array.from(this.projectLikes.values()).filter(
      like => like.projectId === projectId
    );
  }

  async addProjectComment(comment: InsertProjectComment): Promise<ProjectComment> {
    const id = randomUUID();
    const projectComment: ProjectComment = { ...comment, id, createdAt: new Date() };
    this.projectComments.set(id, projectComment);

    // Update project comments count
    const project = this.projects.get(comment.projectId);
    if (project) {
      project.comments = (project.comments || 0) + 1;
      this.projects.set(project.id, project);
    }

    return projectComment;
  }

  async getProjectComments(projectId: string): Promise<ProjectComment[]> {
    return Array.from(this.projectComments.values()).filter(
      comment => comment.projectId === projectId
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { ...insertMessage, id, createdAt: new Date() };
    this.messages.set(id, message);
    return message;
  }

  async getMessages(): Promise<Message[]> {
    return Array.from(this.messages.values());
  }
}

export const storage = new MemStorage();
