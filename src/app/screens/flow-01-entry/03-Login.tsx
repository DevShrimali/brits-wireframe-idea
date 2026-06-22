import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { Button, Input } from "../../components/ui";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";
import { Apple, Chrome as Google } from "lucide-react";

export default function Login() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 1500);
  };

  const handleOtpComplete = (value: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/profile-setup");
    }, 1500);
  };

  return (
    <div className="flex h-screen flex-col bg-background p-6">
      <div className="flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-display-sm font-bold mb-2">
            {step === "phone" ? "Enter your phone" : "Verify your number"}
          </h1>
          <p className="text-body-lg text-text-secondary">
            {step === "phone" 
              ? "We'll send you a 6-digit verification code." 
              : `We sent a code to ${phone || "+1 (555) 000-0000"}`}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === "phone" ? (
            <motion.form
              key="phone-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handlePhoneSubmit}
              className="space-y-6"
            >
              <Input
                label="Mobile Number"
                placeholder="+1 (555) 000-0000"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Button type="submit" className="w-full" isLoading={loading}>
                Send Code
              </Button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-label-sm uppercase">
                  <span className="bg-background px-2 text-text-disabled">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-14">
                  <Apple className="h-5 w-5 mr-2" />
                  Apple
                </Button>
                <Button variant="outline" className="h-14">
                  <Google className="h-5 w-5 mr-2" />
                  Google
                </Button>
              </div>
              
              <div className="pt-2">
                <Button 
                  onClick={() => navigate("/home")}
                  className="w-full bg-black hover:bg-black/90 text-white rounded-full h-[52px]"
                >
                  Continue as Guest
                </Button>
              </div>
              
              <p className="text-center text-body-sm text-text-disabled mt-4">
                By continuing, you agree to our Terms and Privacy Policy.
              </p>
            </motion.form>
          ) : (
            <motion.div
              key="otp-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-center">
                <OTPInput
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  onComplete={handleOtpComplete}
                  containerClassName="flex gap-2"
                  render={({ slots }) => (
                    <div className="flex gap-2">
                      {slots.map((slot, idx) => (
                        <div
                          key={idx}
                          className={`
                            relative flex h-14 w-12 items-center justify-center rounded-lg border-2 bg-elevated text-h2 font-bold transition-all
                            ${slot.isActive ? "border-primary ring-2 ring-primary/20" : "border-transparent"}
                          `}
                        >
                          {slot.char}
                          {slot.hasFakeCaret && (
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                              <div className="h-6 w-px animate-caret-blink bg-primary" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                />
              </div>

              <div className="text-center">
                <p className="text-body-md text-text-secondary mb-2">Didn't receive code?</p>
                <button 
                  onClick={() => setStep("phone")}
                  className="text-label-lg font-bold text-primary hover:underline"
                >
                  Resend Code
                </button>
              </div>

              <Button 
                onClick={() => handleOtpComplete(otp)} 
                className="w-full" 
                isLoading={loading}
                disabled={otp.length < 6}
              >
                Verify & Continue
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
