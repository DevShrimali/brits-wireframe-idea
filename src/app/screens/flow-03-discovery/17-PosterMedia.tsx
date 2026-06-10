import React from "react";
import { useParams } from "react-router";
import { AppHeader } from "../../components/ui";
import { MOCK_EVENTS } from "../../data";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Download, Share, Info } from "lucide-react";

export default function PosterMedia() {
  const { id } = useParams();
  const event = MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Event Media & T&C" />
      
      <div className="p-6 space-y-8">
        <section>
          <h3 className="text-h3 font-bold mb-4">Official Poster</h3>
          <div className="relative aspect-[2/3] w-full rounded-3xl overflow-hidden border border-border">
            <ImageWithFallback src={event.image} alt="Official Poster" className="h-full w-full object-cover" />
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <button className="h-12 w-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
                <Download className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button className="h-12 w-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
                <Share className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </section>

        <section className="p-6 rounded-3xl bg-elevated border border-border">
          <div className="flex items-center space-x-2 mb-4 text-primary">
            <Info className="h-5 w-5" strokeWidth={2} />
            <h3 className="text-h3 font-bold uppercase tracking-tighter italic">Terms & Conditions</h3>
          </div>
          <div className="space-y-4 text-body-md text-text-secondary leading-relaxed font-medium opacity-80">
            <p>1. Tickets are non-refundable once purchased, except in case of event cancellation.</p>
            <p>2. Valid ID matching the ticket holder name must be presented at the entrance.</p>
            <p>3. The organizer reserves the right to refuse entry or remove attendees for misconduct.</p>
            <p>4. Professional cameras and recording equipment are strictly prohibited.</p>
            <p>5. Attendees consent to being filmed and photographed for promotional purposes.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
