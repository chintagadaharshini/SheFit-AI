import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Link } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { hasProfile } from "@/lib/profile";
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { Sun, Moon } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import HomePage from "@/pages/HomePage";
import WorkoutPage from "@/pages/WorkoutPage";
import ProgressPage from "@/pages/ProgressPage";
import MotivationPage from "@/pages/MotivationPage";
import ProfilePage from "@/pages/ProfilePage";
import OnboardingPage from "@/pages/OnboardingPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const RequireProfile = ({ children }: { children: React.ReactNode }) => {
  if (!hasProfile()) {
    return <Navigate to="/onboarding" replace />;
  }
  return <>{children}</>;
};

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="w-4 h-4 text-foreground" />
      ) : (
        <Sun className="w-4 h-4 text-foreground" />
      )}
    </button>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route
              path="/*"
              element={
                <RequireProfile>
                  <div className="min-h-screen pb-20 md:pb-6">
                    <header className="sticky top-0 z-40 bg-card/70 backdrop-blur-xl border-b border-border/50">
                      <div className="max-w-3xl lg:max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl gradient-hero flex items-center justify-center shadow-soft">
                            <span className="text-sm font-bold text-primary-foreground">S</span>
                          </div>
                          <div>
                            <span className="text-lg font-extrabold font-display text-primary">SheFit</span>
                            <span className="text-lg font-extrabold font-display text-secondary ml-0.5">AI</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <nav className="hidden md:flex items-center gap-1">
                            {[
                              { to: "/", label: "Home" },
                              { to: "/workout", label: "Workout" },
                              { to: "/progress", label: "Progress" },
                              { to: "/motivation", label: "Motivate" },
                            ].map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </nav>
                          <ThemeToggle />
                          <Link to="/profile" className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform">
                            <span className="text-xs font-bold text-primary-foreground">👤</span>
                          </Link>
                        </div>
                      </div>
                    </header>
                  <main className="max-w-3xl lg:max-w-5xl mx-auto px-5 py-6">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/workout" element={<WorkoutPage />} />
                      <Route path="/progress" element={<ProgressPage />} />
                      <Route path="/motivation" element={<MotivationPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                  <BottomNav />
                </div>
              </RequireProfile>
            }
          />
        </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
