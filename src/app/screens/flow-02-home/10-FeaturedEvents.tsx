import React from "react";
import { useNavigate } from "react-router";
import { AppHeader, BottomNav } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export default function FeaturedEvents() {
  const navigate = useNavigate();
  const featured = MOCK_EVENTS.filter(e => e.isFeatured);

  return (
    <div className="min-h-screen bg-background pb-[80px]">
      <AppHeader title="Featured Events" />
      <div className="p-6 grid grid-cols-1 gap-6">
        {featured.map((event) => (
          <div 
            key={event.id} 
            onClick={() => navigate(`/event/${event.id}`)}
            className="group relative h-[400px] rounded-3xl overflow-hidden border border-border active:scale-[0.98] transition-transform"
          >
            <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
               <div className="mb-2 inline-block rounded-full bg-primary px-3 py-1 text-label-sm font-bold uppercase tracking-wider">
                {event.category}
              </div>
              <h3 className="text-display-sm font-black mb-2 leading-tight">{event.title}</h3>
              <p className="text-body-lg opacity-90">{event.venue} • {event.date}</p>
            </div>
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
