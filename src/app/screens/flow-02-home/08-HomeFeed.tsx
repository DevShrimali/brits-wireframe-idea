import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { BottomNav, Card, SectionHeader, PageTransition, Button, cn } from "../../components/ui";
import { Locate, BellDot, Compass, SlidersHorizontal, ArrowRight, Sparkles, Search, X, ChevronRight, Heart } from "lucide-react";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { toast } from "sonner";

// Subcategory definitions for all 11 main categories
const SUBCATEGORIES: Record<string, string[]> = {
  music: ["All", "Pop", "Rock & Indie", "Jazz & Blues", "Electronic"],
  cinema: ["All", "IMAX & 3D", "Comedy & Romance"],
  sports: ["All", "Football", "Basketball", "Tennis"],
  comedy: ["All", "Stand-up", "Improv & Theatre"],
  clubbing: ["All", "Techno & House", "Rooftop Party"],
  theatre: ["All", "Musicals", "Plays & Drama"],
  student: ["All", "Freshers Party"],
  festivals: ["All", "Music Festivals"],
  workshops: ["All", "Art & Painting"],
  jazz: ["All", "Live Jazz"],
  rock: ["All", "Classic Rock"]
};

// 7 main categories displayed by default
const MAIN_CATEGORIES = [
  { id: "music", name: "Music", icon: "🎸" },
  { id: "cinema", name: "Cinema", icon: "🍿" },
  { id: "sports", name: "Sports", icon: "⚽" },
  { id: "comedy", name: "Comedy", icon: "😂" },
  { id: "clubbing", name: "Clubbing", icon: "💃" },
  { id: "theatre", name: "Theatre", icon: "🎭" },
  { id: "student", name: "Student", icon: "🎓" },
];

// All 11 categories displayed in "See All"
const ALL_CATEGORIES = [
  { id: "music", name: "Music", icon: "🎸" },
  { id: "cinema", name: "Cinema", icon: "🍿" },
  { id: "sports", name: "Sports", icon: "⚽" },
  { id: "comedy", name: "Comedy", icon: "😂" },
  { id: "clubbing", name: "Clubbing", icon: "💃" },
  { id: "theatre", name: "Theatre", icon: "🎭" },
  { id: "student", name: "Student", icon: "🎓" },
  { id: "festivals", name: "Festivals", icon: "🎡" },
  { id: "workshops", name: "Workshops", icon: "🎨" },
  { id: "jazz", name: "Jazz", icon: "🎷" },
  { id: "rock", name: "Rock", icon: "🤘" },
];

