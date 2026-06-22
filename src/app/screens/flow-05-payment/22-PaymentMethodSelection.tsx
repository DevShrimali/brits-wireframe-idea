import React, { useState } from "react";
import { useNavigate } from "react-router";
import { AppHeader, Button } from "../../components/ui";
import { CreditCard, Apple, Smartphone, Wallet, Landmark } from "lucide-react";

export default function PaymentMethodSelection() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string>("apple");

  const methods = [
    { id: "apple", label: "Apple Pay", icon: <Apple className="h-6 w-6" />, color: "bg-black text-white" },
    { id: "google", label: "Google Pay", icon: <Smartphone className="h-6 w-6" />, color: "bg-white text-gray-800 border" },
    { id: "card", label: "Credit or Debit Card", icon: <CreditCard className="h-6 w-6" />, color: "bg-primary/10 text-primary" },
    { id: "wallet", label: "Brit Vibe Wallet", icon: <Wallet className="h-6 w-6" />, color: "bg-pink-500/10 text-pink-500" },
    { id: "bank", label: "Pay by Bank", icon: <Landmark className="h-6 w-6" />, color: "bg-emerald-500/10 text-emerald-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Payment Method" />
      
      <div className="p-6 space-y-6">
        <h2 className="text-h2 font-bold mb-2">How would you like to pay?</h2>
        
        <div className="space-y-4">
          {methods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelected(method.id)}
              className={`
                flex items-center justify-between w-full p-5 rounded-2xl border-2 transition-all
                ${selected === method.id ? "border-primary bg-primary/5" : "border-border bg-card"}
              `}
            >
              <div className="flex items-center space-x-4">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${method.color}`}>
                  {method.icon}
                </div>
                <span className="text-label-lg font-bold">{method.label}</span>
              </div>
              <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center ${selected === method.id ? "border-primary" : "border-border"}`}>
                {selected === method.id && <div className="h-3 w-3 rounded-full bg-primary" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 pb-safe">
        <Button 
          size="lg" 
          className="w-full"
          onClick={() => {
            if (selected === "card") navigate("/payment/card");
            else navigate("/payment/apple-pay");
          }}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
