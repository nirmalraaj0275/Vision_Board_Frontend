import { Calendar, Settings, Bell, Search } from "lucide-react";

const DashboardHeader = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const getGreeting = () => {
    const hour = today.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <header className="px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-serif text-foreground">
          {getGreeting()}, SAN <span className="text-2xl">🌸</span>
        </h1>
        <p className="text-muted-foreground mt-1 font-sans text-sm">
          Your soft life dashboard awaits
        </p>
      </div>

      <div className="flex items-center gap-3" style={{ animationDelay: "0.1s" }}>
        <div className="date-pill">
          <Calendar className="w-4 h-4 text-primary" />
          <span className="text-foreground">{formattedDate}</span>
          <span className="text-lg">☁️</span>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-full bg-card shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5">
            <Search className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2.5 rounded-full bg-card shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5">
            <Bell className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2.5 rounded-full bg-card shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
