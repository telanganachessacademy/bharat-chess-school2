"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  BookOpen,
  Users,
  Star,
  Sparkles,
  Filter,
  ChevronRight,
} from "lucide-react";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const events = [
    {
      id: 1,
      title: "35th TCF Under 8,12 & 16 Chess Event on 27th September 202",
      category: "tournament",
      image: "/27thSep2026 Final Brochure.png",
      registerUrl: "https://rzp.io/rzp/BzWp6KV",
    },
    {
      id: 2,
      title: "36th All India TCI 8,12 & 16 Chess TRN on 11/10/2026",
      category: "tournament",
      image: "/TCI 11th October 2026.png",
      registerUrl: "https://rzp.io/rzp/6gDuzmS",
    },
    {
      id: 3,
      title: "33rd All India TCA 8,10 ,12 & 15 Chess TRN on 30/08/2026",
      category: "tournament",
      image: "/30th August 2026.png",
      registerUrl: "https://rzp.io/rzp/q6QzsTYD",
    },
    {
      id: 4,
      title: "TCA Advertisement",
      category: "TCA",
      image: "/TCA Advatisement.JPG",
      registerUrl: "https://www.telanganachessacademy.com/contact",
    },
    {
      id: 5,
      title: "TCA Advertisement",
      category: "TCA",
      image: "/TCA Advatisement.JPG",
      registerUrl: "https://www.telanganachessacademy.com/contact",
    },
    {
      id: 6,
      title: "TCA Advertisement",
      category: "TCA",
      image: "/TCA Advatisement.JPG",
      registerUrl: "https://www.telanganachessacademy.com/contact",
    },
  ];

  const categories = [
    { id: "all", name: "All Events", icon: Sparkles },
    { id: "tournament", name: "Tournaments", icon: Trophy },
    { id: "TCA", name: "TCA", icon: Star },
    { id: "workshop", name: "Workshops", icon: BookOpen },
    { id: "seminar", name: "Seminars", icon: Users },
  ];

  const filteredEvents =
    selectedCategory === "all"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="pt-36 pb-20 px-4 sm:px-6 bg-gradient-to-b from-[#0a235c] via-[#06183b] to-[#040f28] text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff671f] via-white to-[#046a38]" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#f5b81c]/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <span className="inline-flex px-5 py-2 rounded-full bg-[#f5b81c]/20 border border-[#f5b81c]/40 text-[#f5b81c] text-xs font-black uppercase tracking-widest mb-6">
            CHAMPIONSHIP CALENDAR
          </span>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4 uppercase">
            UPCOMING <span className="text-[#f5b81c]">EVENTS</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 font-medium max-w-2xl mx-auto">
            Tournaments, masterclasses, and championship events organized by Bharat Chess School.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="sticky top-[64px] md:top-[72px] z-[45] bg-white/95 backdrop-blur-xl border-b border-slate-200 py-4 md:py-5 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2 md:gap-3 overflow-x-auto no-scrollbar w-full md:w-auto pb-1 md:pb-0">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-all whitespace-nowrap ${
                  selectedCategory === category.id
                    ? "bg-[#0a235c] text-[#f5b81c] border-[#f5b81c] shadow-md"
                    : "bg-white border-slate-200 text-slate-600 hover:text-[#0a235c] hover:border-slate-300"
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500">
            <Filter className="w-4 h-4 text-[#f5b81c]" />
            {filteredEvents.length} Events Listed
          </div>
        </div>
      </section>

      {/* EVENTS GRID */}
      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <Card
              key={event.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col group hover:-translate-y-1"
            >
              {/* IMAGE */}
              <div className="h-60 md:h-64 overflow-hidden pointer-events-none bg-slate-100 relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  draggable={false}
                />
              </div>

              {/* CONTENT */}
              <CardContent className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                <h3 className="text-base sm:text-lg font-black text-slate-900 mb-6 tracking-tight leading-snug line-clamp-3">
                  {event.title}
                </h3>

                {/* REGISTER */}
                <div>
                  <button
                    type="button"
                    onTouchStart={(e) => {
                      e.stopPropagation();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.location.assign(event.registerUrl);
                    }}
                    className="inline-flex w-full h-12 md:h-13 rounded-xl bg-[#f5b81c] hover:bg-[#e5a910] text-[#0a235c] font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg active:scale-95 items-center justify-center gap-2 transition-all"
                  >
                    Register Now <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-32">
            <p className="text-slate-400 font-bold uppercase tracking-widest">No events listed in this category.</p>
          </div>
        )}
      </section>

      {/* Utility CSS */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
