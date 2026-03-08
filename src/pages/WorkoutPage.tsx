import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Clock, Target, Smile, Zap, Battery, Brain, Play, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { generateWorkout, completeWorkout, getDailyQuote, generateCoachMessage, type Goal, type Mood, type WorkoutPlan } from "@/lib/workout-engine";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const goals: { value: Goal; label: string; icon: React.ReactNode; color: string }[] = [
  { value: "lose-weight", label: "Lose Weight", icon: <Target className="w-5 h-5" />, color: "bg-peach text-peach-foreground" },
  { value: "stay-fit", label: "Stay Fit", icon: <Dumbbell className="w-5 h-5" />, color: "bg-mint text-mint-foreground" },
  { value: "build-strength", label: "Build Strength", icon: <Zap className="w-5 h-5" />, color: "bg-lavender text-lavender-foreground" },
  { value: "improve-flexibility", label: "Flexibility", icon: <Smile className="w-5 h-5" />, color: "bg-warm text-warm-foreground" },
];

const moods: { value: Mood; label: string; emoji: string; desc: string }[] = [
  { value: "energetic", label: "Energetic", emoji: "⚡", desc: "Ready to push it!" },
  { value: "normal", label: "Normal", emoji: "😊", desc: "Balanced energy" },
  { value: "tired", label: "Tired", emoji: "😴", desc: "Keep it gentle" },
  { value: "stressed", label: "Stressed", emoji: "😤", desc: "Need to unwind" },
];

const times = [10, 15, 20, 30];

const motivationalMessages = [
  "You've got this, queen! 👑",
  "Your body will thank you! 💖",
  "Every rep brings you closer to your goals! 🌟",
  "Strong women lift each other up — and weights! 💪",
  "Today's effort is tomorrow's strength! ✨",
];

const stepVariants = {
  enter: { opacity: 0, x: 40, scale: 0.96 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: -40, scale: 0.96 },
};

