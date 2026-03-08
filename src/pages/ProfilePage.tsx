import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Calendar, Target, Save, CheckCircle2, Dumbbell, Zap, Smile } from "lucide-react";
import { getProfile, saveProfile, type UserProfile } from "@/lib/profile";
import type { Goal } from "@/lib/workout-engine";
import { toast } from "sonner";

const goalOptions: { value: Goal; label: string; icon: React.ReactNode }[] = [
  { value: "lose-weight", label: "Lose Weight", icon: <Target className="w-4 h-4" /> },
  { value: "stay-fit", label: "Stay Fit", icon: <Dumbbell className="w-4 h-4" /> },
  { value: "build-strength", label: "Build Strength", icon: <Zap className="w-4 h-4" /> },
  { value: "improve-flexibility", label: "Flexibility", icon: <Smile className="w-4 h-4" /> },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

const ProfilePage = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [goal, setGoal] = useState<Goal>("stay-fit");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const profile = getProfile();
    if (profile) {
      setName(profile.name);
      setAge(String(profile.age));
      setGoal(profile.goal);
    }
  }, []);

  const handleSave = () => {
    if (!name.trim() || !age) return;
    const profile: UserProfile = {
      name: name.trim(),
      age: parseInt(age),
      goal,
      createdAt: getProfile()?.createdAt || new Date().toISOString(),
    };
    saveProfile(profile);
    setSaved(true);
    toast.success("Profile updated! 🎉");
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-2xl mx-auto">
      <motion.div variants={item} className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl gradient-hero flex items-center justify-center shadow-soft">
          <User className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold font-display">My Profile</h1>
          <p className="text-sm text-muted-foreground">Manage your fitness profile</p>
        </div>
      </motion.div>

      {/* Profile Card */}
      <motion.div variants={item} className="bg-card rounded-2xl p-6 border border-border/50 shadow-card space-y-5">
        {/* Name */}
        <div className="space-y-2">
          <label className="text-sm font-bold flex items-center gap-2">
            <User className="w-4 h-4 text-primary" /> Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-foreground font-body transition-all"
          />
        </div>

        {/* Age */}
        <div className="space-y-2">
          <label className="text-sm font-bold flex items-center gap-2">
            <Calendar className="w-4 h-4 text-secondary" /> Age
          </label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Your age"
            className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-foreground font-body transition-all"
          />
        </div>

        {/* Fitness Goal */}
        <div className="space-y-2">
          <label className="text-sm font-bold flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Fitness Goal
          </label>
          <div className="grid grid-cols-2 gap-2">
            {goalOptions.map((g) => (
              <button
                key={g.value}
                onClick={() => setGoal(g.value)}
                className={`p-3 rounded-xl border-2 transition-all flex items-center gap-2 text-sm font-medium hover:scale-[1.02] active:scale-[0.98] ${
                  goal === g.value
                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                    : "border-border/50 hover:border-primary/30 text-foreground"
                }`}
              >
                {g.icon}
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={!name.trim() || !age}
          className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-bold disabled:opacity-40 transition-all shadow-soft hover:shadow-elevated flex items-center justify-center gap-2"
        >
          {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? "Saved!" : "Save Profile"}
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default ProfilePage;
