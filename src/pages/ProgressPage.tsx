import { motion } from "framer-motion";
import { BarChart3, Trophy, Flame, Calendar, TrendingUp, Zap } from "lucide-react";
import { getProgress } from "@/lib/workout-engine";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

const ProgressPage = () => {
  const progress = getProgress();

  const statCards = [
    { label: "Total Workouts", value: progress.workoutsCompleted, icon: Trophy, gradient: "from-primary to-primary/70" },
    { label: "Current Streak", value: `${progress.currentStreak}🔥`, icon: Flame, gradient: "from-secondary to-secondary/70" },
    { label: "Longest Streak", value: `${progress.longestStreak}d`, icon: Calendar, gradient: "from-primary/80 to-secondary/80" },
    { label: "Calories Burned", value: progress.totalCalories, icon: Zap, gradient: "from-secondary/80 to-primary/80" },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-4xl mx-auto">
      <motion.div variants={item} className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl gradient-hero flex items-center justify-center shadow-soft">
          <BarChart3 className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold font-display">Progress Tracker</h1>
          <p className="text-sm text-muted-foreground">Your fitness journey at a glance</p>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statCards.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.03, y: -2 }}
            className="bg-card rounded-2xl p-5 shadow-card border border-border/50 hover:shadow-soft transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 shadow-sm`}>
              <stat.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="text-3xl font-extrabold font-display">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Weekly Chart */}
      <motion.div variants={item} className="bg-card rounded-2xl p-5 border border-border/50 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="font-extrabold font-display">Weekly Activity</h2>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={progress.weeklyData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(270, 10%, 45%)" }} />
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
      </motion.div>

      {/* Empty state */}
      {progress.workoutsCompleted === 0 && (
        <motion.div variants={item} className="text-center py-8 bg-card rounded-2xl border border-border/50 shadow-card">
          <Calendar className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
          <p className="font-bold text-muted-foreground">No workouts yet</p>
          <p className="text-sm text-muted-foreground/70">Complete your first workout to see progress!</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProgressPage;
