import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, RotateCcw, MessageCircle } from "lucide-react";

interface Question {
  id: number;
  text: string;
  category: "mood" | "anxiety" | "energy" | "sleep" | "connection";
}

interface Answer {
  value: number;
  label: string;
}

const questions: Question[] = [
  { id: 1, text: "Over the past two weeks, how often have you felt down, sad, or hopeless?", category: "mood" },
  { id: 2, text: "How often have you felt little interest or pleasure in doing things you usually enjoy?", category: "mood" },
  { id: 3, text: "How frequently have you felt nervous, anxious, or on edge?", category: "anxiety" },
  { id: 4, text: "How often have you found it hard to stop or control worrying?", category: "anxiety" },
  { id: 5, text: "How would you describe your energy levels lately?", category: "energy" },
  { id: 6, text: "How often have you felt tired or had little energy, even after rest?", category: "energy" },
  { id: 7, text: "How has your sleep been over the past two weeks?", category: "sleep" },
  { id: 8, text: "How often have you had trouble falling asleep, staying asleep, or sleeping too much?", category: "sleep" },
  { id: 9, text: "How connected do you feel to the people around you?", category: "connection" },
  { id: 10, text: "How often have you felt isolated or alone, even when with others?", category: "connection" },
];

const answerOptions: Answer[] = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
];

type ResultLevel = "thriving" | "managing" | "struggling" | "needsSupport";

interface ResultInfo {
  level: ResultLevel;
  title: string;
  description: string;
  suggestions: string[];
  color: string;
}

const getResultInfo = (score: number): ResultInfo => {
  const percentage = (score / 30) * 100;
  
  if (percentage <= 20) {
    return {
      level: "thriving",
      title: "You seem to be doing well",
      description: "Based on your responses, you appear to be in a good place emotionally. It's wonderful that you're checking in with yourself—self-awareness is a strength.",
      suggestions: [
        "Continue the habits that support your wellbeing",
        "Consider journaling to maintain this positive state",
        "Share your strategies with others who might benefit",
      ],
      color: "bg-sage",
    };
  } else if (percentage <= 45) {
    return {
      level: "managing",
      title: "You're managing, with some challenges",
      description: "Your responses suggest you're experiencing some difficulties, but you're coping. This is a normal part of life, and it's good that you're paying attention to how you feel.",
      suggestions: [
        "Try the breathing exercise in Lumina when stress builds",
        "Reach out to a friend or loved one for connection",
        "Consider establishing a calming daily routine",
      ],
      color: "bg-soft-blue",
    };
  } else if (percentage <= 70) {
    return {
      level: "struggling",
      title: "You may be going through a difficult time",
      description: "Your responses indicate you might be experiencing significant challenges right now. Please know that what you're feeling is valid, and support is available.",
      suggestions: [
        "Talk to someone you trust about how you're feeling",
        "Consider speaking with a mental health professional",
        "Practice self-compassion—healing takes time",
        "Use Lumina to process your thoughts when you need to",
      ],
      color: "bg-lavender",
    };
  } else {
    return {
      level: "needsSupport",
      title: "It sounds like you could use some support",
      description: "Based on your responses, you may be experiencing significant distress. Please remember that you don't have to face this alone. Reaching out for help is a sign of strength, not weakness.",
      suggestions: [
        "Please consider reaching out to a mental health professional",
        "Talk to someone you trust—a friend, family member, or counselor",
        "If you're in crisis, please contact a helpline (resources below)",
        "Be gentle with yourself right now",
      ],
      color: "bg-primary",
    };
  }
};

const MentalHealthTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [started, setStarted] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
  const resultInfo = getResultInfo(totalScore);

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [questions[currentQuestion].id]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setStarted(false);
  };

  const currentAnswer = answers[questions[currentQuestion]?.id];

  if (!started) {
    return (
      <>
        <Helmet>
          <title>Mental Wellness Check-In | Lumina</title>
          <meta name="description" content="Take a gentle self-reflection assessment to understand your current mental and emotional state." />
        </Helmet>

        <div className="min-h-screen gradient-zen">
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-lavender/20 blur-3xl animate-float" />
            <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-soft-blue/20 blur-3xl animate-float" style={{ animationDelay: "-1.5s" }} />
          </div>

          <header className="relative z-10 px-6 py-4 border-b border-border/30 bg-background/60 backdrop-blur-md">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <Link to="/" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Home</span>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-breathing shadow-md" />
                <h1 className="text-xl font-semibold text-foreground">Lumina</h1>
              </div>
              <div className="w-16" />
            </div>
          </header>

          <main className="relative z-10 px-6 py-16 max-w-2xl mx-auto">
            <div className="text-center space-y-8 animate-fade-in-up">
              <div className="w-20 h-20 rounded-full gradient-breathing mx-auto opacity-70 animate-pulse-soft" />
              
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl font-semibold text-foreground">
                  Wellness Check-In
                </h1>
                <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
                  Take a few moments to reflect on how you've been feeling lately. 
                  This gentle assessment helps you understand your current emotional state.
                </p>
              </div>

              <Card className="border-border/50 bg-card/80 backdrop-blur-sm text-left">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-medium text-foreground">Before you begin:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      This is a self-reflection tool, not a clinical diagnosis
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      Answer based on how you've felt over the past two weeks
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      There are no right or wrong answers—just honest reflection
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      Your responses are not stored and remain completely private
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Button 
                size="lg" 
                onClick={() => setStarted(true)}
                className="rounded-full px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Begin Check-In
              </Button>

              <p className="text-xs text-muted-foreground">
                Takes about 3-5 minutes
              </p>
            </div>
          </main>
        </div>
      </>
    );
  }

  if (showResults) {
    return (
      <>
        <Helmet>
          <title>Your Results | Lumina Wellness Check-In</title>
        </Helmet>

        <div className="min-h-screen gradient-zen">
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-lavender/20 blur-3xl animate-float" />
            <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-soft-blue/20 blur-3xl animate-float" style={{ animationDelay: "-1.5s" }} />
          </div>

          <header className="relative z-10 px-6 py-4 border-b border-border/30 bg-background/60 backdrop-blur-md">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <Link to="/" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Home</span>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-breathing shadow-md" />
                <h1 className="text-xl font-semibold text-foreground">Lumina</h1>
              </div>
              <div className="w-16" />
            </div>
          </header>

          <main className="relative z-10 px-6 py-12 max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-6 animate-fade-in-up">
              <div className={`w-20 h-20 rounded-full ${resultInfo.color} mx-auto opacity-80 shadow-lg`} />
              
              <div className="space-y-3">
                <h1 className="text-2xl md:text-3xl font-semibold text-foreground">
                  {resultInfo.title}
                </h1>
                <p className="text-muted-foreground leading-relaxed">
                  {resultInfo.description}
                </p>
              </div>
            </div>

            <Card className="border-border/50 bg-card/80 backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-medium text-foreground">Suggestions for you:</h3>
                <ul className="space-y-3">
                  {resultInfo.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs text-primary font-medium">{index + 1}</span>
                      </span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {resultInfo.level === "needsSupport" && (
              <Card className="border-destructive/30 bg-destructive/5 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <CardContent className="p-6 space-y-3">
                  <h3 className="font-medium text-foreground">Crisis Resources</h3>
                  <p className="text-sm text-muted-foreground">
                    If you're in crisis or need immediate support, please reach out:
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>USA:</strong> 988 (Suicide & Crisis Lifeline)</p>
                    <p><strong>UK:</strong> 116 123 (Samaritans)</p>
                    <p><strong>International:</strong> findahelpline.com</p>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="outline" onClick={handleRestart} className="rounded-full gap-2">
                <RotateCcw className="w-4 h-4" />
                Take Again
              </Button>
              <Link to="/chat">
                <Button className="rounded-full gap-2 w-full sm:w-auto">
                  <MessageCircle className="w-4 h-4" />
                  Talk to Lumina
                </Button>
              </Link>
            </div>

            <p className="text-xs text-muted-foreground text-center pt-4">
              This assessment is for self-reflection purposes only and is not a substitute for professional mental health evaluation.
            </p>
          </main>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Question ${currentQuestion + 1} of ${questions.length} | Lumina Wellness Check-In`}</title>
      </Helmet>

      <div className="min-h-screen gradient-zen">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-lavender/20 blur-3xl animate-float" />
          <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-soft-blue/20 blur-3xl animate-float" style={{ animationDelay: "-1.5s" }} />
        </div>

        <header className="relative z-10 px-6 py-4 border-b border-border/30 bg-background/60 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <button 
              onClick={handleRestart}
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Start Over</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-breathing shadow-md" />
              <h1 className="text-xl font-semibold text-foreground">Lumina</h1>
            </div>
            <div className="w-20" />
          </div>
        </header>

        <main className="relative z-10 px-6 py-12 max-w-2xl mx-auto space-y-8">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question */}
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm animate-fade-in-up">
            <CardContent className="p-8 space-y-8">
              <p className="text-lg md:text-xl text-foreground leading-relaxed text-center">
                {questions[currentQuestion].text}
              </p>

              <div className="space-y-3">
                {answerOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-200 border ${
                      currentAnswer === option.value
                        ? "bg-primary/10 border-primary text-foreground"
                        : "bg-background/50 border-border/50 text-muted-foreground hover:bg-background/80 hover:border-border"
                    }`}
                  >
                    <span className="text-sm md:text-base">{option.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="ghost"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentAnswer === undefined}
              className="gap-2 rounded-full px-6"
            >
              {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </main>
      </div>
    </>
  );
};

export default MentalHealthTest;
