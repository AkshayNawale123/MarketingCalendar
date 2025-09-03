import { type MarketingTask, type InsertMarketingTask } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Marketing Tasks
  getMarketingTasks(): Promise<MarketingTask[]>;
  getMarketingTask(id: string): Promise<MarketingTask | undefined>;
  createMarketingTask(task: InsertMarketingTask): Promise<MarketingTask>;
  updateMarketingTask(id: string, task: Partial<InsertMarketingTask>): Promise<MarketingTask | undefined>;
  deleteMarketingTask(id: string): Promise<boolean>;
  getMarketingTasksByDateRange(startDate: Date, endDate: Date): Promise<MarketingTask[]>;
  getMarketingTasksByType(taskType: string): Promise<MarketingTask[]>;
  getMarketingTasksByPlatform(platform: string): Promise<MarketingTask[]>;
}

export class MemStorage implements IStorage {
  private marketingTasks: Map<string, MarketingTask>;

  constructor() {
    this.marketingTasks = new Map();
  }

  async getMarketingTasks(): Promise<MarketingTask[]> {
    return Array.from(this.marketingTasks.values()).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  async getMarketingTask(id: string): Promise<MarketingTask | undefined> {
    return this.marketingTasks.get(id);
  }

  async createMarketingTask(insertTask: InsertMarketingTask): Promise<MarketingTask> {
    const id = randomUUID();
    const task: MarketingTask = {
      ...insertTask,
      id,
      platforms: insertTask.platforms || [],
      time: insertTask.time || null,
      description: insertTask.description || null,
      createdAt: new Date(),
    };
    this.marketingTasks.set(id, task);
    return task;
  }

  async updateMarketingTask(id: string, updateData: Partial<InsertMarketingTask>): Promise<MarketingTask | undefined> {
    const existingTask = this.marketingTasks.get(id);
    if (!existingTask) {
      return undefined;
    }

    const updatedTask: MarketingTask = {
      ...existingTask,
      ...updateData,
    };
    
    this.marketingTasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteMarketingTask(id: string): Promise<boolean> {
    return this.marketingTasks.delete(id);
  }

  async getMarketingTasksByDateRange(startDate: Date, endDate: Date): Promise<MarketingTask[]> {
    const tasks = Array.from(this.marketingTasks.values());
    return tasks.filter(task => {
      const taskDate = new Date(task.date);
      return taskDate >= startDate && taskDate <= endDate;
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  async getMarketingTasksByType(taskType: string): Promise<MarketingTask[]> {
    const tasks = Array.from(this.marketingTasks.values());
    return tasks.filter(task => task.taskType === taskType)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  async getMarketingTasksByPlatform(platform: string): Promise<MarketingTask[]> {
    const tasks = Array.from(this.marketingTasks.values());
    return tasks.filter(task => 
      task.platforms && task.platforms.includes(platform)
    ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }
}

export const storage = new MemStorage();
