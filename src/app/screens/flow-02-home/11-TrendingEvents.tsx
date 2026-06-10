import React from "react";
import { useNavigate } from "react-router";
import { AppHeader, BottomNav } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { TrendingUp, Clock } from "lucide-react";

export default function TrendingEvents() {
  const navigate = useNavigate();
  const trending = MOCK_EVENTS.filter(e => e.isTrending);

  return (
    <div className="min-h-screen bg-background pb-[80px]">
      <AppHeader title="Trending Events" />
      <div className="p-6 space-y-4">
        <div className="flex items-center space-x-2 text-primary mb-6">
          <TrendingUp className="h-5 w-5" />
          <span className="text-label-lg font-bold">Rising Popularity</span>
        </div>
        
        {trending.map((event) => (
          <div 
            key={event.id} 
            onClick={() => navigate(`/event/${event.id}`)}
            className="flex space-x-4 p-3 rounded-2xl bg-card border border-border active:bg-elevated transition-colors"
          >
            <div className="h-24 w-24 rounded-xl overflow-hidden flex-shrink-0">
              <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <h4 className="text-h4 font-bold truncate">{event.title}</h4>
              <p className="text-body-sm text-text-secondary truncate mb-2">{event.artist}</p>
              <div className="flex items-center text-label-sm font-bold text-primary">
                <Clock className="h-3 w-3 mr-1" />
                <span>{event.date} • {event.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
