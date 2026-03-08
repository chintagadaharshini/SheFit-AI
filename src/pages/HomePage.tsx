import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Dumbbell, BarChart3, Sparkles, Heart, Trophy, Flame, ArrowRight, TrendingUp, Zap, Clock, Play, Target, Quote, Brain, ChevronRight, Star } from "lucide-react";
import { getDailyQuote, getProgress, generateWorkout, generateCoachMessage, type Goal, type Mood } from "@/lib/workout-engine";
import { getProfile } from "@/lib/profile";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

const bannerQuotes = [
  "She believed she could, so she did. 💪",
  "Strong women don't wait — they create. ✨",
  "Your only limit is you. Rise and shine, queen! 👑",
  "Confidence is built one rep at a time. 🔥",
  "Move your body, free your mind. 🦋",
  "You are stronger than yesterday. Keep going! 🌟",
  "Sweat now, sparkle later. 💎",
  "Be the energy you want to attract. ⚡",
];

const HomePage = () => {
  const quote = getDailyQuote();
  const progress = getProgress();
  const profile = getProfile();
  const firstName = profile?.name?.split(" ")[0] || "Queen";
  const [bannerIndex, setBannerIndex] = useState(0);

  // Daily AI recommendation — deterministic per day
  const dailyRecommendation = (() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    const goals: Goal[] = ["stay-fit", "lose-weight", "build-strength", "improve-flexibility"];
    const moods: Mood[] = ["energetic", "normal", "normal", "energetic"];
    const durations = [15, 20, 15, 20];
    const idx = dayOfYear % goals.length;
    const goal = goals[idx];
    const mood = moods[idx];
    const time = durations[idx];
    const plan = generateWorkout(goal, mood, time);
    const coachMsg = generateCoachMessage(goal, mood, time);
    const goalLabels: Record<Goal, string> = {
      "stay-fit": "Full Body Balance",
      "lose-weight": "Fat Burn Blast",
      "build-strength": "Strength Builder",
      "improve-flexibility": "Flex & Flow",
    };
    return { plan, coachMsg, title: goalLabels[goal], time, goal };
  })();

  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % bannerQuotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Workouts", value: progress.workoutsCompleted, icon: Trophy, gradient: "from-primary to-primary/70" },
    { label: "Streak", value: `${progress.currentStreak}🔥`, icon: Flame, gradient: "from-secondary to-secondary/70" },
    { label: "Best Streak", value: `${progress.longestStreak}d`, icon: Star, gradient: "from-primary/80 to-secondary/80" },
  ];

  const quickLinks = [
    { label: "Generate Workout", desc: "AI-powered routines tailored to you", icon: Dumbbell, to: "/workout", iconBg: "bg-primary" },
    { label: "Track Progress", desc: "Visualize your fitness journey", icon: BarChart3, to: "/progress", iconBg: "bg-secondary" },
    { label: "Get Motivated", desc: "Daily quotes and wellness tips", icon: Sparkles, to: "/motivation", iconBg: "bg-primary" },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-4xl mx-auto">
      {/* Hero Section */}
      <motion.div variants={item} className="relative overflow-hidden rounded-3xl shadow-elevated">
        <div className="gradient-hero p-8 md:p-10">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary-foreground/5 rounded-full -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-foreground/5 rounded-full translate-y-12 -translate-x-12" />
          <div className="absolute top-1/2 right-8 w-20 h-20 bg-primary-foreground/5 rounded-full" />
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 bg-primary-foreground/15 backdrop-blur-sm px-3 py-1.5 rounded-full mb-4"
            >
              <Heart className="w-3.5 h-3.5 text-primary-foreground" />
              <span className="text-xs font-semibold text-primary-foreground">Your Smart Coach</span>
            </motion.div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-display text-primary-foreground mb-2 leading-tight">
              Hey {firstName}! ✨
            </h1>
            <p className="text-base text-primary-foreground/80 mb-6 max-w-sm font-medium">
              Your Smart Home Fitness Coach — personalized workouts, zero equipment needed.
            </p>
            <Link
              to="/workout"
              className="inline-flex items-center gap-2.5 bg-card text-foreground px-6 py-3.5 rounded-2xl font-bold hover:scale-[1.03] active:scale-[0.97] transition-all shadow-elevated text-sm"
            >
              <Play className="w-4 h-4 text-primary" />
              Start My Workout
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={item} className="grid grid-cols-3 gap-3 md:gap-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.04, y: -2 }}
            className="bg-card rounded-2xl p-4 text-center shadow-card border border-border/50 hover:shadow-soft transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mx-auto mb-2.5 shadow-sm`}>
              <stat.icon className="w-4.5 h-4.5 text-primary-foreground" />
            </div>
            <p className="text-2xl font-extrabold font-display">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Today's AI Workout Recommendation */}
      <motion.div variants={item}>
        <div className="bg-card rounded-2xl border border-primary/20 shadow-soft overflow-hidden">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 px-5 py-3 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center shadow-sm">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest">AI Recommendation</p>
              <p className="font-bold font-display text-sm">Today's Workout: {dailyRecommendation.title}</p>
            </div>
          </div>
          <div className="p-5 space-y-4">
            {/* Exercise preview */}
            <div className="flex flex-wrap gap-2">
              {dailyRecommendation.plan.exercises.slice(0, 5).map((ex, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-muted/50 rounded-xl px-3 py-1.5">
                  <span className="text-sm">{ex.icon}</span>
                  <span className="text-xs font-medium text-foreground">{ex.name}</span>
                </div>
              ))}
              {dailyRecommendation.plan.exercises.length > 5 && (
                <div className="flex items-center gap-1 bg-muted/50 rounded-xl px-3 py-1.5">
                  <span className="text-xs font-medium text-muted-foreground">+{dailyRecommendation.plan.exercises.length - 5} more</span>
                </div>
              )}
            </div>

            {/* Coach message */}
            <div className="flex gap-3 bg-primary/5 rounded-xl p-3.5">
              <Sparkles className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="font-bold text-foreground">SheFit Coach:</span> {dailyRecommendation.coachMsg}
              </p>
            </div>

            {/* Stats + CTA */}
            <div className="flex items-center justify-between">
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs font-semibold">{dailyRecommendation.time} min</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-secondary" />
                  <span className="text-xs font-semibold">~{dailyRecommendation.plan.calorieEstimate} cal</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-semibold">{dailyRecommendation.plan.exercises.length} exercises</span>
                </div>
              </div>
            </div>

            <Link to={`/workout?emergency=${dailyRecommendation.time}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full gradient-hero text-primary-foreground font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-soft text-sm"
              >
                <Play className="w-4 h-4" />
                Start Today's Workout
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Quick 10-Min Emergency Workout */}
      <motion.div variants={item}>
        <Link to="/workout?emergency=10">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-secondary to-secondary/80 p-5 shadow-soft cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-primary-foreground/10 rounded-full -translate-y-10 translate-x-10" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-primary-foreground/10 rounded-full translate-y-8 -translate-x-8" />
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-primary-foreground text-base">Quick 10-Min Workout</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3 h-3 text-primary-foreground/70" />
                  <p className="text-sm text-primary-foreground/80">Too busy? Stay active in just 10 minutes!</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-primary-foreground/80 flex-shrink-0" />
            </div>
          </motion.div>
        </Link>
      </motion.div>

      {/* Motivational Banner */}
      <motion.div variants={item} className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/15 shadow-card p-5">
        <div className="absolute -top-3 -left-3 w-16 h-16 bg-primary/5 rounded-full" />
        <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-secondary/5 rounded-full" />
        <div className="relative z-10 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center flex-shrink-0 shadow-sm">
            <Quote className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest mb-1.5">Stay Motivated</p>
            <div className="h-10 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={bannerIndex}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="text-sm font-semibold text-foreground italic leading-relaxed absolute inset-0"
                >
                  "{bannerQuotes[bannerIndex]}"
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="flex gap-1 mt-2">
              {bannerQuotes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setBannerIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === bannerIndex ? "bg-primary w-4" : "bg-muted-foreground/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Weekly Activity Chart */}
      <motion.div variants={item} className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold font-display">My Progress</h2>
          <Link to="/progress" className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border/50 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-bold font-display text-sm">Weekly Activity</h3>
          </div>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress.weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(270, 10%, 45%)" }} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    borderRadius: "14px",
                    border: "none",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                    fontSize: "12px",
                    fontFamily: "DM Sans",
                  }}
                />
                <Bar dataKey="calories" fill="hsl(268, 60%, 50%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div variants={item} className="space-y-3">
        <h2 className="text-lg font-extrabold font-display">Quick Start</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {quickLinks.map((link, i) => (
          <motion.div
            key={link.label}
            whileHover={{ scale: 1.01, x: 4 }}
            whileTap={{ scale: 0.99 }}
          >
            <Link
              to={link.to}
              className="flex items-center gap-4 bg-card rounded-2xl p-4 shadow-card hover:shadow-soft transition-all border border-border/50"
            >
              <div className={`${link.iconBg} w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                <link.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">{link.label}</p>
                <p className="text-sm text-muted-foreground">{link.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </motion.div>
        ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HomePage;
