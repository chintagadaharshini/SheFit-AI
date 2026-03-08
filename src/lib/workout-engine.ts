import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type Mood = "energetic" | "normal" | "tired" | "stressed";
export type Goal = "lose-weight" | "stay-fit" | "build-strength" | "improve-flexibility";

export interface Exercise {
  name: string;
  reps: string;
  icon: string;
  category: string;
}

export interface WorkoutPlan {
  exercises: Exercise[];
  totalTime: number;
  intensity: string;
  calorieEstimate: number;
}

const exercisePool: Record<string, Exercise[]> = {
  cardio: [
    { name: "Jumping Jacks", reps: "30 seconds", icon: "⭐", category: "cardio" },
    { name: "High Knees", reps: "20 seconds", icon: "🏃‍♀️", category: "cardio" },
    { name: "Butt Kicks", reps: "20 seconds", icon: "💨", category: "cardio" },
    { name: "Mountain Climbers", reps: "15 seconds", icon: "⛰️", category: "cardio" },
    { name: "March in Place", reps: "30 seconds", icon: "🚶‍♀️", category: "cardio" },
  ],
  strength: [
    { name: "Squats", reps: "12 reps", icon: "🦵", category: "strength" },
    { name: "Wall Push-ups", reps: "10 reps", icon: "💪", category: "strength" },
    { name: "Lunges", reps: "10 each leg", icon: "🏋️‍♀️", category: "strength" },
    { name: "Glute Bridges", reps: "15 reps", icon: "🍑", category: "strength" },
    { name: "Tricep Dips (chair)", reps: "10 reps", icon: "💺", category: "strength" },
  ],
  core: [
    { name: "Plank Hold", reps: "20 seconds", icon: "🧘‍♀️", category: "core" },
    { name: "Bicycle Crunches", reps: "12 each side", icon: "🚴‍♀️", category: "core" },
    { name: "Dead Bug", reps: "10 each side", icon: "🐛", category: "core" },
    { name: "Bird Dog", reps: "8 each side", icon: "🐕", category: "core" },
    { name: "Side Plank", reps: "15 sec each", icon: "📐", category: "core" },
  ],
  flexibility: [
    { name: "Standing Toe Touch", reps: "20 seconds", icon: "🙆‍♀️", category: "flexibility" },
    { name: "Cat-Cow Stretch", reps: "8 reps", icon: "🐱", category: "flexibility" },
    { name: "Child's Pose", reps: "30 seconds", icon: "🧘", category: "flexibility" },
    { name: "Hip Flexor Stretch", reps: "20 sec each", icon: "🦋", category: "flexibility" },
    { name: "Shoulder Rolls", reps: "10 each way", icon: "🔄", category: "flexibility" },
  ],
};

function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function generateWorkout(goal: Goal, mood: Mood, time: number): WorkoutPlan {
  const moodMultiplier: Record<Mood, number> = {
    energetic: 1.3,
    normal: 1.0,
    tired: 0.7,
    stressed: 0.8,
  };

  const intensityLabel: Record<Mood, string> = {
    energetic: "High Intensity",
    normal: "Moderate",
    tired: "Light & Gentle",
    stressed: "Stress Relief",
  };

  const mult = moodMultiplier[mood];
  const exerciseCount = Math.max(3, Math.round((time / 5) * mult));

  let exercises: Exercise[] = [];

  switch (goal) {
    case "lose-weight":
      exercises = [
        ...pickRandom(exercisePool.cardio, Math.ceil(exerciseCount * 0.5)),
        ...pickRandom(exercisePool.strength, Math.ceil(exerciseCount * 0.3)),
        ...pickRandom(exercisePool.core, Math.ceil(exerciseCount * 0.2)),
      ];
      break;
    case "stay-fit":
      exercises = [
        ...pickRandom(exercisePool.cardio, Math.ceil(exerciseCount * 0.3)),
        ...pickRandom(exercisePool.strength, Math.ceil(exerciseCount * 0.3)),
        ...pickRandom(exercisePool.core, Math.ceil(exerciseCount * 0.2)),
        ...pickRandom(exercisePool.flexibility, Math.ceil(exerciseCount * 0.2)),
      ];
      break;
    case "build-strength":
      exercises = [
        ...pickRandom(exercisePool.strength, Math.ceil(exerciseCount * 0.5)),
        ...pickRandom(exercisePool.core, Math.ceil(exerciseCount * 0.3)),
        ...pickRandom(exercisePool.cardio, Math.ceil(exerciseCount * 0.2)),
      ];
      break;
    case "improve-flexibility":
      exercises = [
        ...pickRandom(exercisePool.flexibility, Math.ceil(exerciseCount * 0.5)),
        ...pickRandom(exercisePool.core, Math.ceil(exerciseCount * 0.3)),
        ...pickRandom(exercisePool.cardio, Math.ceil(exerciseCount * 0.2)),
      ];
      break;
  }

  exercises = exercises.slice(0, exerciseCount);
  const calorieEstimate = Math.round(time * 4 * mult);

  return {
    exercises,
    totalTime: time,
    intensity: intensityLabel[mood],
    calorieEstimate,
  };
}

