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
  { icon: Heart, title: "Stay Hydrated", text: "Drink at least 8 glasses of water daily for optimal performance." },
  { icon: Sun, title: "Morning Routine", text: "Exercise in the morning to boost energy for the entire day." },
  { icon: Star, title: "Rest Days Matter", text: "Your muscles grow during rest. Take 1-2 rest days per week." },
];

const MotivationPage = () => {
  const [currentQuote, setCurrentQuote] = useState(getDailyQuote());

  const shuffleQuote = () => {
    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    setCurrentQuote(allQuotes[randomIndex]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-warm flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-warm-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-display">Motivation</h1>
          <p className="text-sm text-muted-foreground">Stay inspired, stay consistent</p>
        </div>
      </div>

      {/* Daily Quote Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-hero rounded-2xl p-8 text-primary-foreground text-center"
      >
        <Sparkles className="w-8 h-8 mx-auto mb-4 opacity-80" />
        <motion.p
          key={currentQuote}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xl font-bold font-display italic mb-6"
        >
          "{currentQuote}"
        </motion.p>
        <button
          onClick={shuffleQuote}
          className="inline-flex items-center gap-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium hover:bg-card/30 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> New Quote
        </button>
      </motion.div>

      {/* Wellness Tips */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold font-display">Wellness Tips</h2>
        {tips.map((tip, i) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 + 0.2 }}
            className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border shadow-card"
          >
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
              <tip.icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">{tip.title}</p>
              <p className="text-sm text-muted-foreground">{tip.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MotivationPage;