const WorkoutPage = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [age, setAge] = useState("");
  const [workout, setWorkout] = useState<WorkoutPlan | null>(null);
  const [coachMessage, setCoachMessage] = useState("");
  const [completed, setCompleted] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const emergency = searchParams.get("emergency");
    if (emergency === "10") {
      const plan = generateWorkout("stay-fit", "normal", 10);
      setGoal("stay-fit");
      setMood("normal");
      setTime(10);
      setWorkout(plan);
      setCoachMessage(generateCoachMessage("stay-fit", "normal", 10));
      setStep(4);
    }
  }, [searchParams]);

  const handleGenerate = () => {
    if (!goal || !mood || !time) return;
    const plan = generateWorkout(goal, mood, time);
    setWorkout(plan);
    setCoachMessage(generateCoachMessage(goal, mood, time));
    setStep(4);
  };

  const handleComplete = () => {
    if (workout) {
      completeWorkout(workout.calorieEstimate);
      setCompleted(true);
      setCompletedCount(workout.exercises.length);
      toast.success("Workout completed! Great job! 🎉");
    }
  };

  const handleReset = () => {
    setStep(0);
    setGoal(null);
    setMood(null);
    setTime(null);
    setAge("");
    setWorkout(null);
    setCoachMessage("");
    setCompleted(false);
    setCompletedCount(0);
  };

  const progressPercent = workout
    ? completed
      ? 100
      : 0
    : step < 4
      ? (step / 4) * 100
      : 0;

  const randomMotivation = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-2"
      >
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-soft">
          <Dumbbell className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-display">Generate Workout</h1>
          <p className="text-sm text-muted-foreground">AI-powered routine just for you</p>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.8 }}
        animate={{ opacity: 1, scaleX: 1 }}
        className="space-y-2"
      >
        <div className="flex justify-between text-xs text-muted-foreground font-medium">
          <span>{step < 4 ? `Step ${step + 1} of 4` : completed ? "Complete!" : "Your Workout"}</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <Progress value={progressPercent} className="h-2.5 bg-muted/60" />
      </motion.div>

      {/* Progress dots */}
      {step < 4 && (
        <div className="flex gap-2 justify-center">
          {[0, 1, 2, 3].map((s) => (
            <motion.div
              key={s}
              animate={{
                width: s <= step ? 32 : 8,
                backgroundColor: s <= step ? "hsl(var(--primary))" : "hsl(var(--muted))",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Step 0: Age */}
        {step === 0 && (
          <motion.div
            key="age"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="space-y-4"
          >
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card space-y-4">
              <h2 className="text-lg font-semibold font-display">How old are you?</h2>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                className="w-full px-4 py-3.5 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary text-foreground font-body transition-all"
              />
              <button
                onClick={() => age && setStep(1)}
                disabled={!age}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold disabled:opacity-40 transition-all shadow-soft hover:shadow-lg active:scale-[0.98]"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 1: Goal */}
        {step === 1 && (
          <motion.div
            key="goal"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="space-y-4"
          >
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card space-y-4">
              <h2 className="text-lg font-semibold font-display">What's your fitness goal?</h2>
              <div className="grid grid-cols-2 gap-3">
                {goals.map((g, i) => (
                  <motion.button
                    key={g.value}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => { setGoal(g.value); setStep(2); }}
                    className={`p-4 rounded-2xl border-2 transition-all text-left hover:scale-[1.02] active:scale-[0.98] ${
                      goal === g.value ? "border-primary shadow-soft" : "border-border/50 hover:border-primary/30"
                    } ${g.color}`}
                  >
                    <div className="mb-2 w-9 h-9 rounded-xl bg-background/30 flex items-center justify-center">{g.icon}</div>
                    <p className="font-semibold text-sm">{g.label}</p>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Mood */}
        {step === 2 && (
          <motion.div
            key="mood"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="space-y-4"
          >
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card space-y-4">
              <h2 className="text-lg font-semibold font-display">How are you feeling?</h2>
              <div className="space-y-3">
                {moods.map((m, i) => (
                  <motion.button
                    key={m.value}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => { setMood(m.value); setStep(3); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all hover:scale-[1.01] active:scale-[0.99] ${
                      mood === m.value ? "border-primary shadow-soft bg-muted" : "border-border/50 hover:border-primary/30 bg-card"
                    }`}
                  >
                    <span className="text-2xl w-10 h-10 rounded-xl bg-muted flex items-center justify-center">{m.emoji}</span>
                    <div className="text-left">
                      <p className="font-semibold">{m.label}</p>
                      <p className="text-xs text-muted-foreground">{m.desc}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Time */}
        {step === 3 && (
          <motion.div
            key="time"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="space-y-4"
          >
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card space-y-4">
              <h2 className="text-lg font-semibold font-display">How much time do you have?</h2>
              <div className="grid grid-cols-2 gap-3">
                {times.map((t, i) => (
                  <motion.button
                    key={t}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => setTime(t)}
                    className={`p-4 rounded-2xl border-2 transition-all flex items-center gap-3 hover:scale-[1.02] active:scale-[0.98] ${
                      time === t ? "border-primary shadow-soft bg-muted" : "border-border/50 hover:border-primary/30 bg-card"
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-semibold">{t} min</span>
                  </motion.button>
                ))}
              </div>
              <button
                onClick={handleGenerate}
                disabled={!time}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold disabled:opacity-40 transition-all flex items-center justify-center gap-2 shadow-soft hover:shadow-lg active:scale-[0.98]"
              >
                <Play className="w-4 h-4" /> Generate My Workout
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Workout Plan */}
        {step === 4 && workout && (
          <motion.div
            key="plan"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="space-y-4"
          >
            {/* Motivational message */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-lavender to-peach rounded-2xl p-4 flex items-center gap-3 shadow-card"
            >
              <Sparkles className="w-5 h-5 text-lavender-foreground flex-shrink-0" />
              <p className="text-sm font-medium text-lavender-foreground italic">{randomMotivation}</p>
            </motion.div>

            {/* AI Coach Message */}
            {coachMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-card rounded-2xl p-5 border border-border shadow-card space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-lavender flex items-center justify-center shadow-soft">
                    <Brain className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-bold text-sm font-display">SheFit AI Coach</p>
                    <p className="text-xs text-muted-foreground">Personalized insight</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{coachMessage}</p>
              </motion.div>
            )}

            <div className="bg-card rounded-2xl p-6 border border-border shadow-card">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-bold font-display">Your Workout</h2>
                  <p className="text-sm text-muted-foreground">{workout.intensity} • {workout.totalTime} min</p>
                </div>
                <div className="text-right bg-primary/10 rounded-xl px-4 py-2">
                  <p className="text-2xl font-bold text-primary font-display">~{workout.calorieEstimate}</p>
                  <p className="text-xs text-muted-foreground">cal burn</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {workout.exercises.map((ex, i) => (
                  <motion.div
                    key={`${ex.name}-${i}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, type: "spring", stiffness: 300, damping: 25 }}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/50 border border-border/40 hover:bg-muted transition-colors"
                  >
                    <span className="text-xl w-10 h-10 rounded-xl bg-card flex items-center justify-center shadow-sm border border-border/30">
                      {ex.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{ex.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{ex.category}</p>
                    </div>
                    <span className="text-sm font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-lg">{ex.reps}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-mint/60 rounded-2xl p-4 shadow-card border border-mint/30"
            >
              <p className="text-sm font-medium text-mint-foreground">🏠 Safe Home Workout</p>
              <p className="text-xs text-mint-foreground/80 mt-1">
                All exercises are designed for small spaces, require no equipment, and are beginner-friendly.
              </p>
            </motion.div>

            {!completed ? (
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleComplete}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold flex items-center justify-center gap-2 shadow-soft"
              >
                <CheckCircle2 className="w-4 h-4" /> Mark as Complete
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-gradient-to-br from-lavender via-peach to-mint rounded-2xl p-6 text-center shadow-card"
              >
                <motion.p
                  animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl mb-3"
                >
                  🎉
                </motion.p>
                <p className="font-bold font-display text-xl text-foreground">Amazing job!</p>
                <p className="text-sm text-muted-foreground mt-1">You burned ~{workout.calorieEstimate} calories</p>
                <p className="text-xs text-muted-foreground mt-2 italic">"{getDailyQuote()}"</p>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="w-full py-3.5 rounded-xl border-2 border-border bg-card font-semibold flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all shadow-sm"
            >
              <RotateCcw className="w-4 h-4" /> New Workout
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WorkoutPage;
