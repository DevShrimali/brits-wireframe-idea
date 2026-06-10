import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { AppHeader, Input, Button } from "../../components/ui";
import { MapPin, Navigation, Search } from "lucide-react";

const CITIES = [
  "New York, NY",
  "Los Angeles, CA",
  "Chicago, IL",
  "Austin, TX",
  "Miami, FL",
  "San Francisco, CA",
  "Seattle, WA",
  "Nashville, TN"
];

export default function LocationSelector() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = CITIES.filter(c => c.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader title="Select Location" />
      
      <div className="p-6 space-y-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-disabled" />
          <input
            className="flex h-[52px] w-full rounded-2xl bg-elevated pl-12 pr-4 text-body-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Search for a city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button 
          onClick={() => navigate("/home")}
          className="flex w-full items-center justify-between p-4 rounded-2xl bg-primary/10 text-primary"
        >
          <div className="flex items-center space-x-3">
            <Navigation className="h-5 w-5" />
            <span className="text-label-lg font-bold">Use Current Location</span>
          </div>
          <MapPin className="h-4 w-4" />
        </button>

        <div className="space-y-2">
          <h3 className="text-label-sm uppercase text-text-secondary font-bold px-1">Popular Cities</h3>
          <div className="grid grid-cols-1 gap-2">
            {filtered.map((city) => (
              <button
                key={city}
                onClick={() => navigate("/home")}
                className="flex items-center space-x-3 p-4 rounded-2xl bg-card border border-border text-left hover:bg-elevated transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-elevated flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-text-secondary" />
                </div>
                <span className="text-body-lg font-medium">{city}</span>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-text-secondary">
                No cities found for "{search}"
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
