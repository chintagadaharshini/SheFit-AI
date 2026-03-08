import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, Dumbbell, Target, Zap, Smile, Sparkles, User } from "lucide-react";
import { saveProfile, type UserProfile } from "@/lib/profile";
import type { Goal } from "@/lib/workout-engine";

const goals: { value: Goal; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: "lose-weight", label: "Lose Weight", icon: <Target className="w-5 h-5" />, desc: "Burn calories & tone up" },
  { value: "stay-fit", label: "Stay Fit", icon: <Dumbbell className="w-5 h-5" />, desc: "Balanced daily routines" },
  { value: "build-strength", label: "Build Strength", icon: <Zap className="w-5 h-5" />, desc: "Get stronger every day" },
  { value: "improve-flexibility", label: "Flexibility", icon: <Smile className="w-5 h-5" />, desc: "Stretch & flow freely" },
];

const stepVariants = {
  enter: { opacity: 0, x: 40, scale: 0.96 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: -40, scale: 0.96 },
};

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [goal, setGoal] = useState<Goal | null>(null);

  const handleComplete = (selectedGoal: Goal) => {
    const profile: UserProfile = {
      name: name.trim(),
      age: parseInt(age),
      goal: selectedGoal,
      createdAt: new Date().toISOString(),
    };
    saveProfile(profile);
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-3">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto shadow-soft"
          >
            <Heart className="w-7 h-7 text-primary-foreground" />
          </motion.div>
          <h1 className="text-2xl font-extrabold font-display">Welcome to SheFit AI</h1>
          <p className="text-sm text-muted-foreground">Let's personalize your fitness journey</p>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 justify-center">
          {[0, 1, 2].map((s) => (
            <motion.div
              key={s}
              animate={{
                width: s <= step ? 32 : 8,
                backgroundColor: s <= step ? "hsl(268, 60%, 50%)" : "hsl(var(--muted))",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="name"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-lg font-bold font-display">What's your name?</h2>
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-foreground font-body transition-all"
                  autoFocus
                />
                <button
                  onClick={() => name.trim() && setStep(1)}
                  disabled={!name.trim()}
                  className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-bold disabled:opacity-40 transition-all shadow-soft hover:shadow-elevated active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="age"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-secondary" />
                  </div>
                  <h2 className="text-lg font-bold font-display">How old are you, {name.trim().split(" ")[0]}?</h2>
                </div>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter your age"
                  className="w-full px-4 py-3.5 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-foreground font-body transition-all"
                  autoFocus
                />
                <button
                  onClick={() => age && parseInt(age) > 0 && setStep(2)}
                  disabled={!age || parseInt(age) <= 0}
                  className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-bold disabled:opacity-40 transition-all shadow-soft hover:shadow-elevated active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="goal"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
                <h2 className="text-lg font-bold font-display">What's your fitness goal?</h2>
                <div className="grid grid-cols-2 gap-3">
                  {goals.map((g, i) => (
                    <motion.button
                      key={g.value}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      onClick={() => handleComplete(g.value)}
                      className="p-4 rounded-2xl border-2 border-border/50 hover:border-primary/40 transition-all text-left hover:scale-[1.03] active:scale-[0.97] bg-card"
                    >
                      <div className="mb-2 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">{g.icon}</div>
                      <p className="font-bold text-sm">{g.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{g.desc}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default OnboardingPage;
