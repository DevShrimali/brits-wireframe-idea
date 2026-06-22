import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { AppHeader, BottomNav, Button, cn } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Filter, Search, SlidersHorizontal, X, MapPin, DollarSign, RotateCcw, Heart } from "lucide-react";

// List of all 11 main categories
const CATEGORIES = [
  { id: "all", name: "All", icon: "🌐" },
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

const CITIES = ["All", "Manchester", "London", "New York", "Los Angeles", "Chicago", "Miami", "Austin"];

// Subcategory definitions for the 11 main categories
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

export default function CategoryBrowse() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const openFilterParam = searchParams.get("openFilter");

  // State Management
  const [selectedCategory, setSelectedCategory] = useState<string>(
    id ? id.toLowerCase() : "all"
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("All");
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(300);

  // Saved events local state
  const [savedEvents, setSavedEvents] = useState<string[]>(() => {
    const stored = localStorage.getItem("saved_vibes");
    return stored ? JSON.parse(stored) : [];
  });

  // Automatically open the filter drawer if requested from home screen
  useEffect(() => {
    if (openFilterParam === "true") {
      setIsFilterOpen(true);
    }
  }, [openFilterParam]);

  // Sync category selected from route parameter changes
  useEffect(() => {
    if (id) {
      setSelectedCategory(id.toLowerCase());
      setSelectedSubCategory("All");
    }
  }, [id]);

  const handleResetFilters = () => {
    setSelectedCity("All");
    setMaxPrice(300);
    toast.success("Filters reset to default");
  };

  const handleApplyFilters = () => {
    setIsFilterOpen(false);
    setSearchParams({});
    toast.success(`Filters applied! Showing events under $${maxPrice}`);
  };

  const toggleSaveEvent = (eventId: string, eventTitle: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering route navigation to event details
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

  // Filter events based on all criteria
  const filtered = useMemo(() => {
    return MOCK_EVENTS.filter((e) => {
      // Category Match
      const matchesCategory =
        selectedCategory === "all" || e.category.toLowerCase() === selectedCategory.toLowerCase();
      
      // Subcategory Match
      const matchesSubcategory =
        selectedSubCategory === "All" ||
        (e.subCategory && e.subCategory.toLowerCase() === selectedSubCategory.toLowerCase());
      
      // City/Location Match
      const matchesCity =
        selectedCity === "All" || e.city.toLowerCase() === selectedCity.toLowerCase();
      
      // Price Match
      const matchesPrice = e.price <= maxPrice;

      // Search term Match
      const matchesSearch =
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.artist.toLowerCase().includes(search.toLowerCase()) ||
        e.venue.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSubcategory && matchesCity && matchesPrice && matchesSearch;
    });
  }, [selectedCategory, selectedSubCategory, selectedCity, maxPrice, search]);

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    setSelectedSubCategory("All");
  };

  return (
    <div className="min-h-screen bg-background pb-[120px]">
      <AppHeader title="Explore Vibes" />
      
      {/* Premium Sticky Control Panel */}
      <div className="sticky top-[88px] z-30 bg-background/90 backdrop-blur-xl mt-5 pt-3 pb-3 border-b border-border/40 shadow-sm space-y-3">
        
        {/* Search Input */}
        <div className="px-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-text-secondary group-focus-within:text-primary transition-colors" strokeWidth={2} />
            </div>
            <input
              type="text"
              className="w-full h-12 pl-12 pr-12 rounded-2xl bg-elevated border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-body-lg font-medium outline-none text-foreground placeholder:text-text-disabled"
              placeholder="Search concerts, clubs, artists..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button 
              onClick={() => setIsFilterOpen(true)}
              className={cn(
                "absolute inset-y-0 right-3 flex items-center px-3 transition-colors cursor-pointer",
                selectedCity !== "All" || maxPrice < 300 ? "text-primary" : "text-text-secondary hover:text-primary"
              )}
            >
              <SlidersHorizontal className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* CITY SELECTOR - Sleek & Spaced */}
        <div className="flex items-center space-x-2 px-6 overflow-x-auto no-scrollbar py-1">
          <div className="flex-shrink-0 flex items-center space-x-1 pr-2.5 border-r border-border text-primary font-bold">
            <MapPin className="h-3.5 w-3.5" />
            <span className="text-[10px] font-black uppercase tracking-wider">City:</span>
          </div>
          <div className="flex space-x-1.5 overflow-x-auto no-scrollbar pl-1">
            {CITIES.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={cn(
                  "px-3 py-1 rounded-full text-[11px] font-bold border transition-all whitespace-nowrap cursor-pointer",
                  selectedCity === city
                    ? "bg-primary border-primary text-white shadow-sm shadow-primary/15"
                    : "bg-elevated border-border text-text-secondary hover:text-foreground"
                )}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Categories scroll strip (All 11 categories) */}
        <div className="flex space-x-2 overflow-x-auto px-6 no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all cursor-pointer border flex items-center space-x-1.5 whitespace-nowrap",
                  isActive 
                    ? "bg-primary border-primary text-white shadow-md shadow-primary/20" 
                    : "bg-elevated border-border text-text-secondary hover:text-foreground"
                )}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Subcategories Selector for active category */}
        {SUBCATEGORIES[selectedCategory] && (
          <div className="px-6 pt-2 border-t border-border/30 flex space-x-2 overflow-x-auto no-scrollbar">
            {SUBCATEGORIES[selectedCategory].map((sub) => {
              const isActive = selectedSubCategory === sub;
              return (
                <button
                  key={sub}
                  onClick={() => setSelectedSubCategory(sub)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border whitespace-nowrap cursor-pointer",
                    isActive
                      ? "bg-secondary border-secondary text-white shadow-sm"
                      : "bg-elevated/60 border-border text-text-secondary hover:text-foreground"
                  )}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Grid of Event Cards - Optimized Spacing */}
      <div className="px-6 py-5 grid grid-cols-2 gap-x-4 gap-y-6">
        {filtered.map((event) => {
          const isSaved = savedEvents.includes(event.id);
          return (
            <div 
              key={event.id}
              onClick={() => navigate(`/event/${event.id}`)}
              className="flex flex-col active:scale-[0.98] transition-all cursor-pointer group"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-2.5 border border-border bg-card relative shadow-sm">
                <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                
                {/* Visual Top Gradient Vignette */}
                <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                {/* City badge - Glassmorphism */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-lg text-[9px] font-black text-white uppercase tracking-wider">
                  {event.city}
                </div>

                {/* SAVE BUTTON - Bookmark / Heart overlay */}
                <button
                  type="button"
                  onClick={(e) => toggleSaveEvent(event.id, event.title, e)}
                  className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-red-500 transition-all cursor-pointer active:scale-110 shadow-sm"
                >
                  <Heart 
                    className={cn(
                      "h-3.5 w-3.5 transition-transform active:scale-125", 
                      isSaved ? "fill-red-500 text-red-500" : "text-white"
                    )} 
                  />
                </button>
              </div>
              <h4 className="text-[12px] font-black truncate leading-snug text-foreground group-hover:text-primary transition-colors pr-1">{event.title}</h4>
              <p className="text-[10px] text-text-secondary truncate font-semibold mt-0.5">{event.venue}</p>
              <p className="text-[11px] font-black text-primary mt-1">${event.price}</p>
            </div>
          );
        })}
        
        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="col-span-2 text-center py-20 px-4">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-h3 font-black mb-1 text-foreground">No vibes found</p>
            <p className="text-body-md text-text-secondary font-medium">Try adjusting your filter settings or search query.</p>
            {(selectedCity !== "All" || maxPrice < 300 || selectedCategory !== "all") && (
              <button 
                onClick={handleResetFilters}
                className="mt-4 inline-flex items-center space-x-2 text-primary font-bold text-body-sm uppercase tracking-wider cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filter Drawer Sheet */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-card border-t border-border rounded-t-[32px] p-6 pb-12 z-[100] focus:outline-none"
            >
              <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-muted-foreground/30" />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <SlidersHorizontal className="h-5 w-5 text-primary" />
                  <h2 className="text-h2 font-black tracking-tight text-foreground">Filter Events</h2>
                </div>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="h-8 w-8 rounded-full bg-elevated border border-border flex items-center justify-center text-text-secondary active:scale-90 transition-transform cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-6 text-foreground">
                {/* City Selection */}
                <div>
                  <div className="flex items-center space-x-1 mb-3">
                    <MapPin className="h-4 w-4 text-text-secondary" />
                    <span className="text-[10px] font-black uppercase text-text-secondary tracking-widest">Select Location</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedCity(city)}
                        className={cn(
                          "h-10 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-colors cursor-pointer",
                          selectedCity === city
                            ? "bg-primary/10 border-primary text-primary" 
                            : "bg-elevated border-border text-text-secondary hover:text-foreground"
                        )}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Limit Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-text-secondary" />
                      <span className="text-[10px] font-black uppercase text-text-secondary tracking-widest">Max Price</span>
                    </div>
                    <span className="text-body-md font-bold text-primary">${maxPrice}</span>
                  </div>
                  <div className="px-1 pt-2">
                    <input 
                      type="range" 
                      min="15" 
                      max="300" 
                      step="5"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] font-black text-text-secondary uppercase tracking-widest mt-2">
                      <span>$15</span>
                      <span>$150</span>
                      <span>$300+</span>
                    </div>
                  </div>
                </div>

                {/* Buttons Action Group */}
                <div className="pt-6 flex space-x-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleResetFilters} 
                    className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
                    leftIcon={<RotateCcw className="h-4 w-4" />}
                  >
                    Reset
                  </Button>
                  <Button 
                    type="button" 
                    onClick={handleApplyFilters}
                    className="flex-1 rounded-2xl h-12 font-bold cursor-pointer"
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
