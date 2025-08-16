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
        title: "E-commerce Platform",
        description: "Full-stack e-commerce solution with payment integration and admin dashboard",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
        likes: 24,
        comments: 8,
        githubUrl: "https://github.com/amithkurian/ecommerce-platform",
        liveUrl: "https://ecommerce-demo.example.com",
        createdAt: new Date("2023-01-15"),
      },
      {
        id: "2",
        title: "Social Media Dashboard",
        description: "Real-time social media application with chat, posts, and user interaction features",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["React", "Firebase", "Socket.io", "Material-UI"],
        likes: 35,
        comments: 12,
        githubUrl: "https://github.com/amithkurian/social-dashboard",
        liveUrl: "https://social-demo.example.com",
        createdAt: new Date("2023-03-20"),
      },
      {
        id: "3",
        title: "Analytics Dashboard",
        description: "Business intelligence dashboard with real-time data visualization and reporting",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["Vue.js", "Python", "D3.js", "FastAPI"],
        likes: 18,
        comments: 6,
        githubUrl: "https://github.com/amithkurian/analytics-dashboard",
        liveUrl: "https://analytics-demo.example.com",
        createdAt: new Date("2023-05-10"),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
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
