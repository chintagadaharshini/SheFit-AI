import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, RefreshCw, Heart, Sun, Star } from "lucide-react";
import { getDailyQuote } from "@/lib/workout-engine";

const allQuotes = [
  "She believed she could, so she did. 💪",
  "Strong is the new beautiful. ✨",
  "Your body can stand almost anything. It's your mind you have to convince. 🧠",
  "Fitness is not about being better than someone else. It's about being better than you used to be. 🌟",
  "A little progress each day adds up to big results. 📈",
  "Don't wish for it, work for it. 🔥",
  "You don't have to be extreme, just consistent. 💫",
  "The only bad workout is the one that didn't happen. 🏃‍♀️",
  "Take care of your body. It's the only place you have to live. 🏠",
  "You are stronger than you think. 💪✨",
  "Every rep counts. Every step matters. 👣",
  "Be patient with yourself. Nothing in nature blooms all year. 🌸",
  "Your health is an investment, not an expense. 💎",
  "Small steps every day lead to big changes. 🦋",
  "Progress, not perfection. 🌈",
];

const tips = [
  { icon: Heart, title: "Stay Hydrated", text: "Drink at least 8 glasses of water daily for optimal performance.", gradient: "from-secondary to-secondary/70" },
  { icon: Sun, title: "Morning Routine", text: "Exercise in the morning to boost energy for the entire day.", gradient: "from-primary to-primary/70" },
  { icon: Star, title: "Rest Days Matter", text: "Your muscles grow during rest. Take 1-2 rest days per week.", gradient: "from-primary/80 to-secondary/80" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

const MotivationPage = () => {
  const [currentQuote, setCurrentQuote] = useState(getDailyQuote());

  const shuffleQuote = () => {
    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    setCurrentQuote(allQuotes[randomIndex]);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-3xl mx-auto">
      <motion.div variants={item} className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl gradient-hero flex items-center justify-center shadow-soft">
          <Sparkles className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold font-display">Motivation</h1>
          <p className="text-sm text-muted-foreground">Stay inspired, stay consistent</p>
        </div>
      </motion.div>

      {/* Daily Quote Card */}
      <motion.div variants={item} className="gradient-hero rounded-3xl p-8 text-primary-foreground text-center shadow-elevated relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/5 rounded-full -translate-y-12 translate-x-12" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-foreground/5 rounded-full translate-y-8 -translate-x-8" />
        <div className="relative z-10">
          <Sparkles className="w-8 h-8 mx-auto mb-4 opacity-80" />
          <motion.p
            key={currentQuote}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="text-xl font-extrabold font-display italic mb-6"
          >
            "{currentQuote}"
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={shuffleQuote}
            className="inline-flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-sm px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-foreground/25 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> New Quote
          </motion.button>
        </div>
      </motion.div>

      {/* Wellness Tips */}
      <motion.div variants={item} className="space-y-3">
        <h2 className="text-lg font-extrabold font-display">Wellness Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tips.map((tip) => (
          <motion.div
            key={tip.title}
            whileHover={{ scale: 1.01, x: 4 }}
            className="flex items-start gap-4 bg-card rounded-2xl p-4 border border-border/50 shadow-card hover:shadow-soft transition-all"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tip.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
              <tip.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-sm">{tip.title}</p>
              <p className="text-sm text-muted-foreground">{tip.text}</p>
            </div>
          </motion.div>
        ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MotivationPage;
