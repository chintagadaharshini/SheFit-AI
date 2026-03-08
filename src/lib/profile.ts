import type { Goal } from "./workout-engine";

export interface UserProfile {
  name: string;
  age: number;
  goal: Goal;
  createdAt: string;
}

const STORAGE_KEY = "shefit-profile";

export function getProfile(): UserProfile | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function hasProfile(): boolean {
  return getProfile() !== null;
}
