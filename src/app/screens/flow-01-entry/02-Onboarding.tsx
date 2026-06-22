import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui";
import { ArrowRight, Clapperboard, Trophy, Ticket } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const SLIDES = [
  {
    badge: "🎬 Exclusive Feature",
    title: "Book Movie Tickets — Right Here",
    description: "The only all-in-one app where you can grab cinema seats alongside concerts & events. One app, every experience.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdGVyfGVufDF8fHx8MTc4MDkxMDE2NnwA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-red-900/60 via-black/30 to-transparent",
    accent: "#E53E3E",
    icon: Clapperboard,
  },
  {
    badge: "⚽ Sports Tickets",
    title: "Football Tickets, No Extra Apps",
    description: "Premier League, FA Cup, Champions League — book your seat at the match without leaving the app. Britain's game, finally simplified.",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHN0YWRpdW18ZW58MXx8fHwxNzgwOTEwMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-green-900/70 via-black/30 to-transparent",
    accent: "#276749",
    icon: Trophy,
  },
  {
    badge: null,
    title: "Discover Your City's Rhythm",
    description: "From underground club nights to massive stadium concerts, find what moves you.",
    image: "https://images.unsplash.com/photo-1665035212282-3e117d618b36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2R8ZW58MXx8fHwxNzgwOTEwMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-blue-900/50 via-black/20 to-transparent",
    accent: "#6B46C1",
    icon: Ticket,
  },
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (current === SLIDES.length - 1) {
      navigate("/login");
    } else {
      setCurrent(current + 1);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-background text-foreground overflow-hidden">
      <div className="absolute top-0 right-0 p-6 z-10">
        <button onClick={() => navigate("/login")} className="text-body-md font-semibold text-text-secondary">
          Skip
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex h-full flex-col items-center justify-center px-6"
          >
            {/* Hero image */}
            <div className="relative mb-8 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-border">
              <ImageWithFallback
                src={SLIDES[current].image}
                alt={SLIDES[current].title}
                className="h-full w-full object-cover"
              />
              {/* Per-slide color gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${SLIDES[current].gradient}`} />

              {/* Cinema badge — first slide only */}
              {SLIDES[current].badge && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute top-4 left-4"
                >
                  <div className="flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-3 py-1.5">
                    <span className="text-[11px] font-bold text-white tracking-wide uppercase">
                      {SLIDES[current].badge}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Slide icon chip — bottom-left */}
              {(() => {
                const Icon = SLIDES[current].icon;
                return (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-black/50 backdrop-blur-md border border-white/20"
                  >
                    <Icon className="h-5 w-5 text-white" strokeWidth={1.8} />
                  </motion.div>
                );
              })()}
            </div>

            <div className="text-center">
              <h2 className="mb-4 text-display-sm font-bold leading-tight">
                {SLIDES[current].title}
              </h2>
              <p className="text-body-lg text-text-secondary">
                {SLIDES[current].description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-8 space-y-8">
        {/* Progress dots */}
        <div className="flex justify-center space-x-2">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                i === current ? "w-8 bg-primary" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>

        <Button onClick={next} className="w-full" rightIcon={<ArrowRight className="h-5 w-5" strokeWidth={2.5} />}>
          {current === SLIDES.length - 1 ? "Get Started" : "Next"}
        </Button>
      </div>
    </div>
  );
}