export function generateCoachMessage(goal: Goal, mood: Mood, time: number): string {
  const goalMessages: Record<Goal, string> = {
    "lose-weight": "calorie-burning cardio and strength moves to maximize fat loss",
    "stay-fit": "a balanced mix of cardio, strength, and flexibility for overall wellness",
    "build-strength": "strength and core exercises to build lean muscle safely",
    "improve-flexibility": "mobility and core activation to improve flexibility safely",
  };

  const moodMessages: Record<Mood, string> = {
    energetic: "Since you're feeling energetic, we've dialed up the intensity to match your vibe",
    normal: "With your balanced energy today, we've kept the intensity moderate and effective",
    tired: "Since you're feeling tired, we've chosen gentler movements to keep you active without overdoing it",
    stressed: "Because you're feeling stressed, we've included calming, rhythmic exercises to help you unwind",
  };

  const goalLabel: Record<Goal, string> = {
    "lose-weight": "weight loss",
    "stay-fit": "staying fit",
    "build-strength": "building strength",
    "improve-flexibility": "flexibility",
  };

  return `${moodMessages[mood]}. With your ${time}-minute ${goalLabel[goal]} session, this workout focuses on ${goalMessages[goal]}. You've got this! 💪`;
}

export interface WeeklyDayPlan {
  day: string;
  focus: string;
  duration: number;
  emoji: string;
  isRest: boolean;
}

export interface WeeklyPlan {
  days: WeeklyDayPlan[];
  coachExplanation: string;
}

export function generateWeeklyPlan(goal: Goal, mood: Mood, time: number): WeeklyPlan {
  const plans: Record<Goal, WeeklyDayPlan[]> = {
    "lose-weight": [
      { day: "Mon", focus: "Cardio & Core Burn", duration: time, emoji: "🔥", isRest: false },
      { day: "Tue", focus: "Strength & Toning", duration: time, emoji: "💪", isRest: false },
      { day: "Wed", focus: "Active Recovery Yoga", duration: 10, emoji: "🧘", isRest: false },
      { day: "Thu", focus: "HIIT Fat Blast", duration: time, emoji: "⚡", isRest: false },
      { day: "Fri", focus: "Full Body Circuit", duration: time, emoji: "🏋️‍♀️", isRest: false },
      { day: "Sat", focus: "Light Walk & Stretch", duration: 15, emoji: "🚶‍♀️", isRest: false },
      { day: "Sun", focus: "Rest & Recover", duration: 0, emoji: "😴", isRest: true },
    ],
    "stay-fit": [
      { day: "Mon", focus: "Cardio Mix", duration: time, emoji: "🏃‍♀️", isRest: false },
      { day: "Tue", focus: "Upper Body Strength", duration: time, emoji: "💪", isRest: false },
      { day: "Wed", focus: "Flexibility & Balance", duration: 15, emoji: "🧘‍♀️", isRest: false },
      { day: "Thu", focus: "Lower Body Power", duration: time, emoji: "🦵", isRest: false },
      { day: "Fri", focus: "Core & Stability", duration: time, emoji: "🎯", isRest: false },
      { day: "Sat", focus: "Fun Dance Workout", duration: 15, emoji: "💃", isRest: false },
      { day: "Sun", focus: "Rest & Recover", duration: 0, emoji: "😴", isRest: true },
    ],
    "build-strength": [
      { day: "Mon", focus: "Upper Body Push", duration: time, emoji: "💪", isRest: false },
      { day: "Tue", focus: "Lower Body Squats & Lunges", duration: time, emoji: "🦵", isRest: false },
      { day: "Wed", focus: "Active Recovery & Mobility", duration: 10, emoji: "🔄", isRest: false },
      { day: "Thu", focus: "Upper Body Pull & Core", duration: time, emoji: "🏋️‍♀️", isRest: false },
      { day: "Fri", focus: "Full Body Strength", duration: time, emoji: "⚡", isRest: false },
      { day: "Sat", focus: "Core & Flexibility", duration: 15, emoji: "🧘", isRest: false },
      { day: "Sun", focus: "Rest & Recover", duration: 0, emoji: "😴", isRest: true },
    ],
    "improve-flexibility": [
      { day: "Mon", focus: "Full Body Stretch", duration: time, emoji: "🙆‍♀️", isRest: false },
      { day: "Tue", focus: "Yoga Flow", duration: time, emoji: "🧘", isRest: false },
      { day: "Wed", focus: "Hip & Back Mobility", duration: time, emoji: "🦋", isRest: false },
      { day: "Thu", focus: "Light Strength & Balance", duration: 15, emoji: "🎯", isRest: false },
      { day: "Fri", focus: "Deep Stretch Session", duration: time, emoji: "🌸", isRest: false },
      { day: "Sat", focus: "Gentle Walk & Cool Down", duration: 15, emoji: "🚶‍♀️", isRest: false },
      { day: "Sun", focus: "Rest & Recover", duration: 0, emoji: "😴", isRest: true },
    ],
  };

  const explanations: Record<Goal, string> = {
    "lose-weight": `This plan alternates between high-calorie burn days and recovery to keep your metabolism active while preventing burnout. The mid-week yoga helps reduce cortisol, which supports fat loss. Consistency over 7 days builds the habit loop your body needs!`,
    "stay-fit": `A balanced weekly mix keeps all muscle groups engaged and avoids plateaus. We've included flexibility and fun sessions to keep you motivated. One rest day ensures full recovery so you can show up strong every week!`,
    "build-strength": `Progressive overload across the week targets different muscle groups for safe, steady gains. Recovery days between intense sessions allow muscle repair. This structure builds functional strength without risking injury!`,
    "improve-flexibility": `Daily mobility work gradually increases range of motion safely. We've mixed in light strength to support joint stability alongside flexibility gains. The variety keeps your body adapting and prevents stiffness!`,
  };

  return {
    days: plans[goal],
    coachExplanation: explanations[goal],
  };
}

