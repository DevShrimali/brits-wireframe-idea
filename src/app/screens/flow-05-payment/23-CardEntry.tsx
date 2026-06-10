import React, { useState } from "react";
import { useNavigate } from "react-router";
import { AppHeader, Button, Input } from "../../components/ui";
import { CreditCard, Lock } from "lucide-react";

export default function CardEntry() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/payment/result");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Card Details" />
      
      <form onSubmit={handlePay} className="p-6 space-y-8">
        <div className="relative h-52 w-full rounded-3xl bg-linear-to-br from-[#6C63FF] to-[#3B82F6] p-8 text-white overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <div className="flex justify-between items-start mb-10">
            <CreditCard className="h-10 w-10 opacity-80" />
            <div className="h-10 w-16 bg-white/20 rounded-lg flex items-center justify-center font-black tracking-widest text-[10px]">VISA</div>
          </div>
          <div className="text-xl font-bold tracking-widest mb-4">**** **** **** 4242</div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-bold uppercase opacity-60">Card Holder</p>
              <p className="text-label-md font-bold">JOHN DOE</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase opacity-60">Expires</p>
              <p className="text-label-md font-bold">12 / 28</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Input label="Cardholder Name" placeholder="e.g. John Doe" required />
          <Input label="Card Number" placeholder="0000 0000 0000 0000" required maxLength={19} />
          
          <div className="grid grid-cols-2 gap-4">
            <Input label="Expiry Date" placeholder="MM/YY" required maxLength={5} />
            <Input label="CVV" placeholder="***" type="password" required maxLength={3} />
          </div>
          
          <label className="flex items-center space-x-3 p-1">
            <input type="checkbox" className="h-5 w-5 rounded border-border text-primary focus:ring-primary" />
            <span className="text-body-md font-medium">Save card for future purchases</span>
          </label>
        </div>

        <div className="pt-8 space-y-4">
          <Button type="submit" className="w-full" isLoading={loading}>
            Pay $146.04
          </Button>
          <div className="flex items-center justify-center space-x-2 text-text-disabled">
            <Lock className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encrypted</span>
          </div>
        </div>
      </form>
    </div>
  );
}
