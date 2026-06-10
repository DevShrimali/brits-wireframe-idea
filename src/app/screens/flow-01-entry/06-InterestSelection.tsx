import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Button, AppHeader } from "../../components/ui";
import { Check } from "lucide-react";

const INTERESTS = [
  { id: "concerts", label: "Live Concerts", icon: "🎸" },
  { id: "cinema", label: "Cinema & Movies", icon: "🍿" },
  { id: "clubs", label: "Clubbing", icon: "💃" },
  { id: "festivals", label: "Music Festivals", icon: "🎡" },
  { id: "comedy", label: "Comedy Shows", icon: "😂" },
  { id: "sports", label: "Sports Events", icon: "🏀" },
  { id: "theatre", label: "Theatre & Arts", icon: "🎭" },
  { id: "workshops", label: "Workshops", icon: "🎨" },
  { id: "student", label: "Student Parties", icon: "🎓" },
  { id: "jazz", label: "Jazz & Blues", icon: "🎷" },
  { id: "rock", label: "Rock & Indie", icon: "🤘" },
  { id: "electronic", label: "Electronic", icon: "🎹" },
];

export default function InterestSelection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/verify-device");
    }, 1200);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader title="Personalize Feed" />
      
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="mb-8">
          <h2 className="text-h2 font-bold mb-2">What's your vibe?</h2>
          <p className="text-body-lg text-text-secondary">
            Pick at least 2 interests to help us personalize your discovery experience.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {INTERESTS.map((interest) => {
            const isSelected = selected.includes(interest.id);
            return (
              <motion.button
                key={interest.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggle(interest.id)}
                className={`
                  flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all h-32
                  ${isSelected ? "border-primary bg-primary/10" : "border-border bg-card"}
                `}
              >
                <span className="text-3xl mb-2">{interest.icon}</span>
                <span className={`text-label-md font-bold ${isSelected ? "text-primary" : "text-foreground"}`}>
                  {interest.label}
                </span>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center"
                  >
                    <Check className="h-3 w-3 text-white" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="p-6 pb-10 border-t border-border bg-background">
        <Button
          onClick={handleSave}
          className="w-full"
          disabled={selected.length < 2}
          isLoading={loading}
        >
          {selected.length < 2 
            ? `Select ${2 - selected.length} more` 
            : "Continue"}
        </Button>
      </div>
    </div>
  );
}
