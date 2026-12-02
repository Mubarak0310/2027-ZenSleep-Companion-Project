import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface NudgeCardProps {
  icon: LucideIcon;
  scenario: string;
  notification: string;
  science: string;
  index: number;
  accentClass?: string;
}

const NudgeCard = ({ icon: Icon, scenario, notification, science, index, accentClass = "card-glow-amber" }: NudgeCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`group rounded-2xl bg-card border border-border p-8 hover:border-primary/30 transition-all duration-500 ${accentClass}`}
    >
      <div className="flex items-start gap-4 mb-5">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div>
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-body font-medium">
            Scenario
          </span>
          <p className="text-sm text-foreground/80 mt-1 font-body">{scenario}</p>
        </div>
      </div>

      <div className="bg-muted rounded-xl p-5 mb-5 border border-border/50">
        <p className="text-sm font-body leading-relaxed text-foreground italic">
          "{notification}"
        </p>
      </div>

      <div>
        <span className="text-xs uppercase tracking-widest text-primary/70 font-body font-medium">
          The Science (Fireside Edition)
        </span>
        <p className="text-sm text-muted-foreground mt-2 font-body leading-relaxed">
          {science}
        </p>
      </div>
    </motion.div>
  );
};

export default NudgeCard;
