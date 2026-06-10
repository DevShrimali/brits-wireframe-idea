import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const SLIDES = [
  {
    title: "Discover Your City's Rhythm",
    description: "From underground club nights to massive stadium concerts, find what moves you.",
    image: "https://images.unsplash.com/photo-1665035212282-3e117d618b36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2R8ZW58MXx8fHwxNzgwOTEwMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "blue",
  },
  {
    title: "Seamless Ticket Booking",
    description: "Secure your spot in seconds. No hidden fees, no stress. Just pure vibes.",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsfGVufDF8fHx8MTc4MTAzNzc5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    color: "purple",
  },
  {
    title: "Entry Made Simple",
    description: "Your phone is your ticket. Fast entry, safe transfers, and exclusive event info.",
    image: "https://images.unsplash.com/photo-1578736641330-3155e606cd40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMGNsdWIlMjBkYW5jZXxlbnwxfHx8fDE3ODEwMzc3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "green",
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
            <div className="relative mb-12 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-border">
              <ImageWithFallback
                src={SLIDES[current].image}
                alt={SLIDES[current].title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-image-gradient" />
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
