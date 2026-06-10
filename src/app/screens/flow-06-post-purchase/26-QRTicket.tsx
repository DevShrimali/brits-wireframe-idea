import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { AppHeader, BottomNav, PageTransition, Button, cn } from "../../components/ui";

// Re-check imports
import { Share, Download as Save, Info as Detail, CheckCircle2 as Check, Timer as Time, AlertTriangle as Alert } from "lucide-react";

export default function QRTicket() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"valid" | "used" | "expired" | "duplicate">("valid");

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[140px]">
        <AppHeader 
          title="Digital Ticket" 
          action={<button className="h-10 w-10 flex items-center justify-center rounded-xl bg-elevated border border-border"><Share className="h-5 w-5" strokeWidth={1.5} /></button>} 
        />
        
        <div className="p-8">
          <div className="flex justify-center space-x-2 mb-10 bg-elevated p-1.5 rounded-[20px] w-fit mx-auto border border-border">
            {["valid", "used", "expired", "duplicate"].map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s as any)}
                className={`
                  px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all
                  ${status === s ? "bg-primary text-white scale-105" : "text-text-secondary opacity-60 hover:opacity-100"}
                `}
              >
                {s}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className={`
              relative rounded-[3rem] bg-card border border-border overflow-hidden
              ${status !== "valid" ? "opacity-90 grayscale-[0.5]" : ""}
            `}
          >
            {/* Status Indicator Bar */}
            <div className={cn(
              "h-2 w-full",
              status === "valid" ? "bg-success" : 
              status === "used" ? "bg-text-secondary" : 
              status === "expired" ? "bg-error" : "bg-warning"
            )} />

            {/* Ticket Header */}
            <div className="p-10 pb-6 text-center">
              <h2 className="text-h2 font-black tracking-tighter mb-1 uppercase">After Hours: Midnight</h2>
              <p className="text-body-sm font-bold text-text-secondary uppercase tracking-[0.2em] opacity-60">15 Jun 2026 • 21:00</p>
            </div>

            {/* QR Area */}
            <div className="px-10 pb-10 flex flex-col items-center">
              <div className={`
                relative p-8 rounded-[2.5rem] bg-white aspect-square w-full max-w-[260px]
                ${status !== "valid" ? "opacity-30" : ""}
              `}>
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=BV-2026-00847&color=${status === "valid" ? "000000" : "666666"}`} 
                  alt="QR Code" 
                  className="w-full h-full"
                />
                
                {status === "valid" && (
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute inset-4 border-2 border-primary rounded-[2rem]"
                  />
                )}
              </div>

              <div className="mt-8 flex items-center space-x-3">
                {status === "valid" && (
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-success/10 border border-success/20">
                    <Check className="h-5 w-5 text-success" strokeWidth={1.5} />
                    <span className="text-[11px] font-black text-success uppercase tracking-widest">Entry Valid</span>
                  </div>
                )}
                {status !== "valid" && (
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-elevated border border-border opacity-60">
                    <Time className="h-5 w-5 text-text-secondary" strokeWidth={1.5} />
                    <span className="text-[11px] font-black text-text-secondary uppercase tracking-widest">{status}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Ticket Footer (Stub) */}
            <div className="bg-elevated p-10 border-t-2 border-dashed border-border flex justify-between relative">
              {/* Punch holes */}
              <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-background border border-border" />
              <div className="absolute -top-4 -right-4 h-8 w-8 rounded-full bg-background border border-border" />
              
              <div className="text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-40 mb-1">Gate</p>
                <p className="text-h3 font-black">4A</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-40 mb-1">Row</p>
                <p className="text-h3 font-black">C12</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-40 mb-1">Seat</p>
                <p className="text-h3 font-black">84</p>
              </div>
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <Button 
              variant="outline"
              className="h-16 rounded-3xl"
              onClick={() => navigate(`/ticket/1/pdf`)}
            >
              <Save className="h-5 w-5 mr-2 text-primary" strokeWidth={1.5} />
              Save PDF
            </Button>
            <Button 
              variant="outline"
              className="h-16 rounded-3xl"
              onClick={() => navigate(`/event/1`)}
            >
              <Detail className="h-5 w-5 mr-2 text-primary" strokeWidth={1.5} />
              Event Info
            </Button>
          </div>
        </div>

        <BottomNav />
      </div>
    </PageTransition>
  );
}
