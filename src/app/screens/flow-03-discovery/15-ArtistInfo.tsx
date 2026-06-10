import React from "react";
import { useParams } from "react-router";
import { AppHeader } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Music2, Globe, Instagram, Twitter, Music } from "lucide-react";

export default function ArtistInfo() {
  const { id } = useParams();
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Artist Profile" />
      <div className="p-6 space-y-8">
        <div className="flex flex-col items-center">
          <div className="h-40 w-40 rounded-full overflow-hidden border-4 border-primary/20 mb-4">
            <ImageWithFallback src={event.image} alt={event.artist} className="h-full w-full object-cover" />
          </div>
          <h1 className="text-display-sm font-black">{event.artist}</h1>
          <p className="text-body-lg text-text-secondary">Global Pop Sensation</p>
        </div>

        <div className="flex justify-center space-x-6">
          <button className="h-12 w-12 rounded-full bg-elevated flex items-center justify-center text-primary"><Music2 className="h-6 w-6" strokeWidth={1.5} /></button>
          <button className="h-12 w-12 rounded-full bg-elevated flex items-center justify-center text-primary"><Instagram className="h-6 w-6" strokeWidth={1.5} /></button>
          <button className="h-12 w-12 rounded-full bg-elevated flex items-center justify-center text-primary"><Twitter className="h-6 w-6" strokeWidth={1.5} /></button>
          <button className="h-12 w-12 rounded-full bg-elevated flex items-center justify-center text-primary"><Globe className="h-6 w-6" strokeWidth={1.5} /></button>
        </div>

        <section>
          <h3 className="text-h3 font-bold mb-4">Biography</h3>
          <p className="text-body-lg text-text-secondary leading-relaxed font-medium opacity-80">
            {event.artist} is a multi-platinum award-winning artist known for blending pop, R&B, and electronic influences. 
            With over 10 billion streams worldwide, they continue to push the boundaries of modern music.
          </p>
        </section>

        <section>
          <h3 className="text-h3 font-bold mb-4">Upcoming Tours</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 rounded-2xl bg-card border border-border flex justify-between items-center">
                <div>
                  <p className="text-label-lg font-bold">Live in London</p>
                  <p className="text-body-sm text-text-secondary font-medium">O2 Arena • Jul {10 + i}</p>
                </div>
                <button className="text-primary font-bold active:scale-95 transition-transform">Tickets</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
