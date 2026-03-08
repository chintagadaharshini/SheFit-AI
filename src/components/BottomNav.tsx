import { NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { Home, Dumbbell, BarChart3, Sparkles } from "lucide-react";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/workout", label: "Workout", icon: Dumbbell },
  { to: "/progress", label: "Progress", icon: BarChart3 },
  { to: "/motivation", label: "Motivate", icon: Sparkles },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-lg border-t border-border z-50 safe-area-bottom">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <RouterNavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
              <span className="text-[10px] font-semibold">{item.label}</span>
              {isActive && <div className="w-1 h-1 rounded-full bg-primary" />}
            </RouterNavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
