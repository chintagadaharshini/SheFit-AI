import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Dumbbell, BarChart3, Sparkles, Heart, Trophy, Flame, ArrowRight, TrendingUp, Zap, Clock } from "lucide-react";
import { getDailyQuote, getProgress } from "@/lib/workout-engine";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

const HomePage = () => {
  const quote = getDailyQuote();
  const progress = getProgress();

  const stats = [
    { label: "Workouts", value: progress.workoutsCompleted, icon: Trophy, color: "bg-lavender text-lavender-foreground" },
    { label: "Streak", value: `${progress.currentStreak}d`, icon: Flame, color: "bg-peach text-peach-foreground" },
    { label: "Calories", value: progress.totalCalories, icon: Flame, color: "bg-mint text-mint-foreground" },
  ];

  const quickLinks = [
    { label: "Generate Workout", desc: "AI-powered routines", icon: Dumbbell, to: "/workout", color: "bg-gradient-to-br from-primary to-primary/70" },
    { label: "Track Progress", desc: "View your stats", icon: BarChart3, to: "/progress", color: "bg-gradient-to-br from-secondary to-secondary/70" },
    { label: "Get Motivated", desc: "Daily inspiration", icon: Sparkles, to: "/motivation", color: "bg-gradient-to-br from-accent to-accent/70" },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-7">
      {/* Hero */}
      <motion.div variants={item} className="gradient-hero rounded-3xl p-8 md:p-12 text-primary-foreground shadow-soft relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none rounded-3xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5" />
            <span className="text-sm font-medium opacity-90">Welcome back</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-display mb-3">
            Your Fitness Journey<br />Starts at Home
          </h1>
          <p className="opacity-90 mb-6 max-w-md">
            Simple, safe, and effective workouts designed for women — no gym needed.
          </p>
          <Link
            to="/workout"
            className="inline-flex items-center gap-2 bg-card text-foreground px-6 py-3 rounded-xl font-semibold hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-soft"
          >
            Start Workout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>


      {/* Daily Quote */}
      <motion.div variants={item} className="bg-warm/60 rounded-2xl p-5 shadow-card border border-warm/30">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-warm flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-warm-foreground" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-warm-foreground uppercase tracking-widest mb-1">Daily Motivation</p>
            <p className="text-warm-foreground font-medium italic text-sm">"{quote}"</p>
          </div>
        </div>
      </motion.div>

      {/* Quick 10-Minute Emergency Workout */}
      <motion.div variants={item}>
        <Link to="/workout?emergency=10">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-peach to-primary/80 p-5 shadow-soft cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-foreground/10 rounded-full -translate-y-8 translate-x-8" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-primary-foreground/10 rounded-full translate-y-6 -translate-x-6" />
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

      {/* My Progress Section */}
      <motion.div variants={item} className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold font-display">My Progress</h2>
          <Link to="/progress" className="text-xs font-semibold text-primary flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.03 }}
              className={`${stat.color} rounded-2xl p-4 text-center shadow-card border border-border/20`}
            >
              <stat.icon className="w-5 h-5 mx-auto mb-2 opacity-60" />
              <p className="text-2xl font-bold font-display">{stat.value}</p>
              <p className="text-[11px] opacity-60 mt-0.5 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-bold font-display text-sm">Weekly Activity</h3>
          </div>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress.weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="calories" fill="hsl(340, 65%, 65%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div variants={item} className="space-y-3">
        <h2 className="text-lg font-bold font-display">Quick Start</h2>
        {quickLinks.map((link) => (
          <motion.div key={link.label} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Link
              to={link.to}
              className="flex items-center gap-4 bg-card rounded-2xl p-4 shadow-card hover:shadow-soft transition-shadow border border-border/50"
            >
              <div className={`${link.color} w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm text-primary-foreground`}>
                <link.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{link.label}</p>
                <p className="text-sm text-muted-foreground">{link.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default HomePage;
