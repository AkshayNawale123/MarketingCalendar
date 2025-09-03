import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMarketingTaskSchema } from "@shared/schema";
import { z } from "zod";
import { seedSampleData } from "./seed-data";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all marketing tasks
  app.get("/api/marketing-tasks", async (req, res) => {
    try {
      const tasks = await storage.getMarketingTasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch marketing tasks" });
    }
  });

  // Get marketing task by ID
  app.get("/api/marketing-tasks/:id", async (req, res) => {
    try {
      const task = await storage.getMarketingTask(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Marketing task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch marketing task" });
    }
  });

  // Create new marketing task
  app.post("/api/marketing-tasks", async (req, res) => {
    try {
      const taskData = insertMarketingTaskSchema.parse(req.body);
      const task = await storage.createMarketingTask(taskData);
      res.status(201).json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid task data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create marketing task" });
    }
  });

  // Update marketing task
  app.patch("/api/marketing-tasks/:id", async (req, res) => {
    try {
      const updateData = insertMarketingTaskSchema.partial().parse(req.body);
      const task = await storage.updateMarketingTask(req.params.id, updateData);
      if (!task) {
        return res.status(404).json({ message: "Marketing task not found" });
      }
      res.json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid task data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update marketing task" });
    }
  });

  // Delete marketing task
  app.delete("/api/marketing-tasks/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteMarketingTask(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Marketing task not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete marketing task" });
    }
  });

  // Get tasks by date range
  app.get("/api/marketing-tasks/date-range/:startDate/:endDate", async (req, res) => {
    try {
      const startDate = new Date(req.params.startDate);
      const endDate = new Date(req.params.endDate);
      
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return res.status(400).json({ message: "Invalid date format" });
      }

      const tasks = await storage.getMarketingTasksByDateRange(startDate, endDate);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks by date range" });
    }
  });

  // Get tasks by type
  app.get("/api/marketing-tasks/type/:taskType", async (req, res) => {
    try {
      const tasks = await storage.getMarketingTasksByType(req.params.taskType);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks by type" });
    }
  });

  // Get tasks by platform
  app.get("/api/marketing-tasks/platform/:platform", async (req, res) => {
    try {
      const tasks = await storage.getMarketingTasksByPlatform(req.params.platform);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks by platform" });
    }
  });

  // Seed sample data endpoint (for demo purposes)
  app.post("/api/seed-data", async (req, res) => {
    try {
      await seedSampleData();
      res.json({ message: "Sample data seeded successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to seed data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
