import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { BottomNav, Card, SectionHeader, PageTransition, Button, cn } from "../../components/ui";
import { Locate, BellDot, Compass, SlidersHorizontal, ArrowRight, Music2, Clapperboard, Mic, Sparkles, Search } from "lucide-react";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export default function HomeFeed() {
  const navigate = useNavigate();
  const featured = MOCK_EVENTS.filter(e => e.isFeatured);
  const trending = MOCK_EVENTS.filter(e => e.isTrending);
  const upcoming = MOCK_EVENTS.slice(0, 4);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[120px]">
        {/* Modern Header */}
        <div className="px-6 pt-8 pb-4 flex items-center justify-between">
          <button 
            onClick={() => navigate("/location")}
            className="flex flex-col text-left group cursor-pointer"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-text-secondary opacity-60">Current Location</span>
            <div className="flex items-center space-x-1">
              <Locate className="h-4 w-4 text-primary" strokeWidth={2.5} />
              <span className="text-h3 font-black tracking-tight text-foreground group-active:text-primary transition-colors">Manchester, UK</span>
            </div>
          </button>
          <button className="h-12 w-12 rounded-2xl bg-elevated border border-border flex items-center justify-center text-foreground relative active:scale-90 transition-transform cursor-pointer">
            <BellDot className="h-6 w-6 text-foreground" strokeWidth={1.5} />
            <span className="absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-primary border-2 border-background" />
          </button>
        </div>

        {/* Unified Search - Floating Style */}
        <div className="px-6 mb-8">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-text-secondary group-focus-within:text-primary transition-colors" strokeWidth={1.5} />
            </div>
            <input 
              type="text"
              placeholder="Search concerts, clubs, artists..."
              className="w-full h-14 pl-12 pr-12 rounded-2xl bg-elevated border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-body-lg font-medium outline-none text-foreground placeholder:text-text-disabled cursor-pointer"
              onClick={() => navigate("/category/all")}
              readOnly
            />
            <button 
              onClick={() => navigate("/category/all?openFilter=true")}
              className="absolute inset-y-0 right-3 flex items-center px-3 text-text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="space-y-10">
          {/* Featured Vibes Slider */}
          <section className="mt-2">
            <SectionHeader 
              title="Featured Vibes" 
              action={<Button variant="line" size="sm" className="h-auto" onClick={() => navigate("/featured")}>See All</Button>}
              className="px-6 mb-4"
            />
            <div className="relative h-[240px] px-6 overflow-hidden">
              <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory pr-20">
                {featured.map((event, idx) => (
                  <motion.div
                    key={event.id}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => navigate(`/event/${event.id}`)}
                    className="relative min-w-[240px] h-[200px] rounded-[24px] overflow-hidden flex-shrink-0 snap-center border border-border group cursor-pointer"
                  >
                    <ImageWithFallback
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    
                    <div className="absolute top-4 left-4">
                      <div className="bg-primary/20 backdrop-blur-xl border border-primary/30 px-2.5 py-1 rounded-full flex items-center space-x-1.5">
                        <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                        <span className="text-[9px] font-black text-primary uppercase tracking-[0.15em]">Live Vibe</span>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex justify-between items-end">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-body-lg font-black leading-tight text-white mb-1 truncate">{event.title}</h4>
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-bold text-white/50 uppercase tracking-wider">{event.venue}</span>
                            <span className="w-1 h-1 rounded-full bg-white/20" />
                            <span className="text-[10px] font-black text-primary uppercase">{event.date}</span>
                          </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
                          <ArrowRight className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Perspective Indicator Gradient */}
              <div className="absolute top-0 right-0 bottom-8 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
            </div>
          </section>

          {/* Categories Grid */}
          <section className="px-6 mb-8">
            <div className="grid grid-cols-4 gap-3">
              {[
                { name: "Music", icon: Music2 },
                { name: "Cinema", icon: Clapperboard },
                { name: "Comedy", icon: Mic },
                { name: "More", icon: SlidersHorizontal }
              ].map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => navigate(`/category/${cat.name.toLowerCase()}`)}
                  className="flex flex-col items-center space-y-2 group cursor-pointer"
                >
                  <div className="h-14 w-14 rounded-[20px] flex items-center justify-center transition-all duration-300 group-active:scale-90 border border-primary/20 bg-primary text-white">
                    <cat.icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.1em] text-text-secondary opacity-60 group-hover:opacity-100 transition-opacity">{cat.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Trending - 3D Coverflow Perspective Deck */}
          <section className="mb-8">
            <SectionHeader 
              title="Trending Now" 
              action={
                <button 
                  onClick={() => navigate("/trending")} 
                  className="flex items-center space-x-1 text-body-sm font-black uppercase text-primary tracking-widest active:scale-95 transition-transform cursor-pointer"
                >
                  <span>See All</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              }
              className="px-6"
            />
            
            <div className="flex space-x-4 overflow-x-auto px-6 no-scrollbar pb-6 snap-x snap-mandatory scroll-smooth">
              {trending.map((event, index) => (
                <motion.div
                  key={event.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate(`/event/${event.id}`)}
                  className="w-[72vw] max-w-[280px] h-[220px] rounded-[28px] overflow-hidden relative border border-border flex-shrink-0 snap-start group bg-card cursor-pointer"
                >
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                  
                  {/* Glowing Top Badge */}
                  <div className="absolute top-4 left-4 z-10 flex space-x-2">
                    <div className="bg-primary/80 backdrop-blur-md border border-primary/30 px-3 py-1 rounded-full flex items-center space-x-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      <span className="text-[9px] font-black text-white uppercase tracking-[0.15em]">Trending #{index + 1}</span>
                    </div>
                  </div>

                  {/* Glass Card Bottom Panel */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 pt-10 bg-gradient-to-t from-black via-black/80 to-transparent">
                    <div className="flex justify-between items-end">
                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className="text-body-md font-black text-white leading-tight mb-1 truncate group-hover:text-primary transition-colors">{event.title}</h4>
                        <div className="flex items-center space-x-2 text-white/50 text-[10px] font-semibold">
                          <span className="truncate">{event.artist}</span>
                          <span className="w-1 h-1 rounded-full bg-white/20 flex-shrink-0" />
                          <span className="text-primary font-bold uppercase">{event.date.split(",").pop()?.trim() || event.date}</span>
                        </div>
                      </div>
                      <div className="bg-primary text-white text-[10px] font-black uppercase px-2.5 py-1.5 rounded-xl flex-shrink-0">
                        ${event.price}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Upcoming for You - List Style */}
          <section className="px-6">
            <SectionHeader title="Just for You" />
            <div className="space-y-3">
              {upcoming.map((event) => (
                <Card 
                  key={event.id}
                  onClick={() => navigate(`/event/${event.id}`)}
                  className="p-2.5 flex items-center space-x-3 bg-elevated border border-border cursor-pointer"
                >
                  <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-body-sm font-bold truncate text-foreground">{event.title}</h4>
                    <p className="text-[10px] text-text-secondary truncate">{event.venue} • {event.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-primary">${event.price}</p>
                    <div className="text-text-secondary">
                      <ArrowRight className="h-3 w-3 inline" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Brand Footer */}
          <div className="py-12 px-6 flex flex-col items-center justify-center space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div className="text-center">
              <h3 className="text-h2 font-black tracking-tighter uppercase italic text-foreground">Brit Vibe</h3>
              <p className="text-body-sm text-text-secondary font-medium tracking-wide">Your City, Your Pulse.</p>
            </div>
            <div className="flex space-x-2 pt-4">
              <div className="h-1 w-8 rounded-full bg-primary/20" />
              <div className="h-1 w-1 rounded-full bg-primary/40" />
              <div className="h-1 w-1 rounded-full bg-primary/60" />
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    </PageTransition>
  );
}
