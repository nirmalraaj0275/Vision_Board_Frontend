import { useState } from "react";

const moodEmojis = [
  { emoji: "🌸", label: "Blooming" },
  { emoji: "☀️", label: "Radiant" },
  { emoji: "🌿", label: "Growing" },
  { emoji: "💜", label: "Grateful" },
  { emoji: "🦋", label: "Free" },
];

const ReflectionArea = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(2);
  const [reflection, setReflection] = useState("Silence is also communication...");

  return (
    <div className="soft-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
      <h2 className="font-serif text-xl text-foreground mb-4">Reflection</h2>
      
      {/* Mood selector */}
      <div className="mb-4">
        <p className="text-xs text-muted-foreground mb-2">How are you feeling?</p>
        <div className="flex items-center gap-2">
          {moodEmojis.map((mood, index) => (
            <button
              key={index}
              onClick={() => setSelectedMood(index)}
              className={`
                w-9 h-9 rounded-full flex items-center justify-center text-lg transition-all duration-200
                ${selectedMood === index 
                  ? "bg-primary shadow-card scale-110" 
                  : "bg-muted hover:bg-muted/80 hover:scale-105"
                }
              `}
              title={mood.label}
            >
              {mood.emoji}
            </button>
          ))}
        </div>
        {selectedMood !== null && (
          <p className="text-xs text-primary mt-2 font-medium">
            Feeling {moodEmojis[selectedMood].label.toLowerCase()} today
          </p>
        )}
      </div>

      {/* Journal entry */}
      <div>
        <p className="text-xs text-muted-foreground mb-2">Today in words...</p>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="What's on your heart today?"
          className="w-full h-24 p-3 bg-muted/50 rounded-xl text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all font-sans"
        />
      </div>

      {/* Decorative quote */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs italic text-muted-foreground font-serif">
          "My needs are valid. I meet effort with effort." 
          <span className="ml-2 not-italic">🌷</span>
        </p>
      </div>
    </div>
  );
};

export default ReflectionArea;
