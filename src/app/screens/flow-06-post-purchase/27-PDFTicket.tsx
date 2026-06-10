import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { AppHeader } from "../../components/ui";
import { FileText, Download, Share2, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function PDFTicket() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="PDF Ticket" />
      
      <div className="p-6 flex flex-col items-center justify-center min-h-[70vh] text-center">
        {loading ? (
          <div className="space-y-6">
            <div className="relative">
              <div className="h-24 w-24 rounded-2xl bg-elevated animate-pulse border-2 border-primary/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="h-10 w-10 text-primary animate-bounce" />
              </div>
            </div>
            <h2 className="text-h2 font-black">Generating PDF...</h2>
            <p className="text-body-lg text-text-secondary">We're preparing your high-resolution ticket for offline use.</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8 w-full max-w-sm"
          >
            <div className="p-8 rounded-[2.5rem] bg-card border border-border relative">
              <div className="absolute -top-4 -right-4 h-12 w-12 rounded-full bg-success flex items-center justify-center text-white">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              
              <div className="aspect-[1/1.4] w-full bg-elevated rounded-2xl flex flex-col items-center justify-center p-6 border-2 border-dashed border-border mb-6">
                <FileText className="h-16 w-16 text-primary mb-4" />
                <p className="text-label-lg font-bold">BV-2026-TICKET.pdf</p>
                <p className="text-body-sm text-text-secondary">2.4 MB</p>
              </div>

              <div className="space-y-4">
                <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-primary text-white font-bold">
                  <div className="flex items-center space-x-3">
                    <Download className="h-5 w-5" />
                    <span>Download Ticket</span>
                  </div>
                </button>
                <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-elevated text-foreground font-bold border border-border">
                  <div className="flex items-center space-x-3">
                    <Share2 className="h-5 w-5" />
                    <span>Share with Friends</span>
                  </div>
                </button>
              </div>
            </div>
            
            <p className="text-body-sm text-text-secondary">
              Pro tip: You can also add this ticket to your Apple Wallet or Google Wallet for easier access.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
