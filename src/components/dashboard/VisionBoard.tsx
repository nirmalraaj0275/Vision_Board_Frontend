import cozyWorkspace from "@/assets/cozy-workspace.jpg";
import yogaPeace from "@/assets/yoga-peace.jpg";
import flowersSoft from "@/assets/flowers-soft.jpg";
import peacefulRest from "@/assets/peaceful-rest.jpg";

const affirmations = [
  { text: "I matter most", color: "gradient-blush" },
  { text: "Calm is a superpower", color: "gradient-lavender" },
  { text: "Rest is productive", color: "gradient-sage" },
  { text: "Peace over pressure", color: "gradient-cream" },
  { text: "Soft life, strong mind", color: "gradient-blush" },
];

const VisionBoard = () => {
  return (
    <div className="soft-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-serif text-xl text-foreground">2025 Vision</h2>
          <p className="text-sm text-muted-foreground">Soft Life ♥ Aligned Living</p>
        </div>
        <span className="text-2xl">✨</span>
      </div>

      {/* Vision Board Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {/* Large workspace image */}
        <div className="col-span-2 row-span-2 relative vision-image group">
          <img 
            src={cozyWorkspace} 
            alt="Cozy workspace" 
            className="w-full h-48 object-cover rounded-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-sm font-serif italic text-card bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-lg inline-block">
              "It's okay to be nervous; I am learning"
            </p>
          </div>
        </div>

        {/* Small image 1 */}
        <div className="vision-image">
          <img 
            src={yogaPeace} 
            alt="Peaceful yoga" 
            className="w-full h-[94px] object-cover rounded-xl"
          />
        </div>

        {/* Affirmation card */}
        <div className="gradient-lavender rounded-xl p-3 flex items-center justify-center">
          <p className="font-serif text-sm text-center text-foreground italic">
            Calm is<br />a superpower
          </p>
        </div>

        {/* Bottom row */}
        <div className="vision-image">
          <img 
            src={peacefulRest} 
            alt="Peaceful rest" 
            className="w-full h-24 object-cover rounded-xl"
          />
        </div>

        <div className="gradient-sage rounded-xl p-3 flex flex-col items-center justify-center text-center">
          <p className="font-serif text-lg font-semibold text-foreground">REST</p>
          <p className="font-serif text-xs text-foreground">IS</p>
          <p className="font-serif text-lg font-semibold text-foreground">PRODUCTIVE</p>
        </div>

        <div className="vision-image">
          <img 
            src={flowersSoft} 
            alt="Soft flowers" 
            className="w-full h-24 object-cover rounded-xl"
          />
        </div>
      </div>

      {/* Affirmations row */}
      <div className="flex flex-wrap gap-2">
        {affirmations.slice(0, 3).map((affirmation, index) => (
          <div 
            key={index}
            className={`affirmation-card ${affirmation.color} text-foreground text-xs`}
          >
            "{affirmation.text}"
          </div>
        ))}
      </div>

      {/* Decorative elements */}
      <div className="mt-4 flex items-center gap-2 text-muted-foreground text-xs">
        <span>🌿</span>
        <span>I allow mutual effort and care</span>
        <span className="ml-auto">🦋</span>
      </div>
    </div>
  );
};

export default VisionBoard;
