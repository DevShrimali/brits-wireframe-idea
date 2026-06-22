import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { AppHeader, Button, PageTransition, SectionHeader, cn } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { 
  CalendarDays, 
  Locate, 
  Share, 
  Heart, 
  Map as MapIcon, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Film, 
  Star, 
  Clock, 
  Users, 
  Trophy, 
  UserCheck 
} from "lucide-react";
import { toast } from "sonner";

// Artist profile database for Music & other categories
interface ArtistProfile {
  name: string;
  avatar: string;
  listeners: string;
  bio: string;
  genre: string;
  socials: string;
}

const ARTIST_DATA: Record<string, ArtistProfile> = {
  "The Weeknd": {
    name: "The Weeknd",
    avatar: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    listeners: "114.5M Monthly Listeners",
    bio: "Abel Makkonen Tesfaye, known professionally as The Weeknd, is a Canadian singer-songwriter and record producer. Famous for his dark lyricism, cinematic production style, and soaring falsetto.",
    genre: "R&B / Synthpop",
    socials: "@theweeknd"
  },
  "Arctic Monkeys": {
    name: "Arctic Monkeys",
    avatar: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    listeners: "48.2M Monthly Listeners",
    bio: "English indie rock band formed in Sheffield in 2002. Led by Alex Turner's sharp observations and distinctive guitar work, they are pioneering figures of the post-punk revival.",
    genre: "Indie Rock / Post-Punk",
    socials: "@arcticmonkeys"
  },
  "Charlotte de Witte": {
    name: "Charlotte de Witte",
    avatar: "https://images.unsplash.com/photo-1571266028243-e4733b0f0bb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    listeners: "3.1M Monthly Listeners",
    bio: "Belgian DJ and producer known for her dark, hypnotic brand of minimal techno and acid techno. She is one of the most prominent electronic music artists globally.",
    genre: "Techno / Acid House",
    socials: "@charlottedewittemusic"
  },
  "Jimmy Carr & Friends": {
    name: "Jimmy Carr",
    avatar: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    listeners: "Stand-up Comedian & Presenter",
    bio: "British-Irish comedian famous for his deadpan delivery, dark satire, and incredible crowd work. Host of major comedy panels and creator of multiple worldwide stand-up specials.",
    genre: "Satire / Deadpan Comedy",
    socials: "@jimmycarr"
  },
  "Diana Krall": {
    name: "Diana Krall",
    avatar: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    listeners: "2.8M Monthly Listeners",
    bio: "Canadian jazz pianist and contralto vocalist. Over her illustrious career, she has won multiple Grammy awards and sold over 15 million records worldwide.",
    genre: "Vocal Jazz / Standard Jazz",
    socials: "@dianakrall"
  },
  "Kavinsky": {
    name: "Kavinsky",
    avatar: "https://images.unsplash.com/photo-1514525253344-f81bcd000126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    listeners: "1.9M Monthly Listeners",
    bio: "French electronic musician and producer whose style is deeply inspired by 1980s cinema soundtracks, retro synthesizers, and science fiction thrillers.",
    genre: "Synthwave / Outrun",
    socials: "@kavinsky"
  }
};

// Cinema metadata definitions
interface MovieDetailInfo {
  director: string;
  rating: string;
  runtime: string;
  ageRating: string;
  format: string;
  synopsis: string;
  cast: { name: string; role: string; avatar: string }[];
  showtimes: string[];
}

