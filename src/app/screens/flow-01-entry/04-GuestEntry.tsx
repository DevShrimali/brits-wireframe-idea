import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui";
import { Search, MapPin, Sparkles } from "lucide-react";

export default function GuestEntry() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen flex-col bg-background p-6">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-8 rounded-full bg-primary/10 p-6"
        >
          <Sparkles className="h-12 w-12 text-primary" />
        </motion.div>
        
        <h1 className="text-display-sm font-bold mb-4">Explore as Guest</h1>
        <p className="text-body-lg text-text-secondary mb-12">
          Discover events, venues, and artists near you. Sign in whenever you're ready to book.
        </p>

        <div className="w-full space-y-4">
          <div className="flex items-center space-x-4 p-4 rounded-xl bg-elevated text-left">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Search className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-label-lg font-bold">Smart Discovery</p>
              <p className="text-body-sm text-text-secondary">Find events matching your vibe.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 rounded-xl bg-elevated text-left">
            <div className="p-2 rounded-lg bg-amber-500/10">
              <MapPin className="h-6 w-6 text-amber-500" />
            </div>
            <div>
              <p className="text-label-lg font-bold">Local Events</p>
              <p className="text-body-sm text-text-secondary">Explore what's happening in your city.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 pb-8">
        <Button 
          onClick={() => navigate("/home")} 
          className="w-full bg-black hover:bg-black/90 text-white rounded-full h-[52px]"
        >
          Continue as Guest
        </Button>
        <Button variant="ghost" onClick={() => navigate("/login")} className="w-full">
          Back to Login
        </Button>
      </div>
    </div>
  );
}
