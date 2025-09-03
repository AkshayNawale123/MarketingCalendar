import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MarketingTask } from "@shared/schema";
import { format, isAfter, startOfDay, endOfWeek, startOfWeek } from "date-fns";

interface RightSidebarProps {
  currentDate: Date;
  onTaskClick: (taskId: string) => void;
}

const getTaskTypeColor = (taskType: string) => {
  const colors: Record<string, string> = {
    "Content Marketing": "bg-indigo-600 text-white",
    "SEO": "bg-emerald-600 text-white",
    "Advertising": "bg-red-600 text-white",
    "Social Media": "bg-purple-600 text-white",
    "Email Marketing": "bg-orange-600 text-white",
    "Video Marketing": "bg-cyan-600 text-white",
    "PR & Outreach": "bg-rose-600 text-white",
    "Webinars & Online Events": "bg-lime-600 text-white",
  };
  return colors[taskType] || "bg-gray-600 text-white";
};

const getPlatformColor = (platform: string) => {
  const colors: Record<string, string> = {
    "LinkedIn": "bg-blue-600",
    "Facebook": "bg-blue-800",
    "Instagram": "bg-pink-600",
    "YouTube": "bg-red-600",
    "Twitter": "bg-sky-600",
    "Website": "bg-gray-800",
  };
  return colors[platform] || "bg-gray-500";
};

export default function RightSidebar({ currentDate, onTaskClick }: RightSidebarProps) {
  const { data: tasks = [], isLoading } = useQuery<MarketingTask[]>({
    queryKey: ["/api/marketing-tasks"],
  });

  // Get upcoming tasks (next 7 days)
  const upcomingTasks = tasks
    .filter(task => isAfter(new Date(task.date), startOfDay(new Date())))
    .slice(0, 5);

  // Get current week stats
  const weekStart = startOfWeek(currentDate);
  const weekEnd = endOfWeek(currentDate);
  const weekTasks = tasks.filter(task => {
    const taskDate = new Date(task.date);
    return taskDate >= weekStart && taskDate <= weekEnd;
  });

  const completedThisWeek = weekTasks.filter(task => task.completed === "true").length;

  // Platform distribution
  const platformCounts = tasks.reduce((acc, task) => {
    task.platforms?.forEach(platform => {
      acc[platform] = (acc[platform] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const topPlatforms = Object.entries(platformCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4);

  if (isLoading) {
    return (
      <aside className="w-80 bg-card border-l border-border flex flex-col">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-20 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-card border-l border-border flex flex-col" data-testid="right-sidebar">
      {/* Upcoming Tasks */}
      <div className="p-6 border-b border-border">
        <h3 className="font-semibold text-lg mb-4">Upcoming Tasks</h3>
        <div className="space-y-3">
          {upcomingTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">No upcoming tasks</p>
          ) : (
            upcomingTasks.map((task) => (
              <Card 
                key={task.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onTaskClick(task.id)}
                data-testid={`task-upcoming-${task.id}`}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium truncate">{task.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(task.date), "MMM d")}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${getTaskTypeColor(task.taskType).split(' ')[0]}`} />
                    <span className="text-xs text-muted-foreground">{task.taskType}</span>
                  </div>
                  {task.platforms && task.platforms.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {task.platforms.slice(0, 2).map((platform) => (
                        <Badge key={platform} variant="secondary" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                      {task.platforms.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{task.platforms.length - 2}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {upcomingTasks.length > 0 && (
          <Button variant="ghost" className="w-full mt-4 text-sm text-primary" data-testid="button-view-all-tasks">
            View all tasks →
          </Button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="p-6 border-b border-border">
        <h3 className="font-semibold text-lg mb-4">This Week</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-accent/30 rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid="text-total-tasks">
              {weekTasks.length}
            </div>
            <div className="text-xs text-muted-foreground">Total Tasks</div>
          </div>
          <div className="text-center p-3 bg-accent/30 rounded-lg">
            <div className="text-2xl font-bold text-emerald-600" data-testid="text-completed-tasks">
              {completedThisWeek}
            </div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
        </div>
      </div>

      {/* Platform Distribution */}
      <div className="p-6 flex-1">
        <h3 className="font-semibold text-lg mb-4">Platform Activity</h3>
        <div className="space-y-3">
          {topPlatforms.length === 0 ? (
            <p className="text-sm text-muted-foreground">No platform activity yet</p>
          ) : (
            topPlatforms.map(([platform, count]) => (
              <div key={platform} className="flex items-center justify-between" data-testid={`platform-${platform.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded ${getPlatformColor(platform)}`} />
                  <span className="text-sm">{platform}</span>
                </div>
                <span className="text-sm font-medium">{count}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
