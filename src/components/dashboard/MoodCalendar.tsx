import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, startOfWeek, endOfWeek, isSameDay, getWeek } from "date-fns";

interface MoodEntry {
  date: Date;
  mood: string;
  note?: string;
}

interface MoodType {
  id: string;
  emoji: string;
  label: string;
  color: string;
  bgColor: string;
}

const moods: MoodType[] = [
  { id: "blooming", emoji: "🌸", label: "Blooming", color: "text-foreground", bgColor: "bg-blush" },
  { id: "radiant", emoji: "☀️", label: "Radiant", color: "text-foreground", bgColor: "bg-peach" },
  { id: "peaceful", emoji: "🌿", label: "Peaceful", color: "text-foreground", bgColor: "bg-sage" },
  { id: "grateful", emoji: "💜", label: "Grateful", color: "text-foreground", bgColor: "bg-lavender" },
  { id: "tired", emoji: "🌙", label: "Tired", color: "text-foreground", bgColor: "bg-lavender-deep" },
  { id: "anxious", emoji: "🌊", label: "Anxious", color: "text-foreground", bgColor: "bg-secondary" },
  { id: "reflective", emoji: "🦋", label: "Reflective", color: "text-foreground", bgColor: "bg-cream-deep" },
];

// Sample mood data
const sampleMoodEntries: MoodEntry[] = [
  { date: new Date(2025, 11, 1), mood: "blooming", note: "Started the month feeling great" },
  { date: new Date(2025, 11, 2), mood: "radiant" },
  { date: new Date(2025, 11, 3), mood: "peaceful", note: "Meditation helped" },
  { date: new Date(2025, 11, 4), mood: "grateful" },
  { date: new Date(2025, 11, 5), mood: "blooming" },
  { date: new Date(2025, 11, 6), mood: "tired", note: "Need more rest" },
  { date: new Date(2025, 11, 7), mood: "peaceful" },
  { date: new Date(2025, 11, 8), mood: "radiant" },
  { date: new Date(2025, 11, 9), mood: "grateful" },
  { date: new Date(2025, 11, 10), mood: "blooming" },
  { date: new Date(2025, 11, 11), mood: "reflective" },
  { date: new Date(2025, 11, 12), mood: "peaceful" },
  { date: new Date(2025, 11, 13), mood: "radiant" },
  { date: new Date(2025, 11, 14), mood: "blooming" },
  { date: new Date(2025, 11, 15), mood: "grateful", note: "Beautiful day with friends" },
  { date: new Date(2025, 11, 16), mood: "peaceful" },
  { date: new Date(2025, 11, 17), mood: "radiant" },
];

const MoodCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(sampleMoodEntries);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getMoodForDate = (date: Date) => {
    const entry = moodEntries.find(e => isSameDay(e.date, date));
    if (entry) {
      return moods.find(m => m.id === entry.mood);
    }
    return null;
  };

  const getEntryForDate = (date: Date) => {
    return moodEntries.find(e => isSameDay(e.date, date));
  };

  const handleDateClick = (date: Date) => {
    if (!isSameMonth(date, currentDate)) return;
    setSelectedDate(date);
    const entry = getEntryForDate(date);
    setSelectedMood(entry?.mood || null);
  };

  const handleMoodSelect = (moodId: string) => {
    if (!selectedDate) return;
    
    setSelectedMood(moodId);
    const existingIndex = moodEntries.findIndex(e => isSameDay(e.date, selectedDate));
    
    if (existingIndex >= 0) {
      const updated = [...moodEntries];
      updated[existingIndex] = { ...updated[existingIndex], mood: moodId };
      setMoodEntries(updated);
    } else {
      setMoodEntries([...moodEntries, { date: selectedDate, mood: moodId }]);
    }
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Calculate weekly summaries
  const getWeeklySummary = () => {
    const weeks: { weekNum: number; moods: { [key: string]: number }; dominantMood: MoodType | null }[] = [];
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });
    
    const weekGroups: { [key: number]: Date[] } = {};
    monthDays.forEach(day => {
      const weekNum = getWeek(day);
      if (!weekGroups[weekNum]) weekGroups[weekNum] = [];
      weekGroups[weekNum].push(day);
    });

    Object.entries(weekGroups).forEach(([weekNum, days]) => {
      const moodCounts: { [key: string]: number } = {};
      days.forEach(day => {
        const mood = getMoodForDate(day);
        if (mood) {
          moodCounts[mood.id] = (moodCounts[mood.id] || 0) + 1;
        }
      });

      let dominantMood: MoodType | null = null;
      let maxCount = 0;
      Object.entries(moodCounts).forEach(([moodId, count]) => {
        if (count > maxCount) {
          maxCount = count;
          dominantMood = moods.find(m => m.id === moodId) || null;
        }
      });

      weeks.push({ weekNum: parseInt(weekNum), moods: moodCounts, dominantMood });
    });

    return weeks;
  };

  const weeklySummaries = getWeeklySummary();

  // Calculate mood statistics
  const getMoodStats = () => {
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });
    const moodCounts: { [key: string]: number } = {};
    let totalEntries = 0;

    monthDays.forEach(day => {
      const mood = getMoodForDate(day);
      if (mood) {
        moodCounts[mood.id] = (moodCounts[mood.id] || 0) + 1;
        totalEntries++;
      }
    });

    return { moodCounts, totalEntries };
  };

  const { moodCounts, totalEntries } = getMoodStats();

  return (
    <div className="soft-card animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-2xl text-foreground">Mood Calendar</h2>
          <p className="text-sm text-muted-foreground mt-1">Track your emotional patterns</p>
        </div>
        <Sparkles className="w-6 h-6 text-primary" />
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button 
          onClick={prevMonth}
          className="p-2 rounded-full hover:bg-muted transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </button>
        <h3 className="font-serif text-xl text-foreground">
          {format(currentDate, "MMMM yyyy")}
        </h3>
        <button 
          onClick={nextMonth}
          className="p-2 rounded-full hover:bg-muted transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6">
        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            const mood = getMoodForDate(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isTodayDate = isToday(day);

            return (
              <button
                key={index}
                onClick={() => handleDateClick(day)}
                disabled={!isCurrentMonth}
                className={`
                  aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all duration-200 relative
                  ${!isCurrentMonth ? "opacity-30 cursor-default" : "cursor-pointer hover:scale-105"}
                  ${isSelected ? "ring-2 ring-primary ring-offset-2" : ""}
                  ${mood ? mood.bgColor : "bg-muted/30"}
                  ${isTodayDate && !mood ? "ring-2 ring-primary/50" : ""}
                `}
              >
                <span className={`text-sm font-medium ${mood ? mood.color : "text-foreground"}`}>
                  {format(day, "d")}
                </span>
                {mood && (
                  <span className="text-sm">{mood.emoji}</span>
                )}
                {isTodayDate && (
                  <div className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mood Selector */}
      {selectedDate && (
        <div className="mb-6 p-4 rounded-xl bg-muted/30">
          <p className="text-sm text-muted-foreground mb-3">
            How did you feel on <span className="font-medium text-foreground">{format(selectedDate, "MMMM d")}</span>?
          </p>
          <div className="flex flex-wrap gap-2">
            {moods.map(mood => (
              <button
                key={mood.id}
                onClick={() => handleMoodSelect(mood.id)}
                className={`
                  px-3 py-2 rounded-xl flex items-center gap-2 transition-all duration-200
                  ${selectedMood === mood.id 
                    ? `${mood.bgColor} shadow-card scale-105` 
                    : "bg-card hover:bg-muted"
                  }
                `}
              >
                <span>{mood.emoji}</span>
                <span className="text-sm text-foreground">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mood Legend */}
      <div className="mb-6">
        <p className="text-xs text-muted-foreground mb-2">Mood Legend</p>
        <div className="flex flex-wrap gap-2">
          {moods.map(mood => (
            <div key={mood.id} className="flex items-center gap-1.5">
              <div className={`w-4 h-4 rounded-md ${mood.bgColor}`} />
              <span className="text-xs text-muted-foreground">{mood.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Stats */}
      <div className="mb-6 p-4 rounded-xl gradient-cream">
        <h4 className="font-serif text-lg text-foreground mb-3">Monthly Overview</h4>
        <div className="flex items-center gap-4 flex-wrap">
          {moods.slice(0, 5).map(mood => {
            const count = moodCounts[mood.id] || 0;
            const percentage = totalEntries > 0 ? Math.round((count / totalEntries) * 100) : 0;
            return (
              <div key={mood.id} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg ${mood.bgColor} flex items-center justify-center`}>
                  <span>{mood.emoji}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{count} days</p>
                  <p className="text-xs text-muted-foreground">{percentage}%</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Summaries */}
      <div>
        <h4 className="font-serif text-lg text-foreground mb-3">Weekly Reflections</h4>
        <div className="space-y-2">
          {weeklySummaries.map((week, index) => (
            <div 
              key={week.weekNum}
              className={`
                p-3 rounded-xl flex items-center justify-between
                ${week.dominantMood ? week.dominantMood.bgColor + "/50" : "bg-muted/30"}
              `}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">Week {index + 1}</span>
                {week.dominantMood && (
                  <div className="flex items-center gap-1.5">
                    <span>{week.dominantMood.emoji}</span>
                    <span className="text-sm text-muted-foreground">
                      Mostly {week.dominantMood.label.toLowerCase()}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1">
                {Object.entries(week.moods).slice(0, 4).map(([moodId, count]) => {
                  const mood = moods.find(m => m.id === moodId);
                  return mood ? (
                    <div 
                      key={moodId}
                      className={`w-6 h-6 rounded-md ${mood.bgColor} flex items-center justify-center text-xs`}
                      title={`${mood.label}: ${count} days`}
                    >
                      {mood.emoji}
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspirational footer */}
      <div className="mt-6 pt-4 border-t border-border text-center">
        <p className="text-xs italic text-muted-foreground font-serif">
          "Every emotion is valid and temporary" <span className="ml-1">🦋</span>
        </p>
      </div>
    </div>
  );
};

export default MoodCalendar;
