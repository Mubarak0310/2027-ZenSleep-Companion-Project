import { motion } from "framer-motion";
import { Moon, Heart, Sparkles } from "lucide-react";

const CoachPersona = () => {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] animate-pulse-soft" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-card border border-border card-glow-amber mb-8"
        >
          <Moon className="w-10 h-10 text-primary" />
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-display font-semibold mb-6 leading-tight">
          Meet <span className="text-gradient-warm">Luna</span>, Your Sleep Coach
        </h1>
        
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
          Think of me as your best friend who just happens to be obsessed with 
          circadian science. I won't nag you about bedtimes—I'll help you 
          <em className="text-foreground font-medium"> fall in love</em> with yours.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            { icon: Heart, label: "Empathetic & Warm" },
            { icon: Sparkles, label: "Science-Backed" },
            { icon: Moon, label: "Never Judgmental" },
          ].map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.15 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-border text-sm text-foreground"
            >
              <Icon className="w-4 h-4 text-primary" />
              {label}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CoachPersona;
