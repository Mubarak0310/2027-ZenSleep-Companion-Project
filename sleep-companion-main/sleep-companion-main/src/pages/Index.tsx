import ContextualNudges from "@/components/ContextualNudges";
import MicroHabits from "@/components/MicroHabits";
import BiometricDashboard from "@/components/BiometricDashboard";
import CircadianRhythm from "@/components/CircadianRhythm";
import SleepTrends from "@/components/SleepTrends";
import ProgressTracking from "@/components/ProgressTracking";
import { Moon, Heart, MessageCircle } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-night relative">
      <BiometricDashboard />
      <CircadianRhythm />
      <SleepTrends />
      <ContextualNudges />
      <MicroHabits />
      <ProgressTracking />

      {/* Footer */}
      <footer className="py-16 px-6 text-center">
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm font-body">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
          <span>for better sleep</span>
          <Moon className="w-4 h-4 text-primary" />
        </div>
      </footer>

      <Link
        to={`/chat${location.search}`}
        className="fixed bottom-6 right-6 p-4 rounded-full bg-primary text-primary-foreground shadow-2xl hover:bg-primary/90 hover:scale-110 active:scale-95 transition-all z-50 flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
      </Link>
    </div>
  );
};

export default Index;
