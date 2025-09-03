import { storage } from "./storage";
import { type InsertMarketingTask } from "@shared/schema";

// Sample marketing tasks for PioneerTech's Gold Digital Marketing Package
const sampleTasks: InsertMarketingTask[] = [
  // Social Media Management (8-10 professional posts per month)
  {
    title: "PioneerTech Product Demo - LinkedIn",
    description: "Create and publish professional product demo video showcasing PioneerTech's latest software features for B2B audience",
    taskType: "Social Media",
    platforms: ["LinkedIn"],
    date: new Date("2025-01-05"),
    time: "09:00",
    priority: "High",
    completed: "false"
  },
  {
    title: "Industry Insights Post - Facebook",
    description: "Share thought leadership content about emerging tech trends and PioneerTech's market perspective",
    taskType: "Social Media", 
    platforms: ["Facebook"],
    date: new Date("2025-01-07"),
    time: "11:30",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Behind the Scenes Content - Instagram",
    description: "Instagram Stories and Reels showing PioneerTech team culture and development process",
    taskType: "Social Media",
    platforms: ["Instagram"],
    date: new Date("2025-01-09"),
    time: "15:00", 
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Client Success Story - LinkedIn",
    description: "Feature customer testimonial and case study highlighting PioneerTech's impact on client business growth",
    taskType: "Social Media",
    platforms: ["LinkedIn"],
    date: new Date("2025-01-12"),
    time: "10:00",
    priority: "High",
    completed: "false"
  },
  {
    title: "Tech Tutorial Series - Facebook",
    description: "Educational post series explaining complex tech concepts in simple terms for broader audience engagement",
    taskType: "Social Media",
    platforms: ["Facebook"],
    date: new Date("2025-01-14"),
    time: "14:00",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Product Update Announcement - Instagram",
    description: "Visual announcement of new features and improvements in PioneerTech's software platform",
    taskType: "Social Media",
    platforms: ["Instagram"],
    date: new Date("2025-01-16"),
    time: "12:00",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Weekly LinkedIn Poll",
    description: "Engage audience with industry-related poll about software development trends and preferences",
    taskType: "Social Media",
    platforms: ["LinkedIn"],
    date: new Date("2025-01-19"),
    time: "16:00",
    priority: "Low",
    completed: "false"
  },
  {
    title: "Company Culture Spotlight - Facebook",
    description: "Highlight PioneerTech's innovative workplace culture and employee achievements",
    taskType: "Social Media",
    platforms: ["Facebook"],
    date: new Date("2025-01-21"),
    time: "13:30",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Technical Deep Dive - LinkedIn",
    description: "Share detailed technical insights about PioneerTech's architecture and development practices",
    taskType: "Social Media",
    platforms: ["LinkedIn"],
    date: new Date("2025-01-23"),
    time: "11:00",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Community Appreciation Post - Instagram",
    description: "Thank followers and showcase community engagement with user-generated content",
    taskType: "Social Media",
    platforms: ["Instagram"],
    date: new Date("2025-01-26"),
    time: "17:00",
    priority: "Low",
    completed: "false"
  },

  // Complete Google Ads Management
  {
    title: "Google Ads Campaign Setup - Q1",
    description: "Launch new Google Ads campaigns targeting enterprise software buyers for Q1 growth objectives",
    taskType: "Advertising",
    platforms: ["Website"],
    date: new Date("2025-01-02"),
    time: "09:30",
    priority: "Urgent",
    completed: "false"
  },
  {
    title: "Keyword Research & Analysis",
    description: "Comprehensive keyword research for PioneerTech's target market and competitor analysis",
    taskType: "Advertising",
    platforms: ["Website"],
    date: new Date("2025-01-08"),
    time: "10:30",
    priority: "High",
    completed: "false"
  },
  {
    title: "Ad Copy A/B Testing Setup",
    description: "Create and test multiple ad variations to optimize click-through rates and conversions",
    taskType: "Advertising",
    platforms: ["Website"],
    date: new Date("2025-01-15"),
    time: "14:00",
    priority: "High",
    completed: "false"
  },
  {
    title: "Google Ads Performance Review",
    description: "Weekly performance review and budget reallocation for optimal ROI on advertising spend",
    taskType: "Advertising",
    platforms: ["Website"],
    date: new Date("2025-01-22"),
    time: "15:30",
    priority: "High",
    completed: "false"
  },

  // Comprehensive SEO Optimization
  {
    title: "Technical SEO Audit",
    description: "Complete technical SEO audit including site speed, mobile optimization, and core web vitals for PioneerTech website",
    taskType: "SEO",
    platforms: ["Website"],
    date: new Date("2025-01-03"),
    time: "09:00",
    priority: "High",
    completed: "false"
  },
  {
    title: "On-Page SEO Optimization",
    description: "Optimize meta tags, headers, and content structure for key product and service pages",
    taskType: "SEO",
    platforms: ["Website"],
    date: new Date("2025-01-10"),
    time: "11:00",
    priority: "High",
    completed: "false"
  },
  {
    title: "Content SEO Strategy",
    description: "Develop content strategy for target keywords and search intent mapping for PioneerTech's solutions",
    taskType: "SEO",
    platforms: ["Website"],
    date: new Date("2025-01-17"),
    time: "10:30",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Link Building Outreach",
    description: "Execute link building strategy through industry partnerships and guest posting opportunities",
    taskType: "SEO",
    platforms: ["Website", "Industry Forums"],
    date: new Date("2025-01-24"),
    time: "14:30",
    priority: "Medium",
    completed: "false"
  },

  // Monthly Analytics & Reports
  {
    title: "Monthly Performance Dashboard",
    description: "Compile comprehensive analytics report covering all marketing channels and PioneerTech's growth metrics",
    taskType: "Marketing Automation",
    platforms: ["Website"],
    date: new Date("2025-01-30"),
    time: "09:00",
    priority: "High",
    completed: "false"
  },
  {
    title: "Social Media Analytics Review",
    description: "Analyze social media performance across all platforms and identify top-performing content for PioneerTech",
    taskType: "Marketing Automation",
    platforms: ["LinkedIn", "Facebook", "Instagram"],
    date: new Date("2025-01-28"),
    time: "16:00",
    priority: "Medium",
    completed: "false"
  },

  // Strategy Consultation & Planning
  {
    title: "Q1 Marketing Strategy Meeting",
    description: "Strategic planning session with PioneerTech leadership to align marketing goals with business objectives",
    taskType: "CRO",
    platforms: ["Website"],
    date: new Date("2025-01-04"),
    time: "14:00",
    priority: "Urgent",
    completed: "false"
  },
  {
    title: "Competitive Analysis Update",
    description: "Quarterly competitive analysis to inform PioneerTech's positioning and differentiation strategy",
    taskType: "CRO",
    platforms: ["Website"],
    date: new Date("2025-01-11"),
    time: "13:00",
    priority: "Medium",
    completed: "false"
  },
  {
    title: "Content Calendar Planning",
    description: "Plan content themes and campaign coordination across all channels for PioneerTech's integrated approach",
    taskType: "Content Marketing",
    platforms: ["Website", "LinkedIn", "Facebook", "Instagram"],
    date: new Date("2025-01-18"),
    time: "10:00",
    priority: "High",
    completed: "false"
  },

  // Additional Content Marketing Tasks
  {
    title: "PioneerTech Case Study Creation",
    description: "Develop detailed case study showcasing successful client implementation and measurable results",
    taskType: "Content Marketing",
    platforms: ["Website", "LinkedIn"],
    date: new Date("2025-01-13"),
    time: "09:30",
    priority: "High",
    completed: "false"
  },
  {
    title: "Industry Whitepaper Research", 
    description: "Research and outline comprehensive whitepaper on software industry trends and PioneerTech's innovations",
    taskType: "Content Marketing",
    platforms: ["Website", "LinkedIn"],
    date: new Date("2025-01-20"),
    time: "11:30",
    priority: "Medium",
    completed: "false"
  },

  // Email Marketing
  {
    title: "Monthly Newsletter Campaign",
    description: "Create and send monthly newsletter featuring PioneerTech updates, industry insights, and customer success stories",
    taskType: "Email Marketing",
    platforms: ["Website"],
    date: new Date("2025-01-25"),
    time: "10:00",
    priority: "Medium",
    completed: "false"
  }
];

export async function seedSampleData() {
  console.log("🚀 Starting to seed sample data for PioneerTech...");
  
  // Check if data already exists
  const existingTasks = await storage.getMarketingTasks();
  if (existingTasks.length > 0) {
    console.log(`📝 Data already exists (${existingTasks.length} tasks), skipping seed.`);
    return;
  }
  
  for (let i = 0; i < sampleTasks.length; i++) {
    const task = sampleTasks[i];
    try {
      const createdTask = await storage.createMarketingTask(task);
      console.log(`✅ Created task ${i + 1}/${sampleTasks.length}: ${createdTask.title}`);
    } catch (error) {
      console.error(`❌ Failed to create task: ${task.title}`, error);
    }
  }
  
  console.log("🎉 Sample data seeding completed! Created", sampleTasks.length, "tasks for PioneerTech");
}