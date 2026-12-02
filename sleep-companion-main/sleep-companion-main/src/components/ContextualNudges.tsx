import { Activity, Sun, PartyPopper } from "lucide-react";
import NudgeCard from "./NudgeCard";

const nudges = [
  {
    icon: Activity,
    scenario: "High-stress day detected — HRV dropped 30% below baseline.",
    notification:
      "Hey, your body's been running a marathon today (even if you sat at a desk). Your nervous system could really use an early wind-down tonight. How about we start your evening ritual 45 minutes earlier? I've queued up a breathing exercise that's basically a lullaby for your vagus nerve. 🌙",
    science:
      "When HRV drops, it tells us your sympathetic ('fight or flight') nervous system has been hogging the mic all day. Cortisol—your stress hormone—stays elevated, which delays melatonin onset. By winding down earlier, you give cortisol time to taper off naturally, opening the door for melatonin to do its sleepy magic. Think of it like dimming the house lights before the movie starts.",
    accentClass: "card-glow-amber",
  },
  {
    icon: Sun,
    scenario: "Weekend social jet lag — bedtime shifted 2+ hours later than weekday average.",
    notification:
      "Late night, huh? No judgment—weekends are for living! But here's the deal: your circadian clock didn't get the memo that it's Monday. Let's re-anchor today. Step outside for 10 minutes of morning light before 9 AM, and tonight, try hitting your regular window. You'll bounce back faster than you think. ☀️",
    science:
      "Your suprachiasmatic nucleus (SCN)—the brain's master clock—syncs to light cues. A late weekend night shifts your clock later, causing 'social jet lag.' Morning light exposure suppresses lingering melatonin and resets your clock via the retinohypothalamic tract. One day of bright morning light can shift your rhythm back by up to an hour. It's the biological equivalent of resetting your watch.",
    accentClass: "card-glow-lavender",
  },
  {
    icon: PartyPopper,
    scenario: "Nailed the sleep window — 3 consecutive nights within ±15 min of target.",
    notification:
      "Three nights in a row? You absolute legend. 🎉 Your circadian rhythm is basically purring right now. Your body is learning to expect sleep at this time, which means falling asleep will keep getting easier. Keep this up and you'll feel the compounding magic by next week. Quiet high-five! 🤫✋",
    science:
      "Consistency is the secret sauce of sleep science. When you hit the same sleep window repeatedly, your body begins anticipating it—core temperature drops earlier, melatonin ramps up on schedule, and your 'sleep pressure' (adenosine buildup) aligns beautifully. It's called 'entrainment,' and after 3-4 days, your body starts doing the heavy lifting for you. You're literally training your brain to be sleepy at the right time.",
    accentClass: "card-glow-amber",
  },
];

const ContextualNudges = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
            Nudges That <span className="text-gradient-warm">Actually Help</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-body">
            Context-aware coaching based on your real biometric data—delivered with warmth, not pressure.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          {nudges.map((nudge, i) => (
            <NudgeCard key={i} {...nudge} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContextualNudges;
