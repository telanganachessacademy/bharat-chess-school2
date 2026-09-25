"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Clock,
  BookOpen,
  Target,
  Crown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Zap,
  Sparkles,
  CalendarDays,
  UserCheck,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  const [expandedCourses, setExpandedCourses] = useState<{ [key: number]: boolean }>({});

  const toggleFeatures = (index: number) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const courses = [
    {
      title: "Beginner Level – 1",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "50+",
      rating: "4.9",
      icon: BookOpen,
      color: "blue",
      description: "Perfect for complete beginners. Learn the rules, movements, and basic checkmates to start playing confidently.",
      features: [
        "Intro to Chess Board & Pieces",
        "Movement & Value of Pieces",
        "Rules: Castling, En Passant",
        "Basic Checkmates & Stalemate",
        "Files, Ranks, Diagonals",
        "Center Control Basics",
      ],
      schedule: "2 classes/week (1.5 hrs)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
    },
    {
      title: "Beginner Level – 2",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "45+",
      rating: "4.8",
      icon: BookOpen,
      color: "blue",
      description: "Builds on basics. Focus on elementary checkmates, simple tactics like pins and forks, and piece coordination.",
      features: [
        "King + Queen/Rook Checkmates",
        "Checkmate in 1 & 2 moves",
        "Tactics: Pin, Fork (Basic)",
        "Discovered Checks",
        "Simple Combinations",
        "Attacking the King",
      ],
      schedule: "2 classes/week (1.5 hrs)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
    },
    {
      title: "Intermediate Level – 1",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Introduction to advanced tactics. Learn absolute pins, forks, double attacks, and calculating deeper mates.",
      features: [
        "Absolute vs Relative Pins",
        "Knight Forks & Double Attacks",
        "Checkmate in 3 & 4 moves",
        "Discovered Check Tactics",
        "Removing the Defender",
        "Decoy Sacrifices",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Intermediate Level – 2",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Master opening principles. Develop pieces effectively, control the center, and study the Giuoco Piano.",
      features: [
        "Opening Principles & Development",
        "Good vs Bad Bishop",
        "Coordination of Pieces",
        "King Pawn Openings (Giuoco Piano)",
        "Advanced Combinations",
        "Mating Nets",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Intermediate Level – 3",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "35+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Deepen tactical understanding. Learn complex motifs like X-rays, interference, and overloading.",
      features: [
        "Discovered Attacks",
        "X-Ray Attacks",
        "Interference Tactics",
        "Overloaded Pieces",
        "Attraction & Deflection",
        "Clearance Sacrifices",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Intermediate Level – 4",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "35+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Strategic mastery. Understand pawn structures, open files, and positional concepts like zugzwang.",
      features: [
        "Pawn Structures & Chains",
        "Isolated & Backward Pawns",
        "Open Files & Outposts",
        "Zugzwang & Traps",
        "Passed Pawns",
        "Opening Repertoire Building",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Advanced Level – 1",
      level: "Advanced",
      duration: "6 Months",
      price: "₹30,000",
      students: "25+",
      rating: "4.9",
      icon: Trophy,
      color: "purple",
      description: "Intensive training for competitive players. Deep opening analysis, endgame theory, and positional sacrifices.",
      features: [
        "Dynamic vs Static Centers",
        "Pawn & Knight Endgames",
        "Advanced Opening Repertoire",
        "Space Advantage & Prophylaxis",
        "Attacking Themes (Greek Gift)",
        "Positional Sacrifices",
      ],
      schedule: "4 classes/week (2.5 hrs)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
    },
    {
      title: "Advanced Level – 2",
      level: "Expert",
      duration: "6 Months",
      price: "₹30,000",
      students: "20+",
      rating: "4.9",
      icon: Crown,
      color: "purple",
      description: "Elite training for aspiring masters. Focus on tournament discipline, psychology, and rigorous practice.",
      features: [
        "Tournament Psychology",
        "Calculation Visualization",
        "Complex Endgames",
        "Grandmaster Game Analysis",
        "Opening Preparation",
        "Competitive Homework",
      ],
      schedule: "4 classes/week (2.5 hrs)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
    },
  ];

  // Professional Light Theme Styling Helper
  const getThemeStyles = (color: string) => {
    switch (color) {
      case "blue":
        return {
          iconBg: "bg-blue-50 border-blue-100",
          iconColor: "text-blue-600",
          border: "border-slate-100",
          glow: "hover:shadow-blue-100",
          btn: "bg-blue-600 hover:bg-blue-700 shadow-blue-50",
          check: "text-blue-600",
          text: "text-blue-700"
        };
      case "orange":
        return {
          iconBg: "bg-orange-50 border-orange-100",
          iconColor: "text-orange-600",
          border: "border-slate-100",
          glow: "hover:shadow-orange-100",
          btn: "bg-orange-500 hover:bg-orange-600 shadow-orange-50",
          check: "text-orange-600",
          text: "text-orange-700"
        };
      case "purple":
        return {
          iconBg: "bg-purple-50 border-purple-100",
          iconColor: "text-purple-600",
          border: "border-slate-100",
          glow: "hover:shadow-purple-100",
          btn: "bg-purple-600 hover:bg-purple-700 shadow-purple-50",
          check: "text-purple-600",
          text: "text-purple-700"
        };
      default: return {};
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-[#0a235c] via-[#06183b] to-[#040f28] text-white text-center">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff671f] via-white to-[#046a38]" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#f5b81c]/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#f5b81c]/20 border border-[#f5b81c]/40 text-[#f5b81c] text-xs font-black uppercase tracking-widest mb-6">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>ACADEMY ENROLLMENT</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight uppercase">
            MASTER EVERY <span className="text-[#f5b81c]">LEVEL</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
            The most structured curriculum in Bharat Chess School history. 
            From your first move to competitive mastery.
          </p>
        </div>
      </section>

      {/* --- LEVEL SUMMARY --- */}
      <section className="relative z-20 -mt-10 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { level: "Beginner", desc: "Foundation & Rules", color: "text-[#0a235c]", border: "border-[#0a235c]", bg: "bg-blue-50" },
              { level: "Intermediate", desc: "Tactics & Strategy", color: "text-[#ff671f]", border: "border-[#ff671f]", bg: "bg-orange-50" },
              { level: "Advanced", desc: "Competition & Elite", color: "text-[#f5b81c]", border: "border-[#f5b81c]", bg: "bg-amber-50" },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-slate-200 hover:-translate-y-1 transition-transform"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg mb-4 shadow-sm ${item.bg} ${item.color}`}>
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-black text-[#0a235c] mb-1">{item.level}</h3>
                <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FULL COURSES CATALOG --- */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            {courses.map((course, index) => {
              return (
                <div 
                  key={index} 
                  className="group bg-white rounded-3xl border border-slate-200 overflow-hidden transition-all duration-300 shadow-md hover:shadow-xl hover:border-[#f5b81c] flex flex-col"
                >
                  
                  {/* Card Content Area */}
                  <div className="p-8 sm:p-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-[#f5b81c]/30 bg-amber-50 text-[#0a235c] transition-transform group-hover:scale-105">
                        <course.icon className="w-7 h-7 text-[#0a235c]" />
                      </div>
                      <div className="text-right">
                        <span className="block text-3xl font-black text-[#0a235c] tracking-tight">{course.price}</span>
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Course Fee</span>
                      </div>
                    </div>

                    <div className="mb-6">
                       <span className="inline-block px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider mb-3 bg-amber-50 text-[#0a235c] border border-[#f5b81c]/30">
                          {course.level} TRACK
                       </span>
                       <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-[#0a235c] transition-colors">
                          {course.title}
                       </h3>
                       <p className="text-slate-600 font-medium text-sm leading-relaxed border-l-4 border-amber-400 pl-4">
                          {course.description}
                       </p>
                    </div>

                    {/* Meta Stats Dashboard */}
                    <div className="grid grid-cols-3 gap-1 py-4 border-t border-b border-slate-100 mb-6">
                       <div className="flex flex-col items-center">
                          <Clock className="w-4 h-4 text-slate-400 mb-1" />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Duration</span>
                          <span className="text-xs font-black text-slate-800 uppercase">{course.duration}</span>
                       </div>
                       <div className="flex flex-col items-center border-x border-slate-100 px-2">
                          <Users className="w-4 h-4 text-slate-400 mb-1" />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Batch Size</span>
                          <span className="text-xs font-black text-slate-800 uppercase">{course.classSize}</span>
                       </div>
                       <div className="flex flex-col items-center">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500 mb-1" />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Rating</span>
                          <span className="text-xs font-black text-slate-800 uppercase">{course.rating}/5.0</span>
                       </div>
                    </div>

                    {/* Syllabus Highlights */}
                    <div className="flex-grow">
                      <h4 className="text-[11px] font-black text-[#0a235c] uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#f5b81c]" /> Core Curriculum
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                        {course.features.slice(0, 4).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#046a38]" />
                            <span className="text-xs font-bold text-slate-700 leading-tight">{feature}</span>
                          </li>
                        ))}
                        
                        {/* Expanded Items */}
                        {expandedCourses[index] && course.features.slice(4).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2.5 animate-in fade-in slide-in-from-top-2 duration-300">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#046a38]" />
                            <span className="text-xs font-bold text-slate-700 leading-tight">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {course.features.length > 4 && (
                        <button 
                          onClick={() => toggleFeatures(index)}
                          className="mt-6 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0a235c] hover:text-amber-600 transition-colors"
                        >
                          {expandedCourses[index] ? (
                            <>Collapse Syllabus <ChevronUp className="w-3.5 h-3.5" /></>
                          ) : (
                            <>Full Syllabus Details <ChevronDown className="w-3.5 h-3.5" /></>
                          )}
                        </button>
                      )}
                    </div>

                    {/* Enrollment Actions */}
                    <div className="mt-8 pt-6 border-t border-slate-100 flex gap-4">
                      <Link href="/contact" className="flex-grow">
                        <Button className="w-full h-12 rounded-xl font-black text-xs uppercase tracking-wider text-[#0a235c] bg-[#f5b81c] hover:bg-[#e5a910] shadow-md transition-all active:scale-95 flex items-center justify-center gap-2">
                          Enroll Course <ChevronRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- INSTITUTIONAL ADVANTAGE --- */}
      <section className="py-24 bg-white relative overflow-hidden border-t border-slate-200">
         <div className="container mx-auto px-6 relative z-10 text-center max-w-6xl">
            <h2 className="text-3xl md:text-5xl font-black text-[#0a235c] mb-16 tracking-tight uppercase">The School Advantage</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: UserCheck, title: "FIDE Mentorship", desc: "Learn directly from certified FIDE masters who tailor coaching to your unique playing style.", color: "text-[#0a235c]", bg: "bg-blue-50" },
                { icon: Trophy, title: "Tournament Prep", desc: "Our curriculum is engineered to prepare you for official state and national FIDE rated events.", color: "text-[#ff671f]", bg: "bg-orange-50" },
                { icon: Zap, title: "Interactive Hub", desc: "Access the academy's digital training suite, complete with Stockfish engine and 1-on-1 feedback.", color: "text-[#046a38]", bg: "bg-emerald-50" },
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200 p-8 rounded-3xl shadow-sm hover:-translate-y-1 transition-all group">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto border border-slate-200 shadow-sm ${item.bg} ${item.color}`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black text-[#0a235c] mb-3 tracking-tight">{item.title}</h3>
                  <p className="text-slate-600 font-medium text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
         </div>
      </section>

    </div>
  );
}