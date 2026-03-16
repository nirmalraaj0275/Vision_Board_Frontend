import { useState } from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import NavigationTabs from "@/components/dashboard/NavigationTabs";
import VisionBoard from "@/components/dashboard/VisionBoard";
import VisionChecklist from "@/components/dashboard/VisionChecklist";
import ReflectionArea from "@/components/dashboard/ReflectionArea";
import PrioritiesChart from "@/components/dashboard/PrioritiesChart";
import KanbanBoard from "@/components/dashboard/KanbanBoard";
import AffirmationBanner from "@/components/dashboard/AffirmationBanner";
import MoodCalendar from "@/components/dashboard/MoodCalendar";

const Index = () => {
  const [activeTab, setActiveTab] = useState("work");

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blush/20 blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-lavender/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-sage/15 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto pb-10">
        {/* Header */}
        <DashboardHeader />

        {/* Affirmation Banner */}
        <div className="px-6 mb-4">
          <AffirmationBanner />
        </div>

        {/* Navigation Tabs */}
        <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Dashboard Grid */}
        <div className="px-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Vision Board */}
          <div className="lg:col-span-2">
            <VisionBoard />
          </div>

          {/* Right Column - Priorities */}
          <div>
            <PrioritiesChart />
          </div>

          {/* Mood Calendar - Full Width */}
          <div className="lg:col-span-2">
            <MoodCalendar />
          </div>

          {/* Right Column - Quick Stats & Reflection */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="soft-card animate-fade-in" style={{ animationDelay: "0.45s" }}>
              <h3 className="font-serif text-lg text-foreground mb-4">Quick Intentions</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-blush/30">
                  <span className="text-xl">💝</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">I Matter Most</p>
                    <p className="text-xs text-muted-foreground">Core belief</p>
                  </div>
                  <span className="ml-auto text-sm font-medium text-foreground">60%</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-sage/30">
                  <span className="text-xl">🌿</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">Essential Care</p>
                    <p className="text-xs text-muted-foreground">Daily focus</p>
                  </div>
                  <span className="ml-auto text-sm font-medium text-foreground">15%</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-lavender/30">
                  <span className="text-xl">☮️</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">Peace of Mind</p>
                    <p className="text-xs text-muted-foreground">Mental clarity</p>
                  </div>
                  <span className="ml-auto text-sm font-medium text-foreground">15%</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-cream-deep/50">
                  <span className="text-xl">💰</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">Asset Building</p>
                    <p className="text-xs text-muted-foreground">Financial growth</p>
                  </div>
                  <span className="ml-auto text-sm font-medium text-foreground">10%</span>
                </div>
              </div>
            </div>

            <ReflectionArea />
          </div>

          {/* Second Row */}
          <div>
            <VisionChecklist />
          </div>

          {/* Kanban Board - Full Width */}
          <div className="lg:col-span-3">
            <KanbanBoard />
          </div>
        </div>

        {/* Footer decoration */}
        <div className="mt-10 text-center text-muted-foreground text-sm">
          <p className="font-serif italic">
            "Soft life, strong mind" <span className="ml-2">🌸</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
