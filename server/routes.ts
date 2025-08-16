import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectLikeSchema, insertProjectCommentSchema, insertMessageSchema } from "@shared/schema";
import { getChatbotResponse, searchPortfolioContent } from "./services/gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all projects
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  // Get single project
  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  // Like a project
  app.post("/api/projects/:id/like", async (req, res) => {
    try {
      const { userId } = req.body;
      const projectId = req.params.id;

      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }

      const likeData = insertProjectLikeSchema.parse({
        projectId,
        userId
      });

      const like = await storage.likeProject(likeData);
      const updatedProject = await storage.getProject(projectId);
      
      res.json({ like, project: updatedProject });
    } catch (error) {
      res.status(500).json({ error: "Failed to like project" });
    }
  });

  // Unlike a project
  app.delete("/api/projects/:id/like", async (req, res) => {
    try {
      const { userId } = req.body;
      const projectId = req.params.id;

      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }

      await storage.unlikeProject(projectId, userId);
      const updatedProject = await storage.getProject(projectId);
      
      res.json({ project: updatedProject });
    } catch (error) {
      res.status(500).json({ error: "Failed to unlike project" });
    }
  });

  // Add comment to project
  app.post("/api/projects/:id/comment", async (req, res) => {
    try {
      const { userId, comment } = req.body;
      const projectId = req.params.id;

      const commentData = insertProjectCommentSchema.parse({
        projectId,
        userId,
        comment
      });

      const newComment = await storage.addProjectComment(commentData);
      const updatedProject = await storage.getProject(projectId);
      
      res.json({ comment: newComment, project: updatedProject });
    } catch (error) {
      res.status(500).json({ error: "Failed to add comment" });
    }
  });

  // Get project comments
  app.get("/api/projects/:id/comments", async (req, res) => {
    try {
      const comments = await storage.getProjectComments(req.params.id);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch comments" });
    }
  });

  // Send contact message
  app.post("/api/messages", async (req, res) => {
    try {
      const messageData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(messageData);
      res.json({ message: "Message sent successfully", data: message });
    } catch (error) {
      res.status(400).json({ error: "Failed to send message" });
    }
  });

  // AI Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await getChatbotResponse(message);
      res.json({ response });
    } catch (error) {
      res.status(500).json({ error: "Failed to get chatbot response" });
    }
  });

  // Search portfolio content
  app.post("/api/search", async (req, res) => {
    try {
      const { query } = req.body;
      if (!query) {
        return res.status(400).json({ error: "Search query is required" });
      }

      const results = await searchPortfolioContent(query);
      res.json({ results });
    } catch (error) {
      res.status(500).json({ error: "Failed to search content" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
