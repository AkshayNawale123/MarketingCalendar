import { useState } from "react";
import Sidebar from "@/components/layout/sidebar";
import TopNavigation from "@/components/layout/top-navigation";
import RightSidebar from "@/components/layout/right-sidebar";
import CalendarView from "@/components/calendar/calendar-view";
import TaskModal from "@/components/calendar/task-modal";

export default function Calendar() {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState<"month" | "week" | "day">("month");
  const [filters, setFilters] = useState({
    taskType: "all",
    platform: "all",
    searchQuery: "",
  });

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <TopNavigation
          currentDate={currentDate}
          setCurrentDate={setCurrentDate}
          viewType={viewType}
          setViewType={setViewType}
          filters={filters}
          setFilters={setFilters}
          onCreateTask={() => {
            setSelectedTaskId(null);
            setIsTaskModalOpen(true);
          }}
        />
        
        <div className="flex flex-1">
          <CalendarView
            currentDate={currentDate}
            viewType={viewType}
            filters={filters}
            onTaskClick={(taskId) => {
              setSelectedTaskId(taskId);
              setIsTaskModalOpen(true);
            }}
            onTaskDrop={(taskId, newDate) => {
              // TODO: Implement drag and drop functionality
              console.log("Task dropped:", taskId, newDate);
            }}
          />
          
          <RightSidebar
            currentDate={currentDate}
            onTaskClick={(taskId) => {
              setSelectedTaskId(taskId);
              setIsTaskModalOpen(true);
            }}
          />
        </div>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setSelectedTaskId(null);
        }}
        taskId={selectedTaskId}
      />
    </div>
  );
}
