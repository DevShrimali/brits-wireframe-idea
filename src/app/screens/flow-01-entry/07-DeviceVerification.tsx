import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui";
import { ShieldCheck, ShieldAlert, Smartphone } from "lucide-react";

export default function DeviceVerification() {
  const [status, setStatus] = useState<"pending" | "success" | "failed">("pending");
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("success");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-screen flex-col bg-background p-6">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="relative mb-12">
          <motion.div
            animate={status === "pending" ? { 
              scale: [1, 1.1, 1],
              opacity: [0.5, 1, 0.5]
            } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -inset-8 rounded-full bg-blue-500/10 blur-2xl"
          />
          
          <div className="relative h-32 w-32 rounded-full bg-elevated border-2 border-border flex items-center justify-center">
            {status === "pending" && <Smartphone className="h-16 w-16 text-blue-500 animate-pulse" />}
            {status === "success" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                <ShieldCheck className="h-16 w-16 text-success" />
              </motion.div>
            )}
            {status === "failed" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                <ShieldAlert className="h-16 w-16 text-error" />
              </motion.div>
            )}
          </div>
        </div>

        <motion.div
          key={status}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xs"
        >
          <h2 className="text-h2 font-bold mb-4">
            {status === "pending" && "Verifying Device"}
            {status === "success" && "Device Verified"}
            {status === "failed" && "Verification Failed"}
          </h2>
          <p className="text-body-lg text-text-secondary">
            {status === "pending" && "We're securing your account by verifying this device. Please wait a moment."}
            {status === "success" && "Great! Your device is secure and ready to book tickets safely."}
            {status === "failed" && "We couldn't verify your device. This might be due to a poor connection."}
          </p>
        </motion.div>
      </div>

      <div className="pb-10">
        {status === "success" ? (
          <Button onClick={() => navigate("/home")} className="w-full">
            Enter Brit Vibe
          </Button>
        ) : status === "failed" ? (
          <Button onClick={() => setStatus("pending")} variant="outline" className="w-full">
            Try Again
          </Button>
        ) : (
          <div className="h-[52px]" /> // Spacer
        )}
      </div>
    </div>
  );
}
