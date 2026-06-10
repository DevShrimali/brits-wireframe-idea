import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { Button } from "../../components/ui";
import { Check, Calendar, MapPin, Ticket, Share2, Download } from "lucide-react";

export default function PaymentResult() {
  const navigate = useNavigate();

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#6C63FF", "#FF6B9D", "#22C55E"]
    });
  }, []);

  return (
    <div className="min-h-screen bg-background p-6 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="h-24 w-24 rounded-full bg-success flex items-center justify-center text-white mb-8"
        >
          <Check className="h-12 w-12 stroke-[3]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-display-sm font-black mb-4">Payment Successful!</h1>
          <p className="text-body-lg text-text-secondary mb-12">
            Woohoo! Your tickets are confirmed. We've sent the details to your email.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="w-full max-w-sm rounded-[2.5rem] bg-card border-2 border-success/20 p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4">
            <Ticket className="h-10 w-10 text-success/10 rotate-12" />
          </div>
          
          <div className="text-left space-y-6">
            <div>
              <p className="text-[10px] font-bold uppercase text-text-secondary tracking-widest mb-1">Event</p>
              <h3 className="text-h3 font-black">After Hours: Midnight Session</h3>
            </div>
            
            <div className="flex space-x-8">
              <div>
                <p className="text-[10px] font-bold uppercase text-text-secondary tracking-widest mb-1">Date</p>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3 text-primary" />
                  <span className="text-label-md font-bold">Jun 15, 2026</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-text-secondary tracking-widest mb-1">Seats</p>
                <div className="flex items-center space-x-1">
                  <Ticket className="h-3 w-3 text-primary" />
                  <span className="text-label-md font-bold">Row C: 5, 6</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase text-text-secondary tracking-widest mb-1">Venue</p>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3 text-primary" />
                <span className="text-label-md font-bold">Madison Square Garden, NY</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t-2 border-dashed border-border flex justify-between">
            <div className="flex flex-col items-center space-y-1">
              <button className="h-10 w-10 rounded-full bg-elevated flex items-center justify-center text-foreground active:scale-90 transition-transform">
                <Share2 className="h-5 w-5" />
              </button>
              <span className="text-[10px] font-bold uppercase text-text-secondary">Share</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <button className="h-10 w-10 rounded-full bg-elevated flex items-center justify-center text-foreground active:scale-90 transition-transform">
                <Download className="h-5 w-5" />
              </button>
              <span className="text-[10px] font-bold uppercase text-text-secondary">Save PDF</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 pb-8 space-y-4">
        <Button onClick={() => navigate("/ticket/1")} className="w-full">
          View Ticket
        </Button>
        <Button variant="ghost" onClick={() => navigate("/home")} className="w-full">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
