import React from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { AppHeader, Button, PageTransition, SectionHeader } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { CalendarDays, Timer, Locate, Share, Heart, Info, Users, Map as MapIcon, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[120px]">
        {/* Hero Section */}
        <div className="relative h-[440px]">
          <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 pt-safe">
            <button onClick={() => navigate(-1)} className="h-12 w-12 rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
              <ArrowLeft className="h-6 w-6" strokeWidth={2.5} />
            </button>
            <div className="flex space-x-3">
              <button className="h-12 w-12 rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                <Share className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button className="h-12 w-12 rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                <Heart className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="mb-4 inline-block rounded-full bg-primary px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white">
              {event.category}
            </div>
            <h1 className="text-display-sm font-black text-white leading-tight mb-2 tracking-tighter drop-shadow-2xl">{event.title}</h1>
            <div className="flex items-center space-x-2 text-white/90">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <p className="text-body-lg font-bold drop-shadow-sm">{event.artist}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-10 space-y-10">
          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-4 p-5 rounded-3xl bg-elevated border border-border">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <CalendarDays className="h-5 w-5 text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-label-sm font-black uppercase tracking-widest text-text-secondary opacity-60">Date</p>
                <p className="text-body-md font-bold">{event.date}</p>
              </div>
            </div>
            <button 
              onClick={() => navigate(`/venue/${event.id}`)}
              className="flex items-center space-x-4 p-5 rounded-3xl bg-elevated border border-border text-left active:scale-95 transition-transform"
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Locate className="h-5 w-5 text-primary" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-label-sm font-black uppercase tracking-widest text-text-secondary opacity-60">Venue</p>
                <p className="text-body-md font-bold truncate">{event.venue}</p>
              </div>
            </button>
          </div>

          {/* Description */}
          <section>
            <SectionHeader title="The Experience" />
            <p className="text-body-lg text-text-secondary leading-relaxed font-medium">
              Get ready for an unforgettable night with <span className="text-foreground font-bold">{event.artist}</span> at the legendary {event.venue}. 
              Experience the hits that defined a generation in an intimate setting. 
              Doors open at 7:00 PM. No outside food or drinks allowed.
            </p>
          </section>

          {/* Artist Preview */}
          <section>
            <SectionHeader title="The Headliner" />
            <button 
              onClick={() => navigate(`/artist/${event.id}`)}
              className="flex items-center justify-between w-full p-5 rounded-3xl bg-elevated border border-border active:scale-[0.98] transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className="h-14 w-14 rounded-2xl bg-primary p-0.5">
                  <div className="h-full w-full rounded-2xl bg-background flex items-center justify-center text-2xl">👤</div>
                </div>
                <div className="text-left">
                  <p className="text-h3 font-black tracking-tight">{event.artist}</p>
                  <p className="text-body-sm text-text-secondary font-medium">1.2M Monthly Listeners</p>
                </div>
              </div>
              <ArrowRight className="h-6 w-6 text-text-secondary" strokeWidth={1.5} />
            </button>
          </section>

          {/* Venue Preview */}
          <section>
            <SectionHeader 
              title="Location" 
              action={<Button variant="line" size="sm" onClick={() => navigate(`/venue/${event.id}`)}>Get Directions</Button>}
            />
            <div className="h-48 rounded-[32px] bg-elevated overflow-hidden relative border border-border">
               <ImageWithFallback 
                src="https://images.unsplash.com/photo-1524230659192-35f3458f4f40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXAlMjBjaXR5fGVufDF8fHx8MTc4MDkxMDM1MHww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Map Preview"
                className="h-full w-full object-cover opacity-40 grayscale"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary p-4 rounded-3xl">
                  <MapIcon className="h-7 w-7 text-white" strokeWidth={2} />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Floating CTA Pill */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
          <div className="flex h-[88px] items-center justify-between px-6 bg-background/60 backdrop-blur-2xl border border-border rounded-[40px]">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-60">Price from</span>
              <span className="text-h2 font-black tracking-tighter text-primary">${event.price}</span>
            </div>
            <Button 
              size="lg" 
              className="h-[56px] px-8 rounded-[28px]"
              onClick={() => navigate(`/booking/tickets/${event.id}`)}
            >
              Secure Spot
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
