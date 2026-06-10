import React, { useState } from "react";
import { useNavigate } from "react-router";
import { AppHeader, BottomNav, PageTransition, Card, SectionHeader, cn } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { CalendarDays, Ticket, ArrowRight, Timer, Sparkles, History } from "lucide-react";

export default function BookingHistory() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");

  const upcoming = [MOCK_EVENTS[0]];
  const past = [MOCK_EVENTS[1], MOCK_EVENTS[2]];

  const items = activeTab === "upcoming" ? upcoming : past;

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[140px]">
        <AppHeader title="My Bookings" showBack={false} />
        
        <div className="p-8">
          <div className="flex space-x-2 bg-elevated p-1.5 rounded-[24px] mb-10 border border-border">
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`
                flex-1 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all
                ${activeTab === "upcoming" ? "bg-primary text-white" : "text-text-secondary opacity-60"}
              `}
            >
              Upcoming
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`
                flex-1 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all
                ${activeTab === "past" ? "bg-primary text-white" : "text-text-secondary opacity-60"}
              `}
            >
              Past Vibes
            </button>
          </div>

          <div className="space-y-6">
            <SectionHeader title={activeTab === "upcoming" ? "Ready for Entry" : "Your Journey"} />
            
            {items.map((event) => (
              <Card 
                key={event.id}
                onClick={() => navigate(activeTab === "upcoming" ? `/ticket/${event.id}` : `/reviews/${event.id}`)}
                className="group bg-elevated border-border overflow-hidden"
              >
                <div className="flex p-3 space-x-4">
                  <div className="h-24 w-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                    <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    {activeTab === "past" && <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />}
                  </div>
                  <div className="flex-1 flex flex-col justify-center min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-h3 font-black tracking-tight truncate">{event.title}</h4>
                    </div>
                    <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-60 mb-3">
                      <CalendarDays className="h-3 w-3 mr-1" strokeWidth={1.5} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                        <Ticket className="h-3 w-3 text-primary" strokeWidth={1.5} />
                        <span className="text-[9px] font-black uppercase text-primary">2 Stubs</span>
                      </div>
                      {activeTab === "past" && (
                        <div className="flex items-center space-x-1">
                          <Sparkles className="h-3 w-3 text-yellow-400" />
                          <span className="text-[10px] font-black uppercase text-foreground">Rate</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {items.length === 0 && (
              <div className="text-center py-20 flex flex-col items-center">
                <div className="h-24 w-24 rounded-[32px] bg-elevated border border-border flex items-center justify-center mb-6">
                  <History className="h-10 w-10 text-text-secondary opacity-20" strokeWidth={1} />
                </div>
                <h3 className="text-h2 font-black tracking-tighter uppercase italic mb-2">Silent Night</h3>
                <p className="text-body-md text-text-secondary font-medium max-w-[200px] mx-auto">No vibes recorded yet. Let's find your first event!</p>
                <Button 
                  variant="line"
                  className="mt-8"
                  onClick={() => navigate("/home")}
                >
                  Explore Events
                </Button>
              </div>
            )}
          </div>
        </div>

        <BottomNav />
      </div>
    </PageTransition>
  );
}
