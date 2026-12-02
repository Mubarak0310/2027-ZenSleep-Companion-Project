import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import ChatInterface from "@/components/ChatInterface";
import { ChevronLeft } from "lucide-react";

const Chat = () => {
  return (
    <>
      <Helmet>
        <title>Chat with Lumina | Mental Health Companion</title>
        <meta
          name="description"
          content="Have a compassionate conversation with Lumina, your supportive AI companion for mental wellbeing."
        />
      </Helmet>

      <div className="min-h-screen gradient-zen">
        {/* Subtle floating decorative elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-lavender/20 blur-3xl animate-float" />
          <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-soft-blue/20 blur-3xl animate-float" style={{ animationDelay: "-1.5s" }} />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-sage/15 blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
        </div>

        {/* Header */}
        <header className="relative z-10 px-6 py-4 border-b border-border/30 bg-background/60 backdrop-blur-md">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <Link 
              to="/" 
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Back</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-breathing shadow-md" />
              <h1 className="text-xl font-semibold text-foreground">Lumina</h1>
            </div>
            <div className="w-16" /> {/* Spacer for centering */}
          </div>
        </header>

        {/* Main content */}
        <main className="relative z-10">
          <ChatInterface />
        </main>
      </div>
    </>
  );
};

export default Chat;
