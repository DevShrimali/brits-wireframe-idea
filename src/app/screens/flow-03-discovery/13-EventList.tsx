import React from "react";
import { useNavigate } from "react-router";
import { AppHeader, BottomNav, PageTransition, Card, SectionHeader, cn } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { CalendarDays, Locate, Compass, SlidersHorizontal, ArrowRight, Sparkles } from "lucide-react";

export default function EventList() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[120px]">
        <AppHeader title="Explore Vibes" />
        
        <div className="px-6 mt-6 mb-8">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Compass className="h-5 w-5 text-text-secondary group-focus-within:text-primary transition-colors" strokeWidth={1.5} />
            </div>
            <input 
              type="text"
              placeholder="Search by artist, venue, or vibe..."
              className="w-full h-14 pl-12 pr-4 rounded-2xl bg-elevated border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-body-lg font-medium outline-none text-foreground placeholder:text-text-disabled"
            />
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex space-x-3 overflow-x-auto px-6 no-scrollbar mb-8">
          {["All", "Today", "This Weekend", "Music", "Comedy"].map((chip) => (
            <button
              key={chip}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all",
                chip === "All" ? "bg-primary text-white" : "bg-elevated text-text-secondary border border-border"
              )}
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="px-6 space-y-6">
          <SectionHeader title="Discovery Results" className="mb-2" />
          {MOCK_EVENTS.map((event) => (
            <Card 
              key={event.id}
              onClick={() => navigate(`/event/${event.id}`)}
              className="group bg-elevated border-border overflow-hidden"
            >
              <div className="flex p-3 space-x-4">
                <div className="h-32 w-32 relative rounded-2xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-2 left-2">
                    <div className="bg-black/40 backdrop-blur-md border border-border px-2 py-1 rounded-lg text-white">
                      <span className="text-[10px] font-black uppercase">{event.date.split(" ")[0]}</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center py-1">
                  <div className="flex items-center space-x-1 mb-1 opacity-60">
                    <Sparkles className="h-3 w-3 text-yellow-400" strokeWidth={1.5} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">{event.category}</span>
                  </div>
                  <h3 className="text-h3 font-black tracking-tight truncate mb-1">{event.title}</h3>
                  <p className="text-body-sm text-text-secondary font-medium truncate mb-3">{event.artist}</p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center text-[11px] font-black text-primary uppercase">
                      <Locate className="h-3 w-3 mr-1" strokeWidth={2} />
                      <span className="truncate max-w-[80px]">{event.venue}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-label-lg font-black text-foreground">${event.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav />
    </PageTransition>
  );
}
