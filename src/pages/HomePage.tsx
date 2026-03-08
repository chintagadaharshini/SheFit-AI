import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Dumbbell, BarChart3, Sparkles, Heart, Timer, Flame, Trophy, ArrowRight } from "lucide-react";
import { getDailyQuote, getProgress } from "@/lib/workout-engine";

const HomePage = () => {
  const quote = getDailyQuote();
  const progress = getProgress();

  const stats = [
    { label: "Workouts Done", value: progress.workoutsCompleted, icon: Trophy, color: "bg-lavender text-lavender-foreground" },
    { label: "Day Streak", value: progress.currentStreak, icon: Flame, color: "bg-peach text-peach-foreground" },
    { label: "Calories Burned", value: progress.totalCalories, icon: Flame, color: "bg-mint text-mint-foreground" },
  ];

  const quickLinks = [
    { label: "Generate Workout", desc: "AI-powered routines", icon: Dumbbell, to: "/workout", color: "bg-primary text-primary-foreground" },
    { label: "Track Progress", desc: "View your stats", icon: BarChart3, to: "/progress", color: "bg-secondary text-secondary-foreground" },
    { label: "Get Motivated", desc: "Daily inspiration", icon: Sparkles, to: "/motivation", color: "bg-accent text-accent-foreground" },
  ];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-hero rounded-2xl p-8 md:p-12 text-primary-foreground"
      >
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
          className="inline-flex items-center gap-2 bg-card text-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-soft"
        >
          Start Workout <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className={`${stat.color} rounded-xl p-4 text-center shadow-card`}
          >
            <stat.icon className="w-5 h-5 mx-auto mb-2 opacity-70" />
            <p className="text-2xl font-bold font-display">{stat.value}</p>
            <p className="text-xs opacity-70 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Daily Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-warm rounded-xl p-6 shadow-card"
      >
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-warm-foreground mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-warm-foreground mb-1 uppercase tracking-wide">Daily Motivation</p>
            <p className="text-warm-foreground font-medium italic">"{quote}"</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Links */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold font-display">Quick Start</h2>
        {quickLinks.map((link, i) => (
          <motion.div
            key={link.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i + 0.4 }}
          >
            <Link
              to={link.to}
              className="flex items-center gap-4 bg-card rounded-xl p-4 shadow-card hover:shadow-soft transition-shadow border border-border"
            >
              <div className={`${link.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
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
      </div>
    </div>
  );
};

export default HomePage;
