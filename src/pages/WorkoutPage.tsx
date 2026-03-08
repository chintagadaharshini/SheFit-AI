import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Clock, Target, Smile, Zap, Battery, Brain, Play, CheckCircle2, RotateCcw, Sparkles, Star, Award, Droplets, Flame, Trophy, Calendar } from "lucide-react";
import { generateWorkout, completeWorkout, getDailyQuote, generateCoachMessage, getNextMilestone, generateWeeklyPlan, type Goal, type Mood, type WorkoutPlan, type WeeklyPlan } from "@/lib/workout-engine";
import { getProfile } from "@/lib/profile";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const goals: { value: Goal; label: string; icon: React.ReactNode; color: string }[] = [
  { value: "lose-weight", label: "Lose Weight", icon: <Target className="w-5 h-5" />, color: "bg-secondary/15 text-secondary border-secondary/30" },
  { value: "stay-fit", label: "Stay Fit", icon: <Dumbbell className="w-5 h-5" />, color: "bg-primary/15 text-primary border-primary/30" },
  { value: "build-strength", label: "Build Strength", icon: <Zap className="w-5 h-5" />, color: "bg-accent text-accent-foreground border-primary/20" },
  { value: "improve-flexibility", label: "Flexibility", icon: <Smile className="w-5 h-5" />, color: "bg-peach text-peach-foreground border-peach/50" },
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

const confettiColors = ["hsl(268,60%,50%)", "hsl(12,80%,65%)", "hsl(160,45%,50%)", "hsl(45,90%,60%)"];

const WorkoutPage = () => {
  const [searchParams] = useSearchParams();
  const profile = getProfile();
  const [step, setStep] = useState(profile ? 1 : 0);
  const [goal, setGoal] = useState<Goal | null>(profile?.goal || null);
  const [mood, setMood] = useState<Mood | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [age, setAge] = useState(profile ? String(profile.age) : "");
  const [workout, setWorkout] = useState<WorkoutPlan | null>(null);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan | null>(null);
  const [coachMessage, setCoachMessage] = useState("");
  const [completed, setCompleted] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [streakMilestone, setStreakMilestone] = useState<number | null>(null);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [nextMilestone, setNextMilestone] = useState(3);
  const [checkedExercises, setCheckedExercises] = useState<Set<number>>(new Set());

  useEffect(() => {
    const emergency = searchParams.get("emergency");
    if (emergency === "10") {
      const plan = generateWorkout("stay-fit", "normal", 10);
      setGoal("stay-fit");
      setMood("normal");
      setTime(10);
      setWorkout(plan);
      setWeeklyPlan(generateWeeklyPlan("stay-fit", "normal", 10));
      setCoachMessage(generateCoachMessage("stay-fit", "normal", 10));
      setStep(4);
    }
  }, [searchParams]);

  const handleGenerate = () => {
    if (!goal || !mood || !time) return;
    const plan = generateWorkout(goal, mood, time);
    setWorkout(plan);
    setWeeklyPlan(generateWeeklyPlan(goal, mood, time));
    setCoachMessage(generateCoachMessage(goal, mood, time));
    setStep(4);
  };

  const toggleExercise = (index: number) => {
    setCheckedExercises((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const handleComplete = () => {
    if (workout) {
      const { progress, newMilestone } = completeWorkout(workout.calorieEstimate);
      setCompleted(true);
      setCompletedCount(workout.exercises.length);
      setCurrentStreak(progress.currentStreak);
      setLongestStreak(progress.longestStreak);
      setNextMilestone(getNextMilestone(progress.currentStreak));
      setStreakMilestone(newMilestone);
      toast.success("Workout completed! Great job! 🎉");
    }
  };

  const handleReset = () => {
    setStep(profile ? 1 : 0);
    setGoal(profile?.goal || null);
    setMood(null);
    setTime(null);
    setAge(profile ? String(profile.age) : "");
    setWorkout(null);
    setWeeklyPlan(null);
    setCoachMessage("");
    setCompleted(false);
    setCompletedCount(0);
    setStreakMilestone(null);
    setCurrentStreak(0);
    setLongestStreak(0);
    setCheckedExercises(new Set());
  };

  const exerciseProgress = workout
    ? (checkedExercises.size / workout.exercises.length) * 100
    : 0;

  const progressPercent = workout
    ? completed
      ? 100
      : exerciseProgress
    : step < 4
      ? (step / 4) * 100
      : 0;

  const randomMotivation = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-2"
      >
        <div className="w-11 h-11 rounded-2xl gradient-hero flex items-center justify-center shadow-soft">
          <Dumbbell className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold font-display">Generate Workout</h1>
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
          <span>{step < 4 ? `Step ${step + 1} of 4` : completed ? "Complete! 🎉" : "Your Workout"}</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted/60">
          <motion.div
            className="h-full rounded-full gradient-hero"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>
      </motion.div>

      {/* Progress dots */}
      {step < 4 && (
        <div className="flex gap-2 justify-center">
          {[0, 1, 2, 3].map((s) => (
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
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
              <h2 className="text-lg font-bold font-display">How old are you?</h2>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                className="w-full px-4 py-3.5 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-foreground font-body transition-all"
              />
              <button
                onClick={() => age && setStep(1)}
                disabled={!age}
                className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-bold disabled:opacity-40 transition-all shadow-soft hover:shadow-elevated active:scale-[0.98]"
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
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
              <h2 className="text-lg font-bold font-display">What's your fitness goal?</h2>
              <div className="grid grid-cols-2 gap-3">
                {goals.map((g, i) => (
                  <motion.button
                    key={g.value}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => { setGoal(g.value); setStep(2); }}
                    className={`p-4 rounded-2xl border-2 transition-all text-left hover:scale-[1.03] active:scale-[0.97] ${
                      goal === g.value ? "border-primary shadow-soft ring-2 ring-primary/20" : "border-border/50 hover:border-primary/40"
                    } ${g.color}`}
                  >
                    <div className="mb-2 w-10 h-10 rounded-xl bg-card/60 flex items-center justify-center shadow-sm">{g.icon}</div>
                    <p className="font-bold text-sm">{g.label}</p>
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
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
              <h2 className="text-lg font-bold font-display">How are you feeling?</h2>
              <div className="space-y-3">
                {moods.map((m, i) => (
                  <motion.button
                    key={m.value}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => { setMood(m.value); setStep(3); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all hover:scale-[1.01] active:scale-[0.99] ${
                      mood === m.value ? "border-primary shadow-soft bg-accent ring-2 ring-primary/20" : "border-border/50 hover:border-primary/40 bg-card"
                    }`}
                  >
                    <span className="text-2xl w-11 h-11 rounded-xl bg-muted flex items-center justify-center">{m.emoji}</span>
                    <div className="text-left">
                      <p className="font-bold">{m.label}</p>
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
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-4">
              <h2 className="text-lg font-bold font-display">How much time do you have?</h2>
              <div className="grid grid-cols-2 gap-3">
                {times.map((t, i) => (
                  <motion.button
                    key={t}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => setTime(t)}
                    className={`p-4 rounded-2xl border-2 transition-all flex items-center gap-3 hover:scale-[1.03] active:scale-[0.97] ${
                      time === t ? "border-primary shadow-soft bg-accent ring-2 ring-primary/20" : "border-border/50 hover:border-primary/40 bg-card"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-bold">{t} min</span>
                  </motion.button>
                ))}
              </div>
              <button
                onClick={handleGenerate}
                disabled={!time}
                className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-bold disabled:opacity-40 transition-all flex items-center justify-center gap-2 shadow-soft hover:shadow-elevated active:scale-[0.98]"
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
              className="gradient-hero rounded-2xl p-4 flex items-center gap-3 shadow-card"
            >
              <Sparkles className="w-5 h-5 text-primary-foreground flex-shrink-0" />
              <p className="text-sm font-medium text-primary-foreground italic">{randomMotivation}</p>
            </motion.div>

            {/* AI Coach Message */}
            {coachMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-card rounded-2xl p-5 border border-border/50 shadow-card space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-soft">
                    <Brain className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-extrabold text-sm font-display">SheFit AI Coach</p>
                    <p className="text-xs text-muted-foreground">Personalized insight</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{coachMessage}</p>
              </motion.div>
            )}

            {/* Workout Card */}
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-extrabold font-display">Your Workout</h2>
                  <p className="text-sm text-muted-foreground">{workout.intensity} • {workout.totalTime} min</p>
                </div>
                <div className="text-right bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl px-4 py-2 border border-primary/10">
                  <p className="text-2xl font-extrabold text-primary font-display">~{workout.calorieEstimate}</p>
                  <p className="text-xs text-muted-foreground">cal burn</p>
                </div>
              </div>

              {/* Exercise progress */}
              <div className="mb-4 space-y-1.5">
                <div className="flex justify-between text-xs text-muted-foreground font-medium">
                  <span>{checkedExercises.size}/{workout.exercises.length} exercises</span>
                  <span>{Math.round(exerciseProgress)}%</span>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-muted/60">
                  <motion.div
                    className="h-full rounded-full gradient-hero"
                    animate={{ width: `${exerciseProgress}%` }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                {workout.exercises.map((ex, i) => {
                  const isChecked = checkedExercises.has(i);
                  return (
                    <motion.button
                      key={`${ex.name}-${i}`}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 25 }}
                      onClick={() => toggleExercise(i)}
                      className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all hover:scale-[1.01] active:scale-[0.99] ${
                        isChecked
                          ? "bg-primary/5 border-primary/30 shadow-sm"
                          : "bg-card border-border/40 hover:border-primary/20 hover:shadow-sm"
                      }`}
                    >
                      <span className={`text-xl w-10 h-10 rounded-xl flex items-center justify-center shadow-sm border ${
                        isChecked ? "bg-primary/10 border-primary/20" : "bg-muted border-border/30"
                      }`}>
                        {isChecked ? <CheckCircle2 className="w-5 h-5 text-primary" /> : ex.icon}
                      </span>
                      <div className="flex-1 min-w-0 text-left">
                        <p className={`font-semibold text-sm ${isChecked ? "line-through text-muted-foreground" : ""}`}>{ex.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{ex.category}</p>
                      </div>
                      <span className="text-sm font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-lg">{ex.reps}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-mint/40 rounded-2xl p-4 shadow-card border border-mint/30"
            >
              <p className="text-sm font-bold text-mint-foreground">🏠 Safe Home Workout</p>
              <p className="text-xs text-mint-foreground/80 mt-1">
                All exercises are designed for small spaces, require no equipment, and are beginner-friendly.
              </p>
            </motion.div>

            {/* Smart Weekly Fitness Plan */}
            {weeklyPlan && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 25 }}
                className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
              >
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 px-5 py-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center shadow-sm">
                    <Calendar className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest">AI Powered</p>
                    <p className="font-bold font-display text-sm">Your 7-Day Fitness Plan</p>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {weeklyPlan.days.map((d, i) => {
                    const today = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];
                    const isToday = d.day === today;
                    return (
                      <motion.div
                        key={d.day}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.05 }}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                          isToday
                            ? "bg-primary/10 border border-primary/20 shadow-sm"
                            : d.isRest
                            ? "bg-muted/30"
                            : "bg-muted/50"
                        }`}
                      >
                        <span className="text-lg w-8 text-center">{d.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className={`font-bold text-sm ${isToday ? "text-primary" : ""}`}>
                              {d.day}
                              {isToday && <span className="text-[10px] ml-1.5 font-extrabold text-primary bg-primary/10 px-1.5 py-0.5 rounded-md">TODAY</span>}
                            </p>
                          </div>
                          <p className={`text-xs ${d.isRest ? "text-muted-foreground italic" : "text-muted-foreground"}`}>
                            {d.focus}
                          </p>
                        </div>
                        {!d.isRest && (
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-lg">
                            {d.duration}m
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* AI Coach explanation */}
                <div className="px-4 pb-4">
                  <div className="flex gap-3 bg-primary/5 rounded-xl p-3.5">
                    <Brain className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <span className="font-bold text-foreground">SheFit Coach:</span> {weeklyPlan.coachExplanation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {!completed ? (
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleComplete}
                className="w-full py-4 rounded-xl gradient-hero text-primary-foreground font-bold flex items-center justify-center gap-2 shadow-soft hover:shadow-elevated transition-all"
              >
                <CheckCircle2 className="w-5 h-5" /> Mark as Complete
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative overflow-hidden bg-card rounded-2xl p-8 text-center shadow-elevated border border-border/50"
              >
                {/* Confetti */}
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: 0, x: `${10 + (i * 7)}%`, opacity: 1, rotate: 0 }}
                      animate={{ y: -120, opacity: 0, rotate: 720 }}
                      transition={{ duration: 1.2, delay: i * 0.08, ease: "easeOut" }}
                      className="absolute bottom-1/2 w-2 h-2 rounded-full"
                      style={{ backgroundColor: confettiColors[i % confettiColors.length] }}
                    />
                  ))}
                </div>

                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="w-16 h-16 rounded-full gradient-hero flex items-center justify-center mx-auto mb-4 shadow-soft"
                >
                  <Award className="w-8 h-8 text-primary-foreground" />
                </motion.div>
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="font-extrabold font-display text-2xl text-foreground"
                >
                  Amazing Job! 🎉
                </motion.p>
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-muted-foreground mt-2"
                >
                  You burned <span className="font-bold text-primary">~{workout.calorieEstimate}</span> calories
                </motion.p>
                <motion.div
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center justify-center gap-1 mt-3"
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7 + i * 0.1, type: "spring" }}
                    >
                      <Star className="w-5 h-5 text-secondary fill-secondary" />
                    </motion.div>
                  ))}
                </motion.div>
                <p className="text-xs text-muted-foreground mt-3 italic">"{getDailyQuote()}"</p>

                {/* Streak Display */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 20 }}
                  className="mt-5 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-2xl p-4 border border-secondary/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center shadow-sm">
                        <Flame className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-bold">{currentStreak} day streak 🔥</p>
                        <p className="text-xs text-muted-foreground">Best: {longestStreak}d · Next milestone: {nextMilestone}d</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </motion.div>

                {/* Streak Milestone Celebration */}
                {streakMilestone && (
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.0, type: "spring", stiffness: 300, damping: 15 }}
                    className="mt-4 relative overflow-hidden bg-gradient-to-r from-secondary to-primary rounded-2xl p-5 text-center shadow-elevated"
                  >
                    <div className="absolute inset-0 pointer-events-none">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <motion.div
                          key={`streak-confetti-${i}`}
                          initial={{ y: "50%", x: `${5 + (i * 4.5)}%`, opacity: 1, scale: 0 }}
                          animate={{ y: "-100%", opacity: 0, scale: 1, rotate: 360 * (i % 2 === 0 ? 1 : -1) }}
                          transition={{ duration: 1.5, delay: 1.1 + i * 0.05, ease: "easeOut" }}
                          className="absolute w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: confettiColors[i % confettiColors.length] }}
                        />
                      ))}
                    </div>
                    <motion.div
                      animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, delay: 1.2 }}
                      className="text-4xl mb-2"
                    >
                      🏆
                    </motion.div>
                    <p className="text-primary-foreground font-extrabold font-display text-lg">
                      {streakMilestone}-Day Streak! 🎉
                    </p>
                    <p className="text-primary-foreground/80 text-sm mt-1">
                      You've worked out {streakMilestone} days in a row — incredible dedication!
                    </p>
                    <div className="flex justify-center gap-1 mt-3">
                      {Array.from({ length: Math.min(streakMilestone, 7) }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1.4 + i * 0.08, type: "spring" }}
                        >
                          <Flame className="w-4 h-4 text-primary-foreground" />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Hydration Reminder */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 20 }}
                  className="mt-5 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-2xl p-4 border border-blue-200/50 dark:border-blue-800/30 text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Droplets className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Hydration Reminder 💧</p>
                      <p className="text-sm text-foreground font-semibold">
                        Drink at least{" "}
                        <span className="text-blue-600 dark:text-blue-400 font-extrabold">
                          {Math.round((workout.totalTime * (workout.intensity === "High Intensity" ? 15 : workout.intensity === "Moderate" ? 12 : 8)) / 100) * 100 || 200} ml
                        </span>{" "}
                        of water
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        <span className="font-bold text-foreground">SheFit Coach:</span>{" "}
                        {workout.intensity === "High Intensity"
                          ? "Great sweat session! Your body lost fluids fast — rehydrate well to recover stronger and keep your energy up. 💪"
                          : workout.intensity === "Moderate"
                          ? "Nice work! Staying hydrated helps your muscles recover and keeps your skin glowing. Sip steadily over the next hour. ✨"
                          : "Even gentle movement needs hydration! Water helps flush toxins and keeps you feeling refreshed. 🌿"}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="w-full py-3.5 rounded-xl border-2 border-border bg-card font-bold flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all shadow-sm"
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
