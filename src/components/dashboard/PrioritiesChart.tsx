import { Heart, Sparkles, Briefcase, Leaf, Coffee } from "lucide-react";

interface Priority {
  label: string;
  percentage: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

const priorities: Priority[] = [
  { label: "Self-care", percentage: 30, color: "hsl(350 60% 75%)", icon: Heart },
  { label: "Health", percentage: 25, color: "hsl(140 30% 70%)", icon: Leaf },
  { label: "Work", percentage: 20, color: "hsl(35 50% 75%)", icon: Briefcase },
  { label: "Peace", percentage: 15, color: "hsl(270 40% 80%)", icon: Sparkles },
  { label: "Fun", percentage: 10, color: "hsl(25 70% 80%)", icon: Coffee },
];

const PrioritiesChart = () => {
  // Calculate stroke dasharray for donut chart
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercentage = 0;

  return (
    <div className="soft-card animate-fade-in" style={{ animationDelay: "0.5s" }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif text-xl text-foreground">Priorities & Allocation</h2>
        <span className="text-lg">💝</span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Donut Chart */}
        <div className="relative">
          <svg width="180" height="180" viewBox="0 0 200 200">
            {priorities.map((priority, index) => {
              const strokeDasharray = (priority.percentage / 100) * circumference;
              const strokeDashoffset = -(cumulativePercentage / 100) * circumference;
              cumulativePercentage += priority.percentage;

              return (
                <circle
                  key={index}
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke={priority.color}
                  strokeWidth="24"
                  strokeDasharray={`${strokeDasharray} ${circumference}`}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 100 100)"
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Heart className="w-8 h-8 text-primary mb-1" />
            <p className="font-serif text-sm text-foreground">I Matter</p>
            <p className="font-serif text-sm text-foreground">Most</p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2">
          {priorities.map((priority, index) => {
            const Icon = priority.icon;
            return (
              <div key={index} className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: priority.color }}
                >
                  <Icon className="w-4 h-4 text-foreground" />
                </div>
                <span className="flex-1 text-sm text-foreground">{priority.label}</span>
                <span className="text-sm font-medium text-foreground">{priority.percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inspiring text */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-center text-muted-foreground font-serif italic">
          "Allocate energy where it matters most" 🌻
        </p>
      </div>
    </div>
  );
};

export default PrioritiesChart;
