import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { AppHeader, Button } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { Check, Info } from "lucide-react";

const TICKET_TYPES = [
  { id: "vip", label: "VIP Experience", price: 120, description: "Front row seating, lounge access, free drinks.", color: "blue" },
  { id: "regular", label: "Regular Seating", price: 65, description: "Great view of the stage, mid-arena.", color: "purple" },
  { id: "mid", label: "Value Mid", price: 45, description: "Standard entry, upper-level seating.", color: "pink" },
  { id: "ga", label: "General Admission", price: 28, description: "Standing area only, arrive early.", color: "green" },
];

export default function TicketTypeSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];

  const selectedTicket = TICKET_TYPES.find(t => t.id === selected);

  return (
    <div className="min-h-screen bg-background pb-[120px]">
      <AppHeader title="Select Tickets" />
      
      <div className="p-6 space-y-6">
        <div className="mb-8">
          <h2 className="text-h2 font-bold mb-2">Choose your experience</h2>
          <p className="text-body-lg text-text-secondary">How many tickets would you like?</p>
          
          <div className="flex items-center space-x-6 mt-4 p-4 rounded-2xl bg-elevated w-fit">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="h-10 w-10 rounded-xl bg-background flex items-center justify-center text-h3 font-bold"
            >-</button>
            <span className="text-h3 font-black w-8 text-center">{quantity}</span>
            <button 
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="h-10 w-10 rounded-xl bg-background flex items-center justify-center text-h3 font-bold"
            >+</button>
          </div>
        </div>

        <div className="space-y-4">
          {TICKET_TYPES.map((ticket) => (
            <motion.button
              key={ticket.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(ticket.id)}
              className={`
                relative w-full p-5 rounded-3xl border-2 text-left transition-all
                ${selected === ticket.id ? "border-primary bg-primary/5" : "border-border bg-card"}
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-h4 font-bold">{ticket.label}</h4>
                <p className="text-h3 font-black text-primary">${ticket.price}</p>
              </div>
              <p className="text-body-sm text-text-secondary pr-8">{ticket.description}</p>
              
              {selected === ticket.id && (
                <div className="absolute top-1/2 -translate-y-1/2 right-5 h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
            </motion.button>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start space-x-3 text-amber-500">
          <Info className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <p className="text-body-sm font-medium">Tickets are limited to 10 per person for this event.</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-lg border-t border-border z-50 pb-safe">
        <div className="flex items-center justify-between mb-2">
          <div className="flex flex-col">
            <span className="text-label-sm uppercase text-text-secondary">Total Price</span>
            <span className="text-h2 font-black">${selectedTicket ? selectedTicket.price * quantity : 0}</span>
          </div>
          <Button 
            size="lg" 
            className="flex-1 ml-6"
            disabled={!selected}
            onClick={() => navigate("/booking/seats")}
          >
            Choose Seats
          </Button>
        </div>
      </div>
    </div>
  );
}
