import React from "react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { House, Compass, Ticket, UserRound, ArrowLeft, MoreHorizontal, MapPin, BellDot } from "lucide-react";
import { NavLink, useNavigate, useLocation } from "react-router";

/**
 * Utility for Tailwind class merging
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Button Component
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive" | "outline" | "line";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, leftIcon, rightIcon, children, onDrag: _onDrag, onDragStart: _onDragStart, onDragEnd: _onDragEnd, ...props }, ref) => {
    const sizes = {
      sm: "h-9 px-4 text-label-sm rounded-xl",
      md: "h-[52px] px-6 text-label-lg rounded-2xl",
      lg: "h-14 px-8 text-label-lg rounded-2xl",
    };

    const variantStyles = {
      primary: "bg-primary text-white",
      secondary: "bg-secondary text-white",
      ghost: "bg-transparent text-foreground hover:bg-muted",
      destructive: "bg-destructive text-white",
      outline: "bg-transparent border-2 border-border text-foreground hover:bg-muted",
      line: "bg-transparent border-b-2 border-primary rounded-none px-0 h-auto text-primary hover:opacity-80",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        whileHover={variant !== 'line' ? { scale: 1.01 } : {}}
        className={cn(
          "inline-flex items-center justify-center font-bold transition-all active:opacity-90 disabled:pointer-events-none disabled:opacity-40",
          variantStyles[variant],
          sizes[size],
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          leftIcon && <span className="mr-2 text-[20px]">{leftIcon}</span>
        )}
        {children}
        {!isLoading && rightIcon && <span className="ml-2 text-[20px]">{rightIcon}</span>}
      </motion.button>
    );
  }
);

/**
 * Input Component
 */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label && <label className="text-label-lg font-medium block text-foreground">{label}</label>}
        <input
          ref={ref}
          className={cn(
            "flex h-[48px] w-full rounded-md border border-border bg-elevated px-4 py-2 text-body-lg ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 transition-all text-foreground",
            error && "ring-2 ring-destructive",
            className
          )}
          {...props}
        />
        {error && <p className="text-body-sm text-destructive">{error}</p>}
      </div>
    );
  }
);

/**
 * Card Component
 */
export const Card = ({ className, children, onDrag: _onDrag, onDragStart: _onDragStart, onDragEnd: _onDragEnd, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.01 }}
    transition={{ duration: 0.2 }}
    className={cn(
      "rounded-[20px] border border-border bg-card text-card-foreground transition-all overflow-hidden",
      className
    )}
    {...props}
  >
    {children}
  </motion.div>
);

/**
 * Navigation Bar Component - Floating Pill Style
 */
export const BottomNav = () => {
  const tabs = [
    { label: "Home", icon: House, path: "/home" },
    { label: "Search", icon: Compass, path: "/category/all" },
    { label: "Tickets", icon: Ticket, path: "/history" },
    { label: "Profile", icon: UserRound, path: "/profile" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-sm">
      <div className="grid grid-cols-4 h-[76px] items-center bg-background/80 backdrop-blur-2xl border border-border rounded-[32px] px-2 shadow-xl">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={({ isActive }) =>
              cn(
                "relative flex h-full flex-col items-center justify-center transition-all duration-300 text-center cursor-pointer",
                isActive ? "text-primary scale-105" : "text-text-secondary hover:text-foreground"
              )
            }
          >
            {({ isActive }) => (
              <div className="relative py-2 px-1 flex flex-col items-center justify-center w-full h-[60px]">
                <tab.icon className="h-5.5 w-5.5 mb-1" strokeWidth={isActive ? 2.5 : 2} />
                <span className={cn(
                  "text-[10px] tracking-wide transition-all",
                  isActive ? "text-primary font-black opacity-100" : "text-text-secondary font-medium opacity-80"
                )}>
                  {tab.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-pill-active"
                    className="absolute inset-x-2 inset-y-0.5 bg-primary/10 rounded-2xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

/**
 * App Header - Floating Glass Style
 */
export const AppHeader = ({ title, action, showBack = true }: { title?: string; action?: React.ReactNode; showBack?: boolean }) => {
  const navigate = useNavigate();
  return (
    <div className="sticky top-4 z-40 px-4 pt-safe">
      <div className="flex h-[64px] items-center justify-between bg-background/80 backdrop-blur-xl border border-border px-4 rounded-[24px]">
        <div className="flex items-center space-x-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-elevated border border-border text-foreground active:scale-90 transition-transform cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>
          )}
          {title && <h1 className="text-h3 font-black tracking-tight text-foreground">{title}</h1>}
        </div>
        <div className="flex items-center space-x-2 text-foreground">
          {action}
        </div>
      </div>
    </div>
  );
};

/**
 * Section Header
 */
export const SectionHeader = ({ title, action, className }: { title: string; action?: React.ReactNode; className?: string }) => (
  <div className={cn("flex items-center justify-between mb-4", className)}>
    <h2 className="text-h2 font-black tracking-tight text-foreground">{title}</h2>
    {action}
  </div>
);

/**
 * Page Transition Wrapper
 */
export const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="flex flex-col flex-1"
  >
    {children}
  </motion.div>
);
