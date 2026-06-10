import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { AppHeader, Button, Input } from "../../components/ui";
import { Sparkles, MessageSquare, SendHorizontal, Star } from "lucide-react";
import { motion } from "motion/react";
import { MOCK_EVENTS } from "../../data";

export default function Reviews() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background pb-10">
      <AppHeader title="Reviews & Ratings" />
      
      <div className="p-6">
        {!submitted ? (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-h2 font-black tracking-tighter uppercase italic">How was the vibe?</h2>
              <p className="text-body-lg text-text-secondary font-medium">Rate your experience at {event.title}</p>
            </div>

            <div className="flex justify-center space-x-2 py-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <motion.button
                  key={s}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setRating(s)}
                  className={`p-2 transition-colors ${rating >= s ? "text-amber-400" : "text-border"}`}
                >
                  <Star className={`h-12 w-12 ${rating >= s ? "fill-current" : ""}`} strokeWidth={1.5} />
                </motion.button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-label-lg font-bold uppercase tracking-widest opacity-60">Write a review</label>
                <textarea
                  className="w-full h-40 p-5 rounded-[32px] bg-elevated border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all resize-none text-body-lg font-medium"
                  placeholder="What did you love? Any tips for others?"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full h-16 rounded-3xl" disabled={rating === 0} rightIcon={<SendHorizontal className="h-5 w-5" />}>
                Submit Review
              </Button>
            </form>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 space-y-6"
          >
            <div className="h-24 w-24 rounded-[32px] bg-success/10 flex items-center justify-center mx-auto border border-success/20">
              <Sparkles className="h-12 w-12 text-success" strokeWidth={1.5} />
            </div>
            <h2 className="text-h2 font-black tracking-tighter uppercase italic">Thanks for sharing!</h2>
            <p className="text-body-lg text-text-secondary font-medium">Your review helps the community find the best vibes in the city.</p>
            <Button variant="outline" onClick={() => navigate("/home")} className="w-full h-16 rounded-3xl mt-8">
              Back to Discover
            </Button>
          </motion.div>
        )}

        <section className="mt-12 space-y-6 border-t border-border pt-8">
          <div className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5 text-primary" strokeWidth={1.5} />
            <h3 className="text-h3 font-bold">Other Reviews</h3>
          </div>
          <div className="space-y-6">
            {[1, 2].map((r) => (
              <div key={r} className="space-y-4 p-5 rounded-3xl bg-elevated border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white font-black text-xs">JD</div>
                    <div>
                      <p className="text-label-md font-bold">Alex Johnson</p>
                      <p className="text-[10px] text-text-secondary font-black uppercase opacity-60">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex text-amber-400 space-x-0.5">
                    {[1, 2, 3, 4].map(i => <Star key={i} className="h-3 w-3 fill-current" strokeWidth={1.5} />)}
                    <Star className="h-3 w-3" strokeWidth={1.5} />
                  </div>
                </div>
                <p className="text-body-md text-text-secondary leading-relaxed font-medium">
                  The sound quality was absolutely incredible. {event.artist} never misses! The venue was a bit crowded but the entry process was super smooth with the app.
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
