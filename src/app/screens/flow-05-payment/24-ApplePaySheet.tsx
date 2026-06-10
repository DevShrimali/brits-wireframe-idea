import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Drawer } from "vaul";
import { Button } from "../../components/ui";
import { Apple, Smartphone, ShieldCheck, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ApplePaySheet() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setOpen(false);
        setTimeout(() => navigate("/payment/result"), 300);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [success, navigate]);

  const handlePay = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black/20 flex items-center justify-center p-6 backdrop-blur-sm">
      <Drawer.Root open={open} onOpenChange={setOpen} dismissible={!verifying && !success}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
          <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 flex flex-col rounded-t-[32px] bg-card p-6 focus:outline-none max-w-lg mx-auto border-t border-border">
            <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-border" />
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <Apple className="h-6 w-6" />
                <span className="text-h3 font-black">Pay</span>
              </div>
              <div className="text-right">
                <span className="text-h3 font-black">$146.04</span>
              </div>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-center py-4 border-b border-border">
                <span className="text-label-sm font-bold uppercase text-text-secondary">Card</span>
                <div className="flex items-center space-x-2">
                  <div className="h-6 w-9 bg-black rounded flex items-center justify-center text-[8px] text-white font-bold">VISA</div>
                  <span className="text-body-md font-bold">Apple Pay (•••• 4242)</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-4 border-b border-border">
                <span className="text-label-sm font-bold uppercase text-text-secondary">Contact</span>
                <span className="text-body-md font-bold">john.doe@icloud.com</span>
              </div>

              <div className="flex flex-col items-center py-8">
                <AnimatePresence mode="wait">
                  {verifying ? (
                    <motion.div 
                      key="verifying"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex flex-col items-center space-y-4"
                    >
                      <div className="h-16 w-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                      <p className="text-label-lg font-bold">Processing...</p>
                    </motion.div>
                  ) : success ? (
                    <motion.div 
                      key="success"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex flex-col items-center space-y-4"
                    >
                      <div className="h-16 w-16 rounded-full bg-success flex items-center justify-center text-white">
                        <Check className="h-10 w-10" />
                      </div>
                      <p className="text-label-lg font-bold text-success">Payment Complete</p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="idle"
                      initial={{ scale: 1, opacity: 1 }}
                      className="flex flex-col items-center space-y-4"
                    >
                      <div className="h-16 w-16 rounded-full bg-elevated flex items-center justify-center text-foreground relative">
                        <Smartphone className="h-8 w-8" />
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute inset-0 rounded-full border-2 border-primary"
                        />
                      </div>
                      <p className="text-label-lg font-bold">Double Click to Pay</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-16 text-xl" 
              onClick={handlePay}
              disabled={verifying || success}
            >
              Pay with Apple Pay
            </Button>
            
            <div className="mt-4 flex items-center justify-center space-x-2 text-text-disabled pb-4">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Face ID Verified</span>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
