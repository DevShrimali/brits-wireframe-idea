import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Button, Input, AppHeader } from "../../components/ui";
import { Camera, User } from "lucide-react";

export default function ProfileSetup() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/interests");
    }, 1000);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader title="Profile Setup" />
      
      <form onSubmit={handleSave} className="flex-1 flex flex-col p-6 overflow-y-auto">
        <div className="flex flex-col items-center mb-10">
          <div className="relative">
            <div className="h-28 w-28 rounded-full bg-elevated flex items-center justify-center overflow-hidden border-2 border-border">
              <User className="h-12 w-12 text-text-disabled" />
            </div>
            <button className="absolute bottom-0 right-0 h-9 w-9 rounded-full bg-primary flex items-center justify-center text-white border-4 border-background">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-4 text-label-lg font-bold text-primary">Upload Photo</p>
        </div>

        <div className="space-y-6 flex-1">
          <Input label="Full Name" placeholder="e.g. John Doe" required />
          <Input label="Email Address" placeholder="name@example.com" type="email" required />
          <Input label="City" placeholder="e.g. New York" />
          
          <div className="space-y-2">
            <label className="text-label-lg font-medium block">Date of Birth</label>
            <div className="grid grid-cols-3 gap-3">
              <Input placeholder="DD" maxLength={2} />
              <Input placeholder="MM" maxLength={2} />
              <Input placeholder="YYYY" maxLength={4} />
            </div>
          </div>
        </div>

        <div className="pt-8 pb-4">
          <Button type="submit" className="w-full" isLoading={loading}>
            Save & Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
