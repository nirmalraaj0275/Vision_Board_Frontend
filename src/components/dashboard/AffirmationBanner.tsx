import { useState, useEffect } from "react";
import flowersSoft from "@/assets/flowers-soft.jpg";

const affirmations = [
  "I matter most",
  "Calm is a superpower",
  "Rest is productive",
  "Peace over pressure",
  "Soft life, strong mind",
  "I allow mutual effort and care",
  "My needs are valid",
  "I meet effort with effort",
];

const AffirmationBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % affirmations.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="soft-card relative overflow-hidden animate-fade-in"
      style={{ animationDelay: "0.15s" }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-20">
        <img 
          src={flowersSoft} 
          alt="" 
          className="w-full h-full object-cover rounded-full blur-sm"
        />
      </div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Daily Affirmation</p>
          <h3 className="font-serif text-2xl text-foreground italic">
            "{affirmations[currentIndex]}"
          </h3>
        </div>
        
        <div className="flex items-center gap-1.5">
          {affirmations.slice(0, 5).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                w-2 h-2 rounded-full transition-all duration-300
                ${index === currentIndex 
                  ? "bg-primary w-4" 
                  : "bg-muted hover:bg-primary/50"
                }
              `}
            />
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-2 left-4 text-xl opacity-30">🌿</div>
      <div className="absolute top-2 right-20 text-lg opacity-30">🦋</div>
    </div>
  );
};

export default AffirmationBanner;
