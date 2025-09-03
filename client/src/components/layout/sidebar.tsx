import { Calendar, BarChart3, Settings, Home } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const taskCategories = [
  { name: "Content Marketing", color: "bg-indigo-600" },
  { name: "SEO", color: "bg-emerald-600" },
  { name: "Advertising", color: "bg-red-600" },
  { name: "Social Media", color: "bg-purple-600" },
  { name: "Email Marketing", color: "bg-orange-600" },
];

const navigationItems = [
  { path: "/", icon: Calendar, label: "Calendar" },
  { path: "/dashboard", icon: Home, label: "Dashboard" },
  { path: "/analytics", icon: BarChart3, label: "Analytics" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col" data-testid="sidebar">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-lg text-foreground">MarketCal</h1>
            <p className="text-xs text-muted-foreground">Marketing Planner</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={cn(
              "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
              location === item.path || (item.path === "/" && location === "/calendar")
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
            data-testid={`nav-${item.label.toLowerCase()}`}
          >
            <item.icon className="w-5 h-5" />
            <span className={location === item.path || (item.path === "/" && location === "/calendar") ? "font-medium" : ""}>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Task Categories */}
      <div className="p-4 border-t border-border">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Task Categories</h3>
        <div className="space-y-2 text-sm">
          {taskCategories.map((category) => (
            <div key={category.name} className="flex items-center space-x-2">
              <div className={cn("w-3 h-3 rounded-full", category.color)} />
              <span>{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
