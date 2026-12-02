import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Trash2, Wind, Sparkles, Heart, CloudRain, Smile, Frown, Meh } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import CrisisResources from "./CrisisResources";
import BreathingExercise from "./BreathingExercise";
import { streamChat } from "@/lib/chat-service";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const CRISIS_KEYWORDS = [
  "suicide",
  "kill myself",
  "end my life",
  "want to die",
  "self-harm",
  "self harm",
  "hurt myself",
  "cutting",
  "don't want to live",
  "no reason to live",
  "better off dead",
];

const conversationStarters = [
  { icon: CloudRain, text: "I've been feeling overwhelmed lately", color: "bg-soft-blue/20 hover:bg-soft-blue/30" },
  { icon: Heart, text: "I need to talk through something", color: "bg-lavender/20 hover:bg-lavender/30" },
  { icon: Sparkles, text: "I want to explore my feelings", color: "bg-sage/20 hover:bg-sage/30" },
  { icon: Meh, text: "I'm not sure how I'm feeling", color: "bg-primary/10 hover:bg-primary/20" },
];

const moodOptions = [
  { icon: Smile, label: "Good", value: "good", color: "text-sage" },
  { icon: Meh, label: "Okay", value: "okay", color: "text-soft-blue" },
  { icon: Frown, label: "Struggling", value: "struggling", color: "text-lavender" },
];

