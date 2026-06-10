import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { AppHeader, BottomNav, Button, cn } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Filter, Search, SlidersHorizontal, X, MapPin, DollarSign, RotateCcw } from "lucide-react";

const CATEGORIES = ["All", "Concerts", "Cinema", "Clubbing", "Student"];
const CITIES = ["All", "New York", "Los Angeles", "Chicago", "Miami", "Austin"];

export default function CategoryBrowse() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const openFilterParam = searchParams.get("openFilter");

  const [activeTab, setActiveTab] = useState(id ? id.charAt(0).toUpperCase() + id.slice(1) : "All");
  const [search, setSearch] = useState("");

  // Filters State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(150);

  // Automatically open the filter drawer if requested from home screen
  useEffect(() => {
    if (openFilterParam === "true") {
      setIsFilterOpen(true);
    }
  }, [openFilterParam]);

  const handleResetFilters = () => {
    setSelectedCity("All");
    setMaxPrice(150);
    toast.success("Filters reset to default");
  };

  const handleApplyFilters = () => {
    setIsFilterOpen(false);
    // Clear search param so it doesn't reopen
    setSearchParams({});
    toast.success(`Filters applied! Showing events under $${maxPrice}`);
  };

  const filtered = MOCK_EVENTS.filter(e => {
    const matchesTab = activeTab === "All" || e.category === activeTab;
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) || 
                          e.artist.toLowerCase().includes(search.toLowerCase()) ||
                          e.venue.toLowerCase().includes(search.toLowerCase());
    const matchesCity = selectedCity === "All" || e.city.toLowerCase() === selectedCity.toLowerCase();
    const matchesPrice = e.price <= maxPrice;
    
    return matchesTab && matchesSearch && matchesCity && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background pb-[100px]">
      <AppHeader title="Explore Vibes" />
      
      <div className="sticky top-[56px] z-30 bg-background/80 backdrop-blur-lg pt-2 pb-4">
        {/* Search Bar - Identical to HomeFeed */}
        <div className="px-6 mb-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-text-secondary group-focus-within:text-primary transition-colors" strokeWidth={1.5} />
            </div>
            <input
              type="text"
              className="w-full h-14 pl-12 pr-12 rounded-2xl bg-elevated border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-body-lg font-medium outline-none text-foreground placeholder:text-text-disabled"
              placeholder="Search concerts, clubs, artists..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button 
              onClick={() => setIsFilterOpen(true)}
              className={cn(
                "absolute inset-y-0 right-3 flex items-center px-3 transition-colors cursor-pointer",
                selectedCity !== "All" || maxPrice < 150 ? "text-primary" : "text-text-secondary hover:text-primary"
              )}
            >
              <SlidersHorizontal className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Category horizontal scrolling bar */}
        <div className="flex space-x-2 overflow-x-auto px-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`
                px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all cursor-pointer
                ${activeTab === cat ? "bg-primary text-white" : "bg-elevated text-text-secondary border border-border"}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Results */}
      <div className="p-6 grid grid-cols-2 gap-4">
        {filtered.map((event) => (
          <div 
            key={event.id}
            onClick={() => navigate(`/event/${event.id}`)}
            className="flex flex-col active:scale-95 transition-transform cursor-pointer group"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-3 border border-border bg-card relative">
              <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg text-[9px] font-black text-white uppercase">
                {event.city}
              </div>
            </div>
            <h4 className="text-label-lg font-black truncate leading-tight text-foreground group-hover:text-primary transition-colors">{event.title}</h4>
            <p className="text-body-sm text-text-secondary truncate font-medium">{event.venue}</p>
            <p className="text-label-md font-black text-primary mt-1">${event.price}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-2 text-center py-20 px-4">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-h3 font-black mb-1 text-foreground">No vibes found</p>
            <p className="text-body-md text-text-secondary font-medium">Try adjusting your filter settings or search query.</p>
            {(selectedCity !== "All" || maxPrice < 150) && (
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

      {/* Filter Bottom Drawer Sheet */}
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
              {/* Handle */}
              <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-muted-foreground/30" />
              
              {/* Header */}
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

              {/* Filter Content */}
              <div className="space-y-6 text-foreground">
                {/* City Selection */}
                <div>
                  <div className="flex items-center space-x-1 mb-3">
                    <MapPin className="h-4 w-4 text-text-secondary" />
                    <span className="text-[10px] font-black uppercase text-text-secondary tracking-widest">Select Location</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedCity(city)}
                        className={cn(
                          "h-11 rounded-xl text-[11px] font-black uppercase tracking-wider border transition-colors cursor-pointer",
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
                      max="150" 
                      step="5"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] font-black text-text-secondary uppercase tracking-widest mt-2">
                      <span>$15</span>
                      <span>$80</span>
                      <span>$150+</span>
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
