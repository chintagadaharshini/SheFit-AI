import { motion } from "framer-motion";
import { BarChart3, Trophy, Flame, Calendar, TrendingUp } from "lucide-react";
import { getProgress } from "@/lib/workout-engine";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const ProgressPage = () => {
  const progress = getProgress();

  const statCards = [
    { label: "Total Workouts", value: progress.workoutsCompleted, icon: Trophy, color: "bg-lavender text-lavender-foreground" },
    { label: "Current Streak", value: `${progress.currentStreak} days`, icon: Flame, color: "bg-peach text-peach-foreground" },
    { label: "Calories Burned", value: progress.totalCalories, icon: Flame, color: "bg-mint text-mint-foreground" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-secondary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-display">Progress Tracker</h1>
          <p className="text-sm text-muted-foreground">Your fitness journey at a glance</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${stat.color} rounded-xl p-5 shadow-card`}
          >
            <stat.icon className="w-6 h-6 mb-3 opacity-70" />
            <p className="text-3xl font-bold font-display">{stat.value}</p>
            <p className="text-sm opacity-70 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Weekly Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-xl p-5 border border-border shadow-card"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="font-bold font-display">Weekly Activity</h2>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={progress.weeklyData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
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
      </motion.div>

      {/* Empty state */}
      {progress.workoutsCompleted === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8"
        >
          <Calendar className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
          <p className="font-semibold text-muted-foreground">No workouts yet</p>
          <p className="text-sm text-muted-foreground/70">Complete your first workout to see progress!</p>
        </motion.div>
      )}
    </div>
  );
};

export default ProgressPage;
