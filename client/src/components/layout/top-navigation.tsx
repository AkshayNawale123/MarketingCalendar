import { Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { taskTypes, platforms } from "@shared/schema";

interface TopNavigationProps {
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  viewType: "month" | "week" | "day";
  setViewType: (type: "month" | "week" | "day") => void;
  filters: {
    taskType: string;
    platform: string;
    searchQuery: string;
  };
  setFilters: (filters: any) => void;
  onCreateTask: () => void;
}

export default function TopNavigation({
  currentDate,
  setCurrentDate,
  viewType,
  setViewType,
  filters,
  setFilters,
  onCreateTask,
}: TopNavigationProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  };

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);
    if (viewType === "month") {
      newDate.setMonth(newDate.getMonth() + (direction === "next" ? 1 : -1));
    } else if (viewType === "week") {
      newDate.setDate(newDate.getDate() + (direction === "next" ? 7 : -7));
    } else {
      newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1));
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <header className="bg-card border-b border-border px-6 py-4" data-testid="top-navigation">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Marketing Calendar</h2>
            <p className="text-sm text-muted-foreground">Plan and track your marketing campaigns</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search tasks..."
              className="pl-10 pr-4 py-2 w-64"
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              data-testid="search-input"
            />
          </div>
          
          {/* View Toggle */}
          <div className="flex bg-muted rounded-lg p-1">
            {(["month", "week", "day"] as const).map((view) => (
              <Button
                key={view}
                variant={viewType === view ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewType(view)}
                className="px-3 py-1 text-sm"
                data-testid={`view-${view}`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </Button>
            ))}
          </div>
          
          {/* Create Task Button */}
          <Button onClick={onCreateTask} data-testid="button-create-task">
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </Button>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => navigateDate("prev")} data-testid="button-prev-date">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h3 className="text-xl font-semibold text-foreground" data-testid="text-current-date">
            {formatDate(currentDate)}
          </h3>
          <Button variant="ghost" size="sm" onClick={() => navigateDate("next")} data-testid="button-next-date">
            <ChevronRight className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" onClick={goToToday} data-testid="button-today">
            Today
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2">
          <Select value={filters.taskType} onValueChange={(value) => setFilters({ ...filters, taskType: value })}>
            <SelectTrigger className="w-48" data-testid="select-task-type">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {taskTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filters.platform} onValueChange={(value) => setFilters({ ...filters, platform: value })}>
            <SelectTrigger className="w-48" data-testid="select-platform">
              <SelectValue placeholder="All Platforms" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              {platforms.map((platform) => (
                <SelectItem key={platform} value={platform}>
                  {platform}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  );
}
