import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { AppHeader, Button } from "../../components/ui";
import { User, Info } from "lucide-react";

const ROWS = ["A", "B", "C", "D", "E", "F", "G"];
const SEATS_PER_ROW = 8;

export default function SeatAssignment() {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const toggleSeat = (row: string, col: number) => {
    const id = `${row}${col}`;
    setSelectedSeats(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : (prev.length < 2 ? [...prev, id] : prev)
    );
  };

  return (
    <div className="min-h-screen bg-background pb-[100px]">
      <AppHeader title="Pick Your Seats" />
      
      <div className="p-6">
        <div className="w-full h-8 bg-elevated rounded-t-full mb-12 flex items-center justify-center border-t-4 border-primary/40">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-disabled">Stage</span>
        </div>

        <div className="flex flex-col items-center space-y-4">
          {ROWS.map((row) => (
            <div key={row} className="flex items-center space-x-2">
              <span className="w-4 text-[10px] font-bold text-text-disabled">{row}</span>
              <div className="flex space-x-2">
                {Array.from({ length: SEATS_PER_ROW }).map((_, i) => {
                  const id = `${row}${i + 1}`;
                  const isSelected = selectedSeats.includes(id);
                  const isReserved = (row === "D" && i < 3) || (row === "A" && i > 5);
                  
                  return (
                    <motion.button
                      key={id}
                      whileTap={!isReserved ? { scale: 0.8 } : {}}
                      onClick={() => !isReserved && toggleSeat(row, i + 1)}
                      className={`
                        h-8 w-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all
                        ${isReserved ? "bg-muted text-text-disabled cursor-not-allowed" : 
                          isSelected ? "bg-primary text-white scale-110" : "bg-elevated border border-border text-foreground hover:border-primary/50"}
                      `}
                    >
                      {i + 1}
                    </motion.button>
                  );
                })}
              </div>
              <span className="w-4 text-[10px] font-bold text-text-disabled">{row}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="h-4 w-4 rounded bg-elevated border border-border" />
            <span className="text-body-sm font-medium">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-4 w-4 rounded bg-primary" />
            <span className="text-body-sm font-medium">Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-4 w-4 rounded bg-muted" />
            <span className="text-body-sm font-medium">Reserved</span>
          </div>
        </div>

        <div className="mt-8 p-4 rounded-2xl bg-elevated border border-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="text-label-sm font-bold uppercase text-text-secondary">Selected Seats</p>
              <p className="text-label-lg font-black">
                {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-label-sm font-bold uppercase text-text-secondary">Subtotal</p>
            <p className="text-label-lg font-black text-primary">${selectedSeats.length * 65}</p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-lg border-t border-border z-50 pb-safe">
        <Button 
          size="lg" 
          className="w-full"
          disabled={selectedSeats.length === 0}
          onClick={() => navigate("/booking/summary")}
        >
          Confirm Seats
        </Button>
      </div>
    </div>
  );
}
