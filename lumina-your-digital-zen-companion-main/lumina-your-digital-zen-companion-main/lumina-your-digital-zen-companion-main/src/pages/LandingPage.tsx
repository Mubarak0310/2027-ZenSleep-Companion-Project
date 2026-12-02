import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MessageCircle, Shield, Wind, Sparkles, Moon, ClipboardCheck } from "lucide-react";

const LandingPage = () => {
  const features = [
    {
      icon: Heart,
      title: "Empathetic Listening",
      description: "Lumina truly hears you—reflecting back your feelings with warmth and understanding, never judgment.",
    },
    {
      icon: MessageCircle,
      title: "Thoughtful Dialogue",
      description: "More than answers, Lumina helps you explore your thoughts through gentle, curious conversation.",
    },
    {
      icon: Shield,
      title: "Safe & Private",
      description: "Your words stay with you. Clear your session anytime and know this space is entirely yours.",
    },
    {
      icon: Wind,
      title: "Breathing Exercises",
      description: "When you need to ground yourself, Lumina guides you through calming breathing techniques.",
    },
    {
      icon: ClipboardCheck,
      title: "Wellness Check-In",
      description: "Take a gentle self-assessment to understand your emotional state and get personalized insights.",
    },
    {
      icon: Sparkles,
      title: "Always Available",
      description: "Day or night, Lumina is here—a steady presence whenever you need a compassionate ear.",
    },
    {
      icon: Moon,
      title: "Gentle Presence",
      description: "No rushing, no fixing. Just a calm companion who sits with you through whatever you're feeling.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Lumina | Your Compassionate Mental Health Companion</title>
        <meta
          name="description"
          content="Lumina is a warm, non-judgmental AI companion designed to listen, validate, and support your mental wellbeing through thoughtful conversation."
        />
      </Helmet>

      <div className="min-h-screen gradient-zen">
        {/* Floating decorative elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-lavender/20 blur-3xl animate-float" />
          <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-soft-blue/20 blur-3xl animate-float" style={{ animationDelay: "-1.5s" }} />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-sage/15 blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
          <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-lavender/10 blur-3xl animate-float" style={{ animationDelay: "-2s" }} />
        </div>

        {/* Header */}
        <header className="relative z-10 px-6 py-4 border-b border-border/30 bg-background/60 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-breathing shadow-md animate-pulse-soft" />
              <span className="text-xl font-semibold text-foreground">Lumina</span>
            </div>
            <Link to="/chat">
              <Button variant="outline" className="rounded-full">
                Start Talking
              </Button>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 px-6 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4 animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-semibold text-foreground leading-tight">
                A gentle space for
                <span className="block text-primary">your thoughts</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Lumina is your compassionate AI companion—here to listen without judgment, 
                validate your feelings, and help you find clarity in life's quiet moments.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <Link to="/chat">
                <Button size="lg" className="rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Start Talking
                </Button>
              </Link>
              <Link to="/wellness-check">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg hover:scale-105 transition-all">
                  Take Wellness Check
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">No sign-up required</p>

            {/* Decorative breathing circle */}
            <div className="flex justify-center pt-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <div className="relative">
                <div className="w-32 h-32 rounded-full gradient-breathing opacity-60 animate-pulse-soft shadow-lg" />
                <div className="absolute inset-4 rounded-full bg-background/30 backdrop-blur-sm" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative z-10 px-6 py-20 bg-background/40 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                How Lumina Supports You
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                More than a chatbot—a thoughtful companion designed with your wellbeing in mind.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="relative z-10 px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                Simple & Supportive
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Just start talking. Lumina meets you where you are.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Share", description: "Type whatever's on your mind—there's no wrong way to start." },
                { step: "2", title: "Feel Heard", description: "Lumina reflects back your feelings and helps you explore them." },
                { step: "3", title: "Find Clarity", description: "Through gentle conversation, discover new perspectives." },
              ].map((item, index) => (
                <div 
                  key={item.step} 
                  className="text-center space-y-4 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="w-16 h-16 rounded-full gradient-breathing mx-auto flex items-center justify-center text-2xl font-semibold text-primary-foreground shadow-md">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative z-10 px-6 py-20 bg-background/40 backdrop-blur-sm">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                Ready to feel heard?
              </h2>
              <p className="text-muted-foreground">
                Take a moment for yourself. Lumina is here whenever you need a compassionate presence.
              </p>
            </div>
            <Link to="/chat">
              <Button size="lg" className="rounded-full px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Start Talking to Lumina
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 px-6 py-8 border-t border-border/30 bg-background/60 backdrop-blur-md">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full gradient-breathing" />
              <span>Lumina</span>
            </div>
            <p className="text-center">
              Lumina is a supportive companion, not a replacement for professional mental health care.
            </p>
            <p>Made with care ✨</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default LandingPage;