const MOVIE_DATA: Record<string, MovieDetailInfo> = {
  "c1": {
    director: "Christopher Nolan",
    rating: "9.0 IMDb",
    runtime: "169 mins",
    ageRating: "PG-12",
    format: "IMAX 70MM",
    synopsis: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. When Earth faces a global crop blight and second dust bowl, a group of scientists and pilots embark on an interstellar voyage to seek a new home planet.",
    cast: [
      { name: "M. McConaughey", role: "Cooper", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" },
      { name: "Anne Hathaway", role: "Brand", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" },
      { name: "Jessica Chastain", role: "Murph", avatar: "https://images.unsplash.com/photo-1506919258185-6078bba55d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" }
    ],
    showtimes: ["2:00 PM", "5:30 PM", "9:00 PM"]
  },
  "c2": {
    director: "Denis Villeneuve",
    rating: "8.8 IMDb",
    runtime: "166 mins",
    ageRating: "12A",
    format: "IMAX 3D / Atmos",
    synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.",
    cast: [
      { name: "Timothée Chalamet", role: "Paul Atreides", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" },
      { name: "Zendaya", role: "Chani", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" },
      { name: "Austin Butler", role: "Feyd-Rautha", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" }
    ],
    showtimes: ["1:15 PM", "4:30 PM", "7:45 PM", "10:30 PM"]
  },
  "c3": {
    director: "Daniel Kwan, Daniel Scheinert",
    rating: "8.5 IMDb",
    runtime: "139 mins",
    ageRating: "15",
    format: "Standard 2D",
    synopsis: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
    cast: [
      { name: "Michelle Yeoh", role: "Evelyn Wang", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" },
      { name: "Ke Huy Quan", role: "Waymond Wang", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" },
      { name: "Jamie Lee Curtis", role: "Deirdre", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150" }
    ],
    showtimes: ["3:00 PM", "6:15 PM", "9:30 PM"]
  }
};

// Sports metadata definitions
interface SportsDetailInfo {
  teamA: { name: string; logo: string; score?: string };
  teamB: { name: string; logo: string; score?: string };
  league: string;
  gatesOpen: string;
  stadiumMap: string;
  stands: string[];
}

const SPORTS_DATA: Record<string, SportsDetailInfo> = {
  "s1": {
    teamA: { name: "Man City", logo: "🔵" },
    teamB: { name: "Man United", logo: "🔴" },
    league: "Premier League Derby",
    gatesOpen: "2:30 PM",
    stadiumMap: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    stands: ["East Stand Lower", "Colin Bell Stand", "South Stand Tier 2", "VIP Executive Box"]
  },
  "s2": {
    teamA: { name: "Celtics", logo: "🟢" },
    teamB: { name: "Mavericks", logo: "🔵" },
    league: "NBA Finals - Game 7",
    gatesOpen: "7:30 PM",
    stadiumMap: "https://images.unsplash.com/photo-1546519638-68e109498ffc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    stands: ["Courtside Premium", "Lower Bowl Sec 104", "Upper Deck Sec 312", "Lexus Suite"]
  },
  "s3": {
    teamA: { name: "N. Djokovic", logo: "🇷🇸" },
    teamB: { name: "C. Alcaraz", logo: "🇪🇸" },
    league: "Wimbledon Final Match",
    gatesOpen: "12:00 PM",
    stadiumMap: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    stands: ["Centre Court West", "Royal Box (VIP)", "Court 1 Row G", "General Admission Lawn"]
  }
};

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Locate event or fallback
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];
  const category = event.category.toLowerCase();

  // Saved events state
  const [isSaved, setIsSaved] = useState(() => {
    const stored = localStorage.getItem("saved_vibes");
    if (!stored) return false;
    const ids: string[] = JSON.parse(stored);
    return ids.includes(event.id);
  });

  // Cinema states
  const movieInfo = MOVIE_DATA[event.id];
  const [selectedShowtime, setSelectedShowtime] = useState(() => {
    return movieInfo ? movieInfo.showtimes[0] : "";
  });

  // Sports states
  const sportsInfo = SPORTS_DATA[event.id];
  const [selectedStand, setSelectedStand] = useState(() => {
    return sportsInfo ? sportsInfo.stands[0] : "";
  });

  // Artist follow state
  const [isFollowingArtist, setIsFollowingArtist] = useState(false);

  const toggleSave = () => {
    const stored = localStorage.getItem("saved_vibes");
    let ids: string[] = stored ? JSON.parse(stored) : [];
    if (ids.includes(event.id)) {
      ids = ids.filter(x => x !== event.id);
      setIsSaved(false);
      toast.success("Removed from saved vibes");
    } else {
      ids.push(event.id);
      setIsSaved(true);
      toast.success("Saved to your list! 💖");
    }
    localStorage.setItem("saved_vibes", JSON.stringify(ids));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: `Check out ${event.title} at ${event.venue}!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Event link copied to clipboard! 🔗");
    }
  };

  // -------------------------------------------------------------
  // RENDER CINEMA MOVIE DETAILS VIEW
  // -------------------------------------------------------------
  if (category === "cinema" && movieInfo) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background pb-[120px]">
          {/* Movie Poster Hero */}
          <div className="relative h-[440px]">
            <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
            
            {/* Top Navigation */}
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 pt-safe">
              <button onClick={() => navigate(-1)} className="h-12 w-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                <ArrowLeft className="h-6 w-6" strokeWidth={2.5} />
              </button>
              <div className="flex space-x-3">
                <button onClick={handleShare} className="h-12 w-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                  <Share className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <button onClick={toggleSave} className="h-12 w-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                  <Heart className={cn("h-5 w-5 transition-colors", isSaved ? "fill-red-500 text-red-500" : "text-white")} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Bottom Title card overlays */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-primary px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white">
                  🎬 {movieInfo.format}
                </span>
                <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white">
                  🔞 {movieInfo.ageRating}
                </span>
                <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white">
                  ⏱️ {movieInfo.runtime}
                </span>
              </div>
              <h1 className="text-display-sm font-black text-white leading-tight mb-2 tracking-tighter drop-shadow-2xl">{event.title}</h1>
              <div className="flex items-center space-x-2 text-white/95">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <p className="text-body-lg font-bold drop-shadow-sm">{movieInfo.rating} • Directed by {movieInfo.director}</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-10 space-y-10">
            {/* Showtimes Selector */}
            <section className="bg-elevated/50 p-6 rounded-3xl border border-border">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-60 block mb-3">Select Show Time</span>
              <div className="grid grid-cols-3 gap-2">
                {movieInfo.showtimes.map((time) => {
                  const isActive = selectedShowtime === time;
                  return (
                    <button
                      key={time}
                      onClick={() => setSelectedShowtime(time)}
                      className={cn(
                        "py-3 rounded-2xl text-[11px] font-black border transition-all cursor-pointer flex flex-col items-center justify-center",
                        isActive 
                          ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105"
                          : "bg-elevated border-border text-text-secondary hover:text-foreground"
                      )}
                    >
                      <Clock className="h-4 w-4 mb-1" />
                      <span>{time}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Synopsis */}
            <section>
              <SectionHeader title="Movie Synopsis" />
              <p className="text-body-lg text-text-secondary leading-relaxed font-medium">
                {movieInfo.synopsis}
              </p>
            </section>

            {/* Cast row */}
            <section>
              <SectionHeader title="Starring Cast" />
              <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
                {movieInfo.cast.map((actor, idx) => (
                  <div key={idx} className="flex flex-col items-center min-w-[90px] text-center">
                    <div className="h-16 w-16 rounded-full overflow-hidden border border-border mb-2 bg-muted">
                      <ImageWithFallback src={actor.avatar} alt={actor.name} className="h-full w-full object-cover" />
                    </div>
                    <span className="text-[10px] font-black text-foreground leading-tight truncate w-full">{actor.name}</span>
                    <span className="text-[9px] text-text-secondary font-medium truncate w-full">{actor.role}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Venue Location info */}
            <section>
              <SectionHeader 
                title="Cinema Theatre" 
                action={<Button variant="line" size="sm" onClick={() => navigate(`/venue/${event.id}`)}>View Map</Button>}
              />
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-elevated border border-border">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Locate className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-wider text-text-secondary opacity-60">Venue</p>
                  <p className="text-body-md font-bold truncate">{event.venue}</p>
                  <p className="text-[10px] text-text-secondary font-semibold">{event.city}, UK</p>
                </div>
              </div>
            </section>
          </div>

          {/* Floating Cinema CTA Pill */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
            <div className="flex h-[88px] items-center justify-between px-6 bg-background/60 backdrop-blur-2xl border border-border rounded-[40px] shadow-2xl">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-60">Time Selected</span>
                <span className="text-h3 font-black tracking-tight text-primary">{selectedShowtime}</span>
              </div>
              <Button 
                size="lg" 
                className="h-[56px] px-6 rounded-[28px]"
                onClick={() => navigate(`/booking/tickets/${event.id}?time=${encodeURIComponent(selectedShowtime)}`)}
              >
                Book Seats
              </Button>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  // -------------------------------------------------------------
  // RENDER SPORTS EVENT DETAILS VIEW
  // -------------------------------------------------------------
  if (category === "sports" && sportsInfo) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background pb-[120px]">
          
          {/* Sports Hero Overlay */}
          <div className="relative h-[400px]">
            <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/60 to-black/30" />
            
            {/* Top Navigation */}
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 pt-safe">
              <button onClick={() => navigate(-1)} className="h-12 w-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                <ArrowLeft className="h-6 w-6" strokeWidth={2.5} />
              </button>
              <div className="flex space-x-3">
                <button onClick={handleShare} className="h-12 w-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                  <Share className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <button onClick={toggleSave} className="h-12 w-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                  <Heart className={cn("h-5 w-5 transition-colors", isSaved ? "fill-red-500 text-red-500" : "text-white")} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Versus Team Panel */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pt-16">
              <div className="bg-primary/20 backdrop-blur-xl border border-primary/30 px-3 py-1 rounded-full text-[9px] font-black uppercase text-primary tracking-widest mb-4">
                🏆 {sportsInfo.league}
              </div>
              <div className="flex items-center justify-center space-x-6 w-full max-w-xs">
                {/* Team A */}
                <div className="flex flex-col items-center flex-1">
                  <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-3xl shadow-lg mb-2">
                    {sportsInfo.teamA.logo}
                  </div>
                  <span className="text-body-md font-black text-white text-center leading-tight">{sportsInfo.teamA.name}</span>
                </div>
                {/* VS Badge */}
                <div className="h-9 w-9 rounded-full bg-primary border border-background flex items-center justify-center text-[10px] font-black text-white shadow-xl flex-shrink-0">
                  VS
                </div>
                {/* Team B */}
                <div className="flex flex-col items-center flex-1">
                  <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-3xl shadow-lg mb-2">
                    {sportsInfo.teamB.logo}
                  </div>
                  <span className="text-body-md font-black text-white text-center leading-tight">{sportsInfo.teamB.name}</span>
                </div>
              </div>
            </div>

            {/* Event Name Overlay at bottom */}
            <div className="absolute bottom-4 left-0 right-0 px-8">
              <h1 className="text-h2 font-black text-white leading-tight tracking-tight text-center drop-shadow-2xl">{event.title}</h1>
            </div>
          </div>

          <div className="px-8 py-10 space-y-10">
            {/* Match Information pills */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-elevated border border-border">
                <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CalendarDays className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-text-secondary opacity-60">Kick-Off</p>
                  <p className="text-body-sm font-bold">{event.date} • {event.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-elevated border border-border">
                <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-text-secondary opacity-60">Gates Open</p>
                  <p className="text-body-sm font-bold">{sportsInfo.gatesOpen}</p>
                </div>
              </div>
            </div>

            {/* Stands / Zone Selection */}
            <section className="bg-elevated/50 p-6 rounded-3xl border border-border">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary opacity-60 block mb-3">Select Seating Stand / Zone</span>
              <div className="grid grid-cols-2 gap-2">
                {sportsInfo.stands.map((stand) => {
                  const isActive = selectedStand === stand;
                  return (
                    <button
                      key={stand}
                      onClick={() => setSelectedStand(stand)}
                      className={cn(
                        "p-3 rounded-2xl text-[10px] font-bold border transition-all text-center leading-tight flex items-center justify-center min-h-[48px]",
                        isActive 
                          ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-102"
                          : "bg-elevated border-border text-text-secondary hover:text-foreground"
                      )}
                    >
                      {stand}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Stadium location directions */}
            <section>
              <SectionHeader 
                title="Stadium Details" 
                action={<Button variant="line" size="sm" onClick={() => navigate(`/venue/${event.id}`)}>Directions</Button>}
              />
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-elevated border border-border mb-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Locate className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-wider text-text-secondary opacity-60">Arena</p>
                  <p className="text-body-md font-bold truncate">{event.venue}</p>
                  <p className="text-[10px] text-text-secondary font-semibold">{event.city}, UK</p>
                </div>
              </div>

              {/* Stadium zone map */}
              <div className="h-44 rounded-3xl bg-elevated overflow-hidden relative border border-border">
                <ImageWithFallback 
                  src={sportsInfo.stadiumMap} 
                  alt="Stadium Layout"
                  className="h-full w-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-white tracking-widest drop-shadow-md">Arena Map View</span>
                  <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center text-white shadow">
                    <MapIcon className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Floating Sports Purchase Pill */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
            <div className="flex h-[88px] items-center justify-between px-6 bg-background/60 backdrop-blur-2xl border border-border rounded-[40px] shadow-2xl">
              <div className="flex flex-col pr-1 min-w-0 flex-1">
                <span className="text-[9px] font-black uppercase text-text-secondary opacity-60 truncate">Selected Zone</span>
                <span className="text-body-sm font-black text-primary truncate leading-tight">{selectedStand}</span>
              </div>
              <Button 
                size="lg" 
                className="h-[56px] px-6 rounded-[28px] flex-shrink-0"
                onClick={() => navigate(`/booking/tickets/${event.id}?stand=${encodeURIComponent(selectedStand)}`)}
              >
                Get Tickets
              </Button>
            </div>
          </div>

        </div>
      </PageTransition>
    );
  }

  // -------------------------------------------------------------
  // DEFAULT EVENT DETAILS VIEW (Music, Comedy, Clubbing, etc.)
  // -------------------------------------------------------------
  const artistProfile = ARTIST_DATA[event.artist];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background pb-[120px]">
        
        {/* Hero Banner Image */}
        <div className="relative h-[440px]">
          <ImageWithFallback src={event.image} alt={event.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          {/* Top Actions */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 pt-safe">
            <button onClick={() => navigate(-1)} className="h-12 w-12 rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
              <ArrowLeft className="h-6 w-6" strokeWidth={2.5} />
            </button>
            <div className="flex space-x-3">
              <button onClick={handleShare} className="h-12 w-12 rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                <Share className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button onClick={toggleSave} className="h-12 w-12 rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white active:scale-90 transition-transform">
                <Heart className={cn("h-5 w-5 transition-colors", isSaved ? "fill-red-500 text-red-500" : "text-white")} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="mb-4 inline-block rounded-full bg-primary px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white shadow-md shadow-primary/20">
              ⚡ {event.category.toUpperCase()}
            </div>
            <h1 className="text-display-sm font-black text-white leading-tight mb-2 tracking-tighter drop-shadow-2xl">{event.title}</h1>
            <div className="flex items-center space-x-2 text-white/90">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <p className="text-body-lg font-bold drop-shadow-sm">{event.artist}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-10 space-y-10">
          {/* Calendar and Venue Info Grid */}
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

          {/* Experience Description */}
          <section>
            <SectionHeader title="The Experience" />
            <p className="text-body-lg text-text-secondary leading-relaxed font-medium">
              Get ready for an unforgettable experience with <span className="text-foreground font-bold">{event.artist}</span> at {event.venue}. 
              Experience the hits that defined a generation in an intimate setting. 
              Doors open at {event.time || "7:00 PM"}. Full production, massive acoustics, and a legendary atmosphere await you.
            </p>
          </section>

          {/* ARTIST INFO & SMALL ARTIST PROFILE (User Request 2) */}
          <section>
            <SectionHeader title="Artist Profile" />
            {artistProfile ? (
              <div className="p-6 rounded-3xl bg-elevated border border-border space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-2xl overflow-hidden border border-border bg-muted">
                      <ImageWithFallback src={artistProfile.avatar} alt={artistProfile.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-h3 font-black tracking-tight">{artistProfile.name}</h4>
                      <p className="text-[10px] text-primary font-bold uppercase tracking-wider">{artistProfile.genre}</p>
                      <p className="text-body-sm text-text-secondary font-medium mt-0.5">{artistProfile.listeners}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setIsFollowingArtist(!isFollowingArtist);
                      toast.success(isFollowingArtist ? `Unfollowed ${artistProfile.name}` : `Following ${artistProfile.name}! 🚀`);
                    }}
                    className={cn(
                      "h-9 px-3 rounded-full text-[10px] font-black uppercase tracking-wider transition-all flex items-center space-x-1 cursor-pointer",
                      isFollowingArtist 
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-primary text-white"
                    )}
                  >
                    {isFollowingArtist ? (
                      <>
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Following</span>
                      </>
                    ) : (
                      <span>Follow</span>
                    )}
                  </button>
                </div>
                
                {/* Short Bio */}
                <p className="text-body-md text-text-secondary font-medium leading-relaxed">
                  {artistProfile.bio}
                </p>

                {/* Social links */}
                <div className="flex items-center space-x-2 pt-2 border-t border-border/40">
                  <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">Connect:</span>
                  <span className="text-body-sm font-bold text-primary">{artistProfile.socials}</span>
                </div>
              </div>
            ) : (
              // Generic artist details fallback card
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
                    <p className="text-body-sm text-text-secondary font-medium">Headlining Artist</p>
                  </div>
                </div>
                <ArrowRight className="h-6 w-6 text-text-secondary" strokeWidth={1.5} />
              </button>
            )}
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
          <div className="flex h-[88px] items-center justify-between px-6 bg-background/60 backdrop-blur-2xl border border-border rounded-[40px] shadow-2xl">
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
