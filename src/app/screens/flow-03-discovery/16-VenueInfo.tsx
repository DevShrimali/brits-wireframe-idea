import React from "react";
import { useParams } from "react-router";
import { AppHeader, Button } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Locate, Phone, Globe, Info, Timer, Navigation } from "lucide-react";

export default function VenueInfo() {
  const { id } = useParams();
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];

  return (
    <div className="min-h-screen bg-background pb-10">
      <AppHeader title="Venue Details" />
      
      <div className="h-64 relative">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwdmVudWV8ZW58MXx8fHwxNzgwOTEwMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080" 
          alt={event.venue} 
          className="h-full w-full object-cover" 
        />
        <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="p-6 -mt-12 relative z-10 space-y-8">
        <div className="p-6 rounded-3xl bg-card border border-border">
          <h1 className="text-h1 font-black mb-2">{event.venue}</h1>
          <div className="flex items-center text-text-secondary mb-6">
            <Locate className="h-4 w-4 mr-2 text-primary" strokeWidth={2} />
            <span className="text-body-md font-medium">4 Penn Plaza, New York, NY 10001</span>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <button className="flex flex-col items-center p-3 rounded-2xl bg-elevated transition-all active:scale-95 active:bg-primary/10">
              <Navigation className="h-6 w-6 text-primary mb-1" strokeWidth={1.5} />
              <span className="text-[10px] font-bold uppercase">Navigate</span>
            </button>
            <button className="flex flex-col items-center p-3 rounded-2xl bg-elevated transition-all active:scale-95 active:bg-primary/10">
              <Phone className="h-6 w-6 text-primary mb-1" strokeWidth={1.5} />
              <span className="text-[10px] font-bold uppercase">Call</span>
            </button>
            <button className="flex flex-col items-center p-3 rounded-2xl bg-elevated transition-all active:scale-95 active:bg-primary/10">
              <Globe className="h-6 w-6 text-primary mb-1" strokeWidth={1.5} />
              <span className="text-[10px] font-bold uppercase">Website</span>
            </button>
          </div>
        </div>

        <section>
          <h3 className="text-h3 font-bold mb-4">About the Venue</h3>
          <p className="text-body-lg text-text-secondary leading-relaxed font-medium opacity-80">
            Madison Square Garden, colloquially known as The Garden, is a multi-purpose indoor arena in New York City. 
            It is used for professional ice hockey and basketball, as well as boxing, concerts, ice shows, circuses, and other forms of sports and entertainment.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-elevated border border-border">
            <Timer className="h-6 w-6 text-primary" strokeWidth={1.5} />
            <div>
              <p className="text-label-lg font-bold">Opening Hours</p>
              <p className="text-body-sm text-text-secondary font-medium">Mon - Sun: 10:00 AM - 11:00 PM</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-elevated border border-border">
            <Info className="h-6 w-6 text-primary" strokeWidth={1.5} />
            <div>
              <p className="text-label-lg font-bold">General Policy</p>
              <p className="text-body-sm text-text-secondary font-medium">Bag checks required. No flash photography.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