const quickActions = [
  { label: "Breathing exercise", action: "breathe" },
  { label: "Wellness check", action: "assessment" },
  { label: "I need support", action: "support" },
];

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showCrisisResources, setShowCrisisResources] = useState(false);
  const [showBreathing, setShowBreathing] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [showMoodCheck, setShowMoodCheck] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const checkForCrisisKeywords = (text: string): boolean => {
    const lowerText = text.toLowerCase();
    return CRISIS_KEYWORDS.some((keyword) => lowerText.includes(keyword));
  };

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (!textToSend || isLoading) return;

    setInput("");
    setShowMoodCheck(false);
    
    // Add mood context if selected
    let contextualMessage = textToSend;
    if (selectedMood && messages.length === 0) {
      const moodContext = {
        good: "I'm feeling relatively good today. ",
        okay: "I'm feeling okay, not great but not terrible. ",
        struggling: "I'm having a hard time right now. ",
      };
      contextualMessage = (moodContext[selectedMood as keyof typeof moodContext] || "") + textToSend;
    }
    
    const newMessages: Message[] = [...messages, { role: "user", content: textToSend }];
    setMessages(newMessages);

    // Check for crisis keywords
    if (checkForCrisisKeywords(textToSend)) {
      setShowCrisisResources(true);
    }

    setIsLoading(true);

    try {
      let assistantContent = "";
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      await streamChat({
        messages: [...messages, { role: "user", content: contextualMessage }],
        showCrisisSupport: showCrisisResources || checkForCrisisKeywords(textToSend),
        onDelta: (delta) => {
          assistantContent += delta;
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: "assistant",
              content: assistantContent,
            };
            return updated;
          });
        },
        onDone: () => {},
        onError: (errorMsg) => {
          toast({
            variant: "destructive",
            title: "Something went wrong",
            description: errorMsg,
          });
          setMessages((prev) => prev.filter((m) => m.content !== ""));
        },
      });
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: "I couldn't process your message. Please try again.",
      });
      setMessages((prev) => prev.filter((m) => m.content !== ""));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearSession = () => {
    setMessages([]);
    setShowCrisisResources(false);
    setSelectedMood(null);
    setShowMoodCheck(true);
    toast({
      title: "Session cleared",
      description: "Your conversation has been cleared. This space is yours.",
    });
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "breathe":
        setShowBreathing(true);
        break;
      case "assessment":
        // Navigate handled by Link
        break;
      case "support":
        handleSend("I'm struggling right now and could use some support.");
        break;
    }
  };

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    toast({
      title: "Thanks for sharing",
      description: "Lumina will keep this in mind during your conversation.",
    });
  };

  return (
    <>
      {showBreathing && <BreathingExercise onClose={() => setShowBreathing(false)} />}
      
      <div className="flex flex-col h-[calc(100vh-4rem)] max-w-6xl mx-auto px-4 md:px-8">
        {/* Header controls */}
        <div className="flex items-center justify-between py-3 border-b border-border/50">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBreathing(true)}
            className="text-muted-foreground hover:text-primary transition-colors gap-2"
          >
            <Wind className="h-4 w-4" />
            <span className="hidden sm:inline">Breathe with me</span>
          </Button>

          <div className="flex items-center gap-2">
            {quickActions.map((action) => (
              action.action === "assessment" ? (
                <Link key={action.action} to="/wellness-check">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-primary transition-colors text-xs"
                  >
                    {action.label}
                  </Button>
                </Link>
              ) : (
                <Button
                  key={action.action}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleQuickAction(action.action)}
                  className="text-muted-foreground hover:text-primary transition-colors text-xs hidden md:inline-flex"
                >
                  {action.label}
                </Button>
              )
            ))}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearSession}
            className="text-muted-foreground hover:text-destructive transition-colors gap-2"
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-fade-in-up">
              <div className="w-20 h-20 rounded-full gradient-breathing opacity-60 animate-pulse-soft" />
              
              <div className="space-y-2 max-w-md">
                <h2 className="text-xl font-medium text-foreground">
                  Hello, I'm Lumina
                </h2>
                <p className="text-muted-foreground">
                  I'm here to listen and be a thoughtful companion. 
                  Share what's on your mind—there's no judgment here.
                </p>
              </div>

              {/* Mood Check-in */}
              {showMoodCheck && (
                <div className="space-y-3 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                  <p className="text-sm text-muted-foreground">How are you feeling right now?</p>
                  <div className="flex gap-3 justify-center">
                    {moodOptions.map((mood) => (
                      <button
                        key={mood.value}
                        onClick={() => handleMoodSelect(mood.value)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 ${
                          selectedMood === mood.value
                            ? "bg-primary/10 border-primary shadow-md scale-105"
                            : "bg-card/50 border-border/50 hover:bg-card hover:border-border hover:scale-105"
                        }`}
                      >
                        <mood.icon className={`w-8 h-8 ${mood.color}`} />
                        <span className="text-xs text-muted-foreground">{mood.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Conversation Starters */}
              <div className="space-y-3 w-full max-w-lg animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <p className="text-sm text-muted-foreground">Or start with one of these:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {conversationStarters.map((starter, index) => (
                    <button
                      key={index}
                      onClick={() => handleSend(starter.text)}
                      disabled={isLoading}
                      className={`flex items-center gap-3 p-4 rounded-2xl ${starter.color} border border-border/30 text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-md disabled:opacity-50`}
                    >
                      <starter.icon className="w-5 h-5 text-foreground/70 shrink-0" />
                      <span className="text-sm text-foreground/80">{starter.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <ChatMessage key={index} role={message.role} content={message.content} />
          ))}

          {showCrisisResources && <CrisisResources />}

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <TypingIndicator />
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Inline suggestions after messages */}
        {messages.length > 0 && messages.length < 6 && !isLoading && (
          <div className="flex flex-wrap gap-2 pb-3 animate-fade-in-up">
            <span className="text-xs text-muted-foreground self-center">Try:</span>
            {["Tell me more", "What should I do?", "I need to vent"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSend(suggestion)}
                className="text-xs px-3 py-1.5 rounded-full bg-card border border-border/50 text-muted-foreground hover:bg-primary/10 hover:text-foreground hover:border-primary/30 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {/* Input area */}
        <div className="py-4 border-t border-border/50 bg-background/80 backdrop-blur-sm">
          <div className="flex gap-3 items-end">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Share what's on your mind..."
              className="min-h-[52px] max-h-32 resize-none bg-card border-border/50 focus-visible:ring-primary/30 rounded-xl"
              disabled={isLoading}
            />
            <Button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              size="icon"
              className="h-[52px] w-[52px] rounded-xl shrink-0 transition-all hover:scale-105"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Lumina is a thought partner, not a medical professional. 
            For emergencies, please contact a crisis helpline.
          </p>
        </div>
      </div>
    </>
  );
};

export default ChatInterface;
