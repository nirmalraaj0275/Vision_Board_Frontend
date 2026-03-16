import { useState } from "react";
import { Briefcase, Heart, Wallet, Leaf, Sparkles, MoreHorizontal } from "lucide-react";

interface Tab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const tabs: Tab[] = [
  { id: "work", label: "Work", icon: Briefcase, color: "bg-blush" },
  { id: "health", label: "Health", icon: Leaf, color: "bg-sage" },
  { id: "money", label: "Money", icon: Wallet, color: "bg-cream-deep" },
  { id: "peace", label: "Peace", icon: Sparkles, color: "bg-lavender" },
  { id: "love", label: "Love", icon: Heart, color: "bg-rose" },
];

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const NavigationTabs = ({ activeTab, onTabChange }: NavigationTabsProps) => {
  return (
    <nav className="px-6 py-4">
      <div className="flex items-center gap-2 flex-wrap">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                tab-pill flex items-center gap-2
                ${isActive 
                  ? "tab-pill-active" 
                  : "bg-card text-muted-foreground hover:bg-muted"
                }
              `}
            >
              <span className={`w-5 h-5 rounded-full ${tab.color} flex items-center justify-center`}>
                <Icon className="w-3 h-3 text-foreground" />
              </span>
              {tab.label}
            </button>
          );
        })}
        
        <button className="p-2 rounded-full bg-card text-muted-foreground hover:bg-muted transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default NavigationTabs;
