import { motion } from "framer-motion";
import { Wind, Smartphone, PenLine } from "lucide-react";

const habits = [
  {
    icon: Wind,
    title: "The 4-7-8 Reset",
    time: "5 min",
    description:
      "Inhale for 4 counts, hold for 7, exhale for 8. This activates your parasympathetic nervous system like flipping a calm switch. Do 4 rounds and feel your shoulders drop from your ears.",
    science:
      "Extended exhalation stimulates the vagus nerve, shifting your autonomic balance toward 'rest and digest.' It's one of the fastest ways to lower heart rate and quiet a racing mind.",
  },
  {
    icon: Smartphone,
    title: "The Phone Sunset",
    time: "5 min",
    description:
      "Set your phone to grayscale mode and place it across the room. Spend the 5 minutes tidying one small surface or just sitting with a warm drink. The boredom is the point—it's a signal to your brain that the day is done.",
    science:
      "Blue-enriched light from screens suppresses melatonin production by up to 50%. But it's not just the light—the dopamine hits from scrolling keep your brain in 'seeking' mode, the opposite of wind-down.",
  },
  {
    icon: PenLine,
    title: "The 3-Line Journal",
    time: "5 min",
    description:
      "Write down: one thing that went well today, one thing you're letting go of, and one thing you're looking forward to tomorrow. This tiny ritual gives your brain permission to stop 'open-tab thinking.'",
    science:
      "Expressive writing reduces cognitive arousal—the mental chatter that keeps you awake. Studies show journaling before bed reduces sleep-onset latency by an average of 9 minutes. Your brain stops rehearsing once it knows the thoughts are 'saved.'",
  },
];

const MicroHabits = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
            5-Minute <span className="text-gradient-warm">Wins</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-body">
            When sticking to the routine feels hard, these tiny rituals build momentum without the pressure.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {habits.map((habit, i) => (
            <motion.div
              key={habit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group rounded-2xl bg-card border border-border p-7 hover:border-primary/30 transition-all duration-500 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <habit.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs font-body font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                  {habit.time}
                </span>
              </div>

              <h3 className="text-lg font-display font-semibold mb-3">{habit.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed mb-5 flex-1">
                {habit.description}
              </p>

              <div className="pt-4 border-t border-border">
                <span className="text-xs uppercase tracking-widest text-primary/70 font-body font-medium">
                  Why it works
                </span>
                <p className="text-xs text-muted-foreground mt-2 font-body leading-relaxed">
                  {habit.science}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MicroHabits;
