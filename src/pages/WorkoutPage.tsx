import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Clock, Target, Smile, Zap, Battery, Brain, Play, CheckCircle2, RotateCcw } from "lucide-react";
import { generateWorkout, completeWorkout, type Goal, type Mood, type WorkoutPlan } from "@/lib/workout-engine";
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

const WorkoutPage = () => {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [age, setAge] = useState("");
  const [workout, setWorkout] = useState<WorkoutPlan | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleGenerate = () => {
    if (!goal || !mood || !time) return;
    const plan = generateWorkout(goal, mood, time);
    setWorkout(plan);
    setStep(4);
  };

  const handleComplete = () => {
    if (workout) {
      completeWorkout(workout.calorieEstimate);
      setCompleted(true);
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
    setCompleted(false);
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <Dumbbell className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-display">Generate Workout</h1>
          <p className="text-sm text-muted-foreground">AI-powered routine just for you</p>
        </div>
      </div>

      {/* Progress dots */}
      {step < 4 && (
        <div className="flex gap-2 justify-center">
          {[0, 1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all ${
                s <= step ? "w-8 bg-primary" : "w-2 bg-muted"
              }`}
            />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Step 0: Age */}
        {step === 0 && (
          <motion.div key="age" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h2 className="text-lg font-semibold font-display">How old are you?</h2>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground font-body"
            />
            <button
              onClick={() => age && setStep(1)}
              disabled={!age}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold disabled:opacity-50 transition-opacity"
            >
              Continue
            </button>
          </motion.div>
        )}

        {/* Step 1: Goal */}
        {step === 1 && (
          <motion.div key="goal" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h2 className="text-lg font-semibold font-display">What's your fitness goal?</h2>
            <div className="grid grid-cols-2 gap-3">
              {goals.map((g) => (
                <button
                  key={g.value}
                  onClick={() => { setGoal(g.value); setStep(2); }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    goal === g.value ? "border-primary shadow-soft" : "border-border hover:border-primary/30"
                  } ${g.color}`}
                >
                  <div className="mb-2">{g.icon}</div>
                  <p className="font-semibold text-sm">{g.label}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Mood */}
        {step === 2 && (
          <motion.div key="mood" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h2 className="text-lg font-semibold font-display">How are you feeling?</h2>
            <div className="space-y-3">
              {moods.map((m) => (
                <button
                  key={m.value}
                  onClick={() => { setMood(m.value); setStep(3); }}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    mood === m.value ? "border-primary shadow-soft bg-muted" : "border-border hover:border-primary/30 bg-card"
                  }`}
                >
                  <span className="text-2xl">{m.emoji}</span>
                  <div className="text-left">
                    <p className="font-semibold">{m.label}</p>
                    <p className="text-xs text-muted-foreground">{m.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Time */}
        {step === 3 && (
          <motion.div key="time" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h2 className="text-lg font-semibold font-display">How much time do you have?</h2>
            <div className="grid grid-cols-2 gap-3">
              {times.map((t) => (
                <button
                  key={t}
                  onClick={() => { setTime(t); }}
                  className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                    time === t ? "border-primary shadow-soft bg-muted" : "border-border hover:border-primary/30 bg-card"
                  }`}
                >
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-semibold">{t} min</span>
                </button>
              ))}
            </div>
            <button
              onClick={handleGenerate}
              disabled={!time}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" /> Generate My Workout
            </button>
          </motion.div>
        )}

        {/* Step 4: Workout Plan */}
        {step === 4 && workout && (
          <motion.div key="plan" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="bg-card rounded-xl p-5 border border-border shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold font-display">Your Workout</h2>
                  <p className="text-sm text-muted-foreground">{workout.intensity} • {workout.totalTime} min</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary font-display">~{workout.calorieEstimate}</p>
                  <p className="text-xs text-muted-foreground">cal burn</p>
                </div>
              </div>

              <div className="space-y-2">
                {workout.exercises.map((ex, i) => (
                  <motion.div
                    key={`${ex.name}-${i}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted"
                  >
                    <span className="text-xl">{ex.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{ex.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{ex.category}</p>
                    </div>
                    <span className="text-sm font-medium text-primary">{ex.reps}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-mint rounded-xl p-4 shadow-card">
              <p className="text-sm font-medium text-mint-foreground">🏠 Safe Home Workout</p>
              <p className="text-xs text-mint-foreground/80 mt-1">
                All exercises are designed for small spaces, require no equipment, and are beginner-friendly.
              </p>
            </div>

            {!completed ? (
              <button
                onClick={handleComplete}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Mark as Complete
              </button>
            ) : (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-center py-4">
                <p className="text-2xl mb-2">🎉</p>
                <p className="font-bold font-display text-lg">Amazing job!</p>
                <p className="text-sm text-muted-foreground">You burned ~{workout.calorieEstimate} calories</p>
              </motion.div>
            )}

            <button
              onClick={handleReset}
              className="w-full py-3 rounded-xl border-2 border-border font-semibold flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> New Workout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WorkoutPage;