const motivationalQuotes = [
  "She believed she could, so she did. 💪",
  "Strong is the new beautiful. ✨",
  "Your body can stand almost anything. It's your mind you have to convince. 🧠",
  "Fitness is not about being better than someone else. It's about being better than you used to be. 🌟",
  "A little progress each day adds up to big results. 📈",
  "Don't wish for it, work for it. 🔥",
  "You don't have to be extreme, just consistent. 💫",
  "The only bad workout is the one that didn't happen. 🏃‍♀️",
  "Take care of your body. It's the only place you have to live. 🏠",
  "You are stronger than you think. 💪✨",
  "Every rep counts. Every step matters. 👣",
  "Sweat is just fat crying. 😅",
  "Be patient with yourself. Nothing in nature blooms all year. 🌸",
  "Your health is an investment, not an expense. 💎",
  "Small steps every day lead to big changes. 🦋",
];

export function getDailyQuote(): string {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return motivationalQuotes[dayOfYear % motivationalQuotes.length];
}

export interface ProgressData {
  workoutsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  totalCalories: number;
  lastWorkoutDate: string | null;
  weeklyData: { day: string; workouts: number; calories: number }[];
}

const STREAK_MILESTONES = [3, 7, 14, 21, 30, 50, 100];

export function getStreakMilestone(streak: number): number | null {
  return STREAK_MILESTONES.find((m) => m === streak) ?? null;
}

export function getNextMilestone(streak: number): number {
  return STREAK_MILESTONES.find((m) => m > streak) ?? STREAK_MILESTONES[STREAK_MILESTONES.length - 1];
}

function getDateString(date: Date = new Date()): string {
  return date.toISOString().split("T")[0];
}

export function getProgress(): ProgressData {
  const stored = localStorage.getItem("shefit-progress");
  if (stored) {
    const data = JSON.parse(stored);
    // Migrate old data
    if (data.longestStreak === undefined) data.longestStreak = data.currentStreak || 0;
    if (data.lastWorkoutDate === undefined) data.lastWorkoutDate = null;
    // Check if streak is broken (missed a day)
    if (data.lastWorkoutDate) {
      const last = new Date(data.lastWorkoutDate);
      const today = new Date(getDateString());
      const diffDays = Math.floor((today.getTime() - last.getTime()) / 86400000);
      if (diffDays > 1) {
        data.currentStreak = 0;
      }
    }
    return data;
  }
  return {
    workoutsCompleted: 0,
    currentStreak: 0,
    longestStreak: 0,
    totalCalories: 0,
    lastWorkoutDate: null,
    weeklyData: [
      { day: "Mon", workouts: 0, calories: 0 },
      { day: "Tue", workouts: 0, calories: 0 },
      { day: "Wed", workouts: 0, calories: 0 },
      { day: "Thu", workouts: 0, calories: 0 },
      { day: "Fri", workouts: 0, calories: 0 },
      { day: "Sat", workouts: 0, calories: 0 },
      { day: "Sun", workouts: 0, calories: 0 },
    ],
  };
}

export function completeWorkout(calories: number): { progress: ProgressData; newMilestone: number | null } {
  const progress = getProgress();
  const today = getDateString();
  const alreadyWorkedOutToday = progress.lastWorkoutDate === today;

  progress.workoutsCompleted += 1;
  progress.totalCalories += calories;

  if (!alreadyWorkedOutToday) {
    progress.currentStreak += 1;
    progress.lastWorkoutDate = today;
  }

  if (progress.currentStreak > progress.longestStreak) {
    progress.longestStreak = progress.currentStreak;
  }

  const dayIndex = new Date().getDay();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayLabel = days[dayIndex];
  const dayData = progress.weeklyData.find((d) => d.day === todayLabel);
  if (dayData) {
    dayData.workouts += 1;
    dayData.calories += calories;
  }

  localStorage.setItem("shefit-progress", JSON.stringify(progress));

  const milestone = !alreadyWorkedOutToday ? getStreakMilestone(progress.currentStreak) : null;
  return { progress, newMilestone: milestone };
}