export default function HomeFeed() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("music");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("All");
  const [isSeeAllOpen, setIsSeeAllOpen] = useState<boolean>(false);

  // Saved events local state synced with localStorage
  const [savedEvents, setSavedEvents] = useState<string[]>(() => {
    const stored = localStorage.getItem("saved_vibes");
    return stored ? JSON.parse(stored) : [];
  });

  const toggleSaveEvent = (eventId: string, eventTitle: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering navigation to event details
    setSavedEvents((prev) => {
      const next = prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId];
      localStorage.setItem("saved_vibes", JSON.stringify(next));
      
      if (prev.includes(eventId)) {
        toast.success(`Removed "${eventTitle}" from saved list`);
      } else {
        toast.success(`Saved "${eventTitle}" for later! 💖`);
      }
      return next;
    });
  };

  // Filter local events based on active category and subcategory
  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter((e) => {
      const matchCat = e.category.toLowerCase() === selectedCategory.toLowerCase();
      if (!matchCat) return false;
      if (selectedSubCategory === "All") return true;
      return e.subCategory?.toLowerCase() === selectedSubCategory.toLowerCase();
    });
  }, [selectedCategory, selectedSubCategory]);

  const featured = useMemo(() => {
    const list = filteredEvents.filter(e => e.isFeatured);
    return list.length > 0 ? list : filteredEvents.slice(0, 2);
  }, [filteredEvents]);

  const trending = useMemo(() => {
    const list = filteredEvents.filter(e => e.isTrending);
    return list.length > 0 ? list : filteredEvents.slice(0, 3);
  }, [filteredEvents]);

  const upcoming = useMemo(() => {
    return filteredEvents;
  }, [filteredEvents]);

  const handleCategorySelect = (id: string) => {
    setSelectedCategory(id);
    setSelectedSubCategory("All"); // Reset subcategory filter
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[120px]">
        
        {/* Logo and Search/Notification Top Bar */}
        <div className="px-6 pt-6 pb-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-black tracking-tighter uppercase italic text-foreground">Brit Vibe</span>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => navigate("/category/all")} 
              className="h-10 w-10 rounded-xl bg-elevated border border-border flex items-center justify-center text-foreground active:scale-95 transition-transform cursor-pointer"
            >
              <Search className="h-5 w-5" strokeWidth={2} />
            </button>
            <button className="h-10 w-10 rounded-xl bg-elevated border border-border flex items-center justify-center text-foreground relative active:scale-95 transition-transform cursor-pointer">
              <BellDot className="h-5 w-5" strokeWidth={2} />
              <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-primary border border-background" />
            </button>
          </div>
        </div>

        {/* Profile / Location Sub-header */}
        <div className="px-6 py-2 mb-4 flex items-center justify-between">
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-primary">Fun begins</span>
            <span className="text-h3 font-black tracking-tight text-foreground">Alex Sterling - @alexsterling</span>
          </div>
          <button 
            onClick={() => navigate("/location")}
            className="flex items-center space-x-1 py-1.5 px-3 rounded-full bg-elevated border border-border text-[11px] font-bold text-text-secondary active:scale-95 transition-transform"
          >
            <Locate className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
            <span>Manchester, UK</span>
          </button>
        </div>

        {/* Grid of Main Categories (4 in Row 1, 3 + See All in Row 2) */}
        <section className="px-6 mb-4">
          <div className="grid grid-cols-4 gap-y-5 gap-x-3">
            {MAIN_CATEGORIES.map((cat) => {
              const isActive = selectedCategory.toLowerCase() === cat.id.toLowerCase();
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className="flex flex-col items-center justify-center group cursor-pointer"
                >
                  <div className={cn(
                    "h-14 w-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 group-active:scale-90 border",
                    isActive 
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/25" 
                      : "bg-elevated border-border text-foreground hover:bg-muted"
                  )}>
                    {cat.icon}
                  </div>
                  <span className={cn(
                    "text-[11px] font-bold text-center mt-1.5 transition-colors leading-tight",
                    isActive ? "text-primary font-black" : "text-text-secondary opacity-80"
                  )}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
            
            {/* 8th Slot: See All Category trigger */}
            <button
              onClick={() => setIsSeeAllOpen(true)}
              className="flex flex-col items-center justify-center group cursor-pointer"
            >
              <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 group-active:scale-90 border bg-black text-white font-black hover:bg-black/95">
                ➕
              </div>
              <span className="text-[11px] font-bold text-center mt-1.5 text-text-secondary opacity-80 leading-tight">
                See All
              </span>
            </button>
          </div>
        </section>

        {/* Dynamic Subcategories Carousel when Category is selected */}
        {SUBCATEGORIES[selectedCategory] && (
          <div className="px-6 mb-6">
            <div className="flex space-x-2 overflow-x-auto no-scrollbar py-1">
              {SUBCATEGORIES[selectedCategory].map((sub) => {
                const isActive = selectedSubCategory === sub;
                return (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubCategory(sub)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold transition-all border whitespace-nowrap active:scale-95 cursor-pointer",
                      isActive
                        ? "bg-primary border-primary text-white"
                        : "bg-elevated border-border text-text-secondary hover:bg-muted"
                    )}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Events display section based on selected category & subcategory */}
        <div className="space-y-10">
          
          {/* Featured Events Banner Slider */}
          {featured.length > 0 && (
            <section className="mt-2">
              <SectionHeader 
                title="Featured Vibes" 
                action={
                  <Button 
                    onClick={() => navigate("/featured")}
                    className="h-8 px-4 text-[12px] bg-black hover:bg-black/90 text-white rounded-full border-0 font-bold"
                  >
                    See All
                  </Button>
                }
                className="px-6 mb-4"
              />
              <div className="relative h-[240px] px-6 overflow-hidden">
                <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory pr-20">
                  {featured.map((event, idx) => {
                    const isSaved = savedEvents.includes(event.id);
                    return (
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
                        
                        {/* Live Vibe Badge */}
                        <div className="absolute top-4 left-4 z-10">
                          <div className="bg-primary/20 backdrop-blur-xl border border-primary/30 px-2.5 py-1 rounded-full flex items-center space-x-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            <span className="text-[9px] font-black text-primary uppercase tracking-[0.15em]">Live Vibe</span>
                          </div>
                        </div>

                        {/* SAVE BUTTON overlay */}
                        <button
                          type="button"
                          onClick={(e) => toggleSaveEvent(event.id, event.title, e)}
                          className="absolute top-4 right-4 h-8 w-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-red-500 transition-colors z-10 cursor-pointer"
                        >
                          <Heart 
                            className={cn(
                              "h-4 w-4 transition-transform active:scale-125", 
                              isSaved ? "fill-red-500 text-red-500" : "text-white"
                            )} 
                          />
                        </button>
  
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
                    );
                  })}
                </div>
                
                {/* Fade indicator gradient on right */}
                <div className="absolute top-0 right-0 bottom-8 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
              </div>
            </section>
          )}

          {/* Trending cover deck */}
          {trending.length > 0 && (
            <section className="mb-8">
              <SectionHeader 
                title="Trending Now" 
                action={
                  <Button 
                    onClick={() => navigate("/trending")}
                    className="h-8 px-4 text-[12px] bg-black hover:bg-black/90 text-white rounded-full border-0 font-bold"
                  >
                    See All
                  </Button>
                }
                className="px-6"
              />
              
              <div className="flex space-x-4 overflow-x-auto px-6 no-scrollbar pb-6 snap-x snap-mandatory scroll-smooth">
                {trending.map((event, index) => {
                  const isSaved = savedEvents.includes(event.id);
                  return (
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

                      {/* SAVE BUTTON overlay */}
                      <button
                        type="button"
                        onClick={(e) => toggleSaveEvent(event.id, event.title, e)}
                        className="absolute top-4 right-4 h-8 w-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:text-red-500 transition-colors z-10 cursor-pointer"
                      >
                        <Heart 
                          className={cn(
                            "h-4 w-4 transition-transform active:scale-125", 
                            isSaved ? "fill-red-500 text-red-500" : "text-white"
                          )} 
                        />
                      </button>
  
                      {/* Bottom Panel */}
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
                  );
                })}
              </div>
            </section>
          )}

          {/* Just for You (Upcoming List) */}
          {upcoming.length > 0 && (
            <section className="px-6">
              <SectionHeader title="Just for You" />
              <div className="space-y-3">
                {upcoming.map((event) => {
                  const isSaved = savedEvents.includes(event.id);
                  return (
                    <Card 
                      key={event.id}
                      onClick={() => navigate(`/event/${event.id}`)}
                      className="p-2.5 flex items-center space-x-3 bg-elevated border border-border cursor-pointer relative"
                    >
                      <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 pr-8">
                        <h4 className="text-body-sm font-bold truncate text-foreground">{event.title}</h4>
                        <p className="text-[10px] text-text-secondary truncate">{event.venue} • {event.date}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <p className="text-[10px] font-black text-primary">${event.price}</p>
                        </div>
                        
                        {/* SAVE BUTTON overlay */}
                        <button
                          type="button"
                          onClick={(e) => toggleSaveEvent(event.id, event.title, e)}
                          className="h-8 w-8 rounded-full bg-border/40 hover:bg-border/85 flex items-center justify-center text-foreground hover:text-red-500 transition-colors cursor-pointer"
                        >
                          <Heart 
                            className={cn(
                              "h-3.5 w-3.5 transition-transform active:scale-125", 
                              isSaved ? "fill-red-500 text-red-500" : "text-text-secondary"
                            )} 
                          />
                        </button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          )}

          {/* Category Empty State */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-20 px-6">
              <div className="text-5xl mb-4">✨</div>
              <p className="text-h3 font-black mb-1 text-foreground">No events found</p>
              <p className="text-body-md text-text-secondary font-medium">Be the first to create the vibe for {selectedCategory}!</p>
            </div>
          )}
        </div>

      </div>

      {/* Categories drawer bottom sheet */}
      <AnimatePresence>
        {isSeeAllOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSeeAllOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            
            {/* Bottom Sheet Panel */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-card border-t border-border rounded-t-[32px] p-6 pb-12 z-50 focus:outline-none"
            >
              {/* Drag Handle Indicator */}
              <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-muted-foreground/30" />
              
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-h2 font-black tracking-tight text-foreground">All Categories</h3>
                <button 
                  onClick={() => setIsSeeAllOpen(false)}
                  className="h-8 w-8 rounded-full bg-elevated border border-border flex items-center justify-center text-text-secondary active:scale-90 transition-transform cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 11 Categories list layout */}
              <div className="grid grid-cols-4 gap-4 max-h-[60vh] overflow-y-auto no-scrollbar">
                {ALL_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory.toLowerCase() === cat.id.toLowerCase();
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        handleCategorySelect(cat.id);
                        setIsSeeAllOpen(false);
                      }}
                      className="flex flex-col items-center justify-center group cursor-pointer"
                    >
                      <div className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 group-active:scale-90 border",
                        isActive 
                          ? "bg-primary border-primary text-white shadow-lg shadow-primary/25" 
                          : "bg-elevated border-border text-foreground hover:bg-muted"
                      )}>
                        {cat.icon}
                      </div>
                      <span className={cn(
                        "text-[11px] font-bold text-center mt-1.5 transition-colors leading-tight",
                        isActive ? "text-primary font-black" : "text-text-secondary opacity-80"
                      )}>
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <BottomNav />
    </PageTransition>
  );
}
