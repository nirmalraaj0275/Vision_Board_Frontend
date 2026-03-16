import { useState } from "react";
import { Check, MoreHorizontal, Flame } from "lucide-react";

interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  streak?: number;
}

const initialItems: ChecklistItem[] = [
  { id: "1", text: "Less artificial stimulation", completed: true },
  { id: "2", text: "Practice silence time", completed: true, streak: 2 },
  { id: "3", text: "Invest in what I love", completed: false, streak: 3 },
  { id: "4", text: "Morning gratitude ritual", completed: false },
  { id: "5", text: "Digital sunset at 9pm", completed: true, streak: 5 },
];

const VisionChecklist = () => {
  const [items, setItems] = useState(initialItems);

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const completedCount = items.filter(item => item.completed).length;

  return (
    <div className="soft-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif text-xl text-foreground">Vision Board</h2>
        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
            <svg className="w-4 h-4 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </button>
          <button className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
          <span>{completedCount} of {items.length} complete</span>
          <span>{Math.round((completedCount / items.length) * 100)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(completedCount / items.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Checklist items */}
      <div className="space-y-1">
        {items.map((item) => (
          <div 
            key={item.id}
            className="checklist-item"
            onClick={() => toggleItem(item.id)}
          >
            <div className={`
              w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
              ${item.completed 
                ? "bg-primary border-primary" 
                : "border-border hover:border-primary/50"
              }
            `}>
              {item.completed && <Check className="w-3 h-3 text-primary-foreground" />}
            </div>
            
            <span className={`flex-1 text-sm ${item.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
              {item.text}
            </span>

            {item.streak && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-peach text-xs text-foreground">
                <Flame className="w-3 h-3" />
                <span>{item.streak}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add new item */}
      <button className="mt-3 w-full py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors flex items-center justify-center gap-2">
        <span className="text-lg">+</span>
        Add intention
      </button>
    </div>
  );
};

export default VisionChecklist;
