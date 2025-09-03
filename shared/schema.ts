import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const taskTypes = [
  "Content Marketing",
  "SEO", 
  "Advertising",
  "Social Media",
  "Email Marketing",
  "Affiliate & Influencer Marketing",
  "Webinars & Online Events", 
  "Video Marketing",
  "PR & Outreach",
  "CRO",
  "Marketing Automation",
  "Marketplaces",
  "Reviews"
] as const;

export const platforms = [
  "Website",
  "Medium", 
  "LinkedIn",
  "Facebook",
  "Instagram",
  "Twitter",
  "YouTube",
  "Pinterest",
  "TikTok",
  "Reddit",
  "Snapchat",
  "Quora",
  "Slideshare",
  "Industry Forums"
] as const;

export const priorities = ["Low", "Medium", "High", "Urgent"] as const;

export const marketingTasks = pgTable("marketing_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  taskType: text("task_type").notNull(),
  platforms: json("platforms").$type<string[]>().default([]),
  date: timestamp("date").notNull(),
  time: text("time"),
  priority: text("priority").default("Medium"),
  completed: text("completed").default("false"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const insertMarketingTaskSchema = createInsertSchema(marketingTasks).omit({
  id: true,
  createdAt: true,
}).extend({
  taskType: z.enum(taskTypes),
  platforms: z.array(z.enum(platforms)).default([]),
  priority: z.enum(priorities).default("Medium"),
  completed: z.enum(["true", "false"]).default("false"),
});

export type InsertMarketingTask = z.infer<typeof insertMarketingTaskSchema>;
export type MarketingTask = typeof marketingTasks.$inferSelect;
