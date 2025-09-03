import { useQuery } from "@tanstack/react-query";
import { MarketingTask } from "@shared/schema";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from "date-fns";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface CalendarViewProps {
  currentDate: Date;
  viewType: "month" | "week" | "day";
  filters: {
    taskType: string;
    platform: string;
    searchQuery: string;
  };
  onTaskClick: (taskId: string) => void;
  onTaskDrop: (taskId: string, newDate: Date) => void;
}

const getTaskTypeColor = (taskType: string) => {
  const colors: Record<string, string> = {
    "Content Marketing": "bg-indigo-600 text-white hover:bg-indigo-700",
    "SEO": "bg-emerald-600 text-white hover:bg-emerald-700",
    "Advertising": "bg-red-600 text-white hover:bg-red-700",
    "Social Media": "bg-purple-600 text-white hover:bg-purple-700",
    "Email Marketing": "bg-orange-600 text-white hover:bg-orange-700",
    "Video Marketing": "bg-cyan-600 text-white hover:bg-cyan-700",
    "PR & Outreach": "bg-rose-600 text-white hover:bg-rose-700",
    "Webinars & Online Events": "bg-lime-600 text-white hover:bg-lime-700",
    "Affiliate & Influencer Marketing": "bg-pink-600 text-white hover:bg-pink-700",
    "CRO": "bg-yellow-600 text-white hover:bg-yellow-700",
    "Marketing Automation": "bg-teal-600 text-white hover:bg-teal-700",
    "Marketplaces": "bg-blue-600 text-white hover:bg-blue-700",
    "Reviews": "bg-slate-600 text-white hover:bg-slate-700",
  };
  return colors[taskType] || "bg-gray-600 text-white hover:bg-gray-700";
};

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarView({ 
  currentDate, 
  viewType, 
  filters, 
  onTaskClick,
  onTaskDrop 
}: CalendarViewProps) {
  const { data: tasks = [], isLoading } = useQuery<MarketingTask[]>({
    queryKey: ["/api/marketing-tasks"],
  });

  // Filter tasks based on current filters
  const filteredTasks = tasks.filter(task => {
    const matchesType = filters.taskType === "all" || !filters.taskType || task.taskType === filters.taskType;
    const matchesPlatform = filters.platform === "all" || !filters.platform || (task.platforms && task.platforms.includes(filters.platform));
    const matchesSearch = !filters.searchQuery || 
      task.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(filters.searchQuery.toLowerCase());
    
    return matchesType && matchesPlatform && matchesSearch;
  });

  // Get calendar days for month view
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get tasks for a specific day
  const getTasksForDay = (day: Date) => {
    return filteredTasks.filter(task => isSameDay(new Date(task.date), day));
  };

  if (isLoading) {
    return (
      <main className="flex-1 p-6">
        <div className="bg-card rounded-lg shadow-sm border border-border">
          <div className="animate-pulse p-6">
            <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-7 gap-4">
              {Array.from({ length: 35 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (viewType !== "month") {
    return (
      <main className="flex-1 p-6" data-testid="calendar-view">
        <div className="bg-card rounded-lg shadow-sm border border-border p-6">
          <p className="text-center text-muted-foreground">
            {viewType === "week" ? "Weekly" : "Daily"} view coming soon
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 p-6" data-testid="calendar-view">
      <div className="bg-card rounded-lg shadow-sm border border-border">
        {/* Calendar Header */}
        <div className="grid grid-cols-7 border-b border-border">
          {weekDays.map((day) => (
            <div key={day} className="p-4 text-center text-sm font-medium text-muted-foreground border-r border-border last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, index) => {
            const dayTasks = getTasksForDay(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isDayToday = isToday(day);

            return (
              <div
                key={day.toISOString()}
                className={cn(
                  "min-h-[120px] p-2 border-r border-b border-border last:border-r-0",
                  !isCurrentMonth && "text-muted-foreground bg-muted/30",
                  isDayToday && "bg-primary/5"
                )}
                data-testid={`calendar-day-${format(day, "yyyy-MM-dd")}`}
              >
                <div className={cn(
                  "text-sm mb-2",
                  isCurrentMonth ? "font-medium" : "",
                  isDayToday && "text-primary font-semibold"
                )}>
                  {format(day, "d")}
                </div>
                
                <div className="space-y-1">
                  {dayTasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className={cn(
                        "text-xs p-1 rounded cursor-pointer transition-colors truncate",
                        getTaskTypeColor(task.taskType)
                      )}
                      onClick={() => onTaskClick(task.id)}
                      title={task.title}
                      data-testid={`task-${task.id}`}
                    >
                      {task.title}
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="text-xs text-muted-foreground p-1">
                      +{dayTasks.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
