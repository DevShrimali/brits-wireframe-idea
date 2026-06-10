import React from "react";
import { useNavigate } from "react-router";
import { AppHeader, Button, Card } from "../../components/ui";
import { Ticket, Info, Tag, ChevronRight } from "lucide-react";

export default function OrderSummary() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-[100px]">
      <AppHeader title="Review Order" />
      
      <div className="p-6 space-y-6">
        <Card className="p-5 border-2 border-primary/20 bg-primary/5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-h3 font-black">After Hours: Midnight</h3>
              <p className="text-body-md text-text-secondary">Madison Square Garden</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white">
              <Ticket className="h-6 w-6" />
            </div>
          </div>
          <div className="flex space-x-6 py-4 border-t border-primary/10">
            <div>
              <p className="text-[10px] font-bold uppercase text-text-secondary">Date</p>
              <p className="text-label-md font-bold">Jun 15, 2026</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-text-secondary">Seats</p>
              <p className="text-label-md font-bold">Row C: 5, 6</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-text-secondary">Time</p>
              <p className="text-label-md font-bold">9:00 PM</p>
            </div>
          </div>
        </Card>

        <section className="space-y-4">
          <h3 className="text-label-sm font-bold uppercase text-text-secondary">Payment Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-body-lg">
              <span className="text-text-secondary">Regular Seating (x2)</span>
              <span className="font-bold">$130.00</span>
            </div>
            <div className="flex justify-between items-center text-body-lg">
              <span className="text-text-secondary">Platform Fee</span>
              <span className="font-bold">$4.50</span>
            </div>
            <div className="flex justify-between items-center text-body-lg">
              <span className="text-text-secondary">Sales Tax (8.875%)</span>
              <span className="font-bold">$11.54</span>
            </div>
            <div className="pt-3 border-t border-border flex justify-between items-center">
              <span className="text-h3 font-bold">Total Amount</span>
              <span className="text-h2 font-black text-primary">$146.04</span>
            </div>
          </div>
        </section>

        <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-elevated border border-border">
          <div className="flex items-center space-x-3">
            <Tag className="h-5 w-5 text-primary" />
            <span className="text-label-lg font-bold">Apply Coupon Code</span>
          </div>
          <ChevronRight className="h-5 w-5 text-text-disabled" />
        </button>

        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-start space-x-3 text-blue-500">
          <Info className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <p className="text-body-sm font-medium">Tickets will be sent to your email and stored in the app wallet instantly after purchase.</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-lg border-t border-border z-50 pb-safe">
        <Button 
          size="lg" 
          className="w-full"
          onClick={() => navigate("/booking/checkout")}
        >
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
}
