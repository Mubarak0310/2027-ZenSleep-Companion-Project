import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface BreathingExerciseProps {
  onClose: () => void;
}

type BreathingPhase = "inhale" | "hold" | "exhale" | "rest";

const BreathingExercise = ({ onClose }: BreathingExerciseProps) => {
  const [phase, setPhase] = useState<BreathingPhase>("inhale");
  const [cycleCount, setCycleCount] = useState(0);

  const phaseDurations: Record<BreathingPhase, number> = {
    inhale: 4000,
    hold: 4000,
    exhale: 4000,
    rest: 2000,
  };

  const phaseMessages: Record<BreathingPhase, string> = {
    inhale: "Breathe in...",
    hold: "Hold...",
    exhale: "Breathe out...",
    rest: "Rest...",
  };

  const getNextPhase = useCallback((current: BreathingPhase): BreathingPhase => {
    switch (current) {
      case "inhale":
        return "hold";
      case "hold":
        return "exhale";
      case "exhale":
        return "rest";
      case "rest":
        return "inhale";
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = getNextPhase(phase);
      setPhase(next);
      if (next === "inhale") {
        setCycleCount((prev) => prev + 1);
      }
    }, phaseDurations[phase]);

    return () => clearTimeout(timer);
  }, [phase, getNextPhase, phaseDurations]);

  const getCircleScale = () => {
    switch (phase) {
      case "inhale":
        return "scale-150";
      case "hold":
        return "scale-150";
      case "exhale":
        return "scale-100";
      case "rest":
        return "scale-100";
    }
  };

  const getCircleOpacity = () => {
    switch (phase) {
      case "inhale":
        return "opacity-100";
      case "hold":
        return "opacity-90";
      case "exhale":
        return "opacity-70";
      case "rest":
        return "opacity-60";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center gradient-zen">
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
      >
        <X className="h-6 w-6" />
      </Button>

      <div className="flex flex-col items-center gap-12">
        <div className="relative flex items-center justify-center">
          {/* Outer glow */}
          <div
            className={`absolute w-48 h-48 rounded-full gradient-breathing blur-xl transition-all duration-[4000ms] ease-in-out ${getCircleScale()} ${getCircleOpacity()}`}
          />
          
          {/* Main breathing circle */}
          <div
            className={`relative w-40 h-40 rounded-full gradient-breathing shadow-lg transition-all duration-[4000ms] ease-in-out ${getCircleScale()} ${getCircleOpacity()}`}
          >
            <div className="absolute inset-4 rounded-full bg-background/20 backdrop-blur-sm" />
          </div>
        </div>

        <div className="text-center space-y-4">
          <p className="text-2xl font-medium text-foreground animate-fade-in-up">
            {phaseMessages[phase]}
          </p>
          <p className="text-sm text-muted-foreground">
            Cycle {cycleCount + 1}
          </p>
        </div>

        <p className="text-sm text-muted-foreground max-w-xs text-center">
          Take your time. When you're ready, click anywhere outside or the X to return.
        </p>
      </div>
    </div>
  );
};

export default BreathingExercise;
