import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { AppHeader, Button, Card } from "../../components/ui";
import { Timer, ShieldCheck, Lock } from "lucide-react";

export default function Checkout() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft < 120; // 2 minutes

  return (
    <div className="min-h-screen bg-background pb-[100px]">
      <AppHeader title="Checkout" />
      
      {/* Timer Banner */}
      <motion.div 
        animate={isUrgent ? { backgroundColor: "#F59E0B" } : { backgroundColor: "#1E1E2A" }}
        className={`px-6 py-3 flex items-center justify-between text-white transition-colors duration-500`}
      >
        <div className="flex items-center space-x-2">
          <Timer className={`h-5 w-5 ${isUrgent ? "animate-pulse" : ""}`} />
          <span className="text-label-md font-bold uppercase tracking-wider">Seats Secured</span>
        </div>
        <div className="text-h3 font-black tabular-nums">
          {minutes}:{seconds.toString().padStart(2, '0')}
        </div>
      </motion.div>

      <div className="p-6 space-y-8">
        <div className="text-center space-y-2">
          <p className="text-body-lg text-text-secondary">Please complete your payment within the time limit to guarantee your selected seats.</p>
        </div>

        <section className="space-y-4">
          <h3 className="text-label-sm font-bold uppercase text-text-secondary px-1">Payment Method</h3>
          <button 
            onClick={() => navigate("/payment/method")}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-card border border-border group active:scale-[0.98] transition-all"
          >
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Lock className="h-5 w-5" />
              </div>
              <span className="text-label-lg font-bold">Select Payment Method</span>
            </div>
            <div className="h-6 w-6 rounded-full border border-border group-hover:border-primary transition-colors" />
          </button>
        </section>

        <section className="space-y-4">
          <h3 className="text-label-sm font-bold uppercase text-text-secondary px-1">Summary</h3>
          <div className="p-5 rounded-3xl bg-elevated border border-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-body-md text-text-secondary">2 Tickets • Regular</span>
              <span className="font-bold">$130.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-body-md text-text-secondary">Fees & Taxes</span>
              <span className="font-bold">$16.04</span>
            </div>
            <div className="pt-4 border-t border-border/50 flex justify-between items-center">
              <span className="text-label-lg font-bold">Total Payable</span>
              <span className="text-h2 font-black text-primary">$146.04</span>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-center space-x-2 text-text-disabled">
          <ShieldCheck className="h-4 w-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">PCI Compliant & Secure</span>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-lg border-t border-border z-50 pb-safe">
        <Button 
          size="lg" 
          className="w-full"
          onClick={() => navigate("/payment/method")}
        >
          Pay $146.04
        </Button>
      </div>

      {/* Expiry Modal Placeholder */}
      <AnimatePresence>
        {timeLeft <= 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-6 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-sm bg-card rounded-3xl p-8 text-center"
            >
              <div className="h-20 w-20 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-6">
                <Timer className="h-10 w-10 text-error" />
              </div>
              <h2 className="text-h2 font-black mb-2">Session Expired</h2>
              <p className="text-body-lg text-text-secondary mb-8">Sorry, your seat reservation has expired. Please start over to select new seats.</p>
              <Button onClick={() => navigate("/home")} className="w-full">Back to Home</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
