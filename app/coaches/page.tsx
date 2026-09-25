"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Calendar,
  Medal,
  GraduationCap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CoachesPage() {
  const coaches = [
    {
      name: "Tejavath Naresh",
      title: "Head Coach & Founder",
      image: "/naresh.jpg", // Ensure this image exists in public folder
      rating: "2200", 
      specialization: ["Opening Theory", "Endgame Mastery", "Tournament Preparation"],
      achievements: ["FIDE Arbiter", "FIDE Rated Player", "Chess Coach"],
      experience: "15+ Years",
      students: "200+",
      bio: "Tejavath Naresh is the visionary founder of our academy with over 15 years of coaching excellence. He specializes in building a strong foundation for future grandmasters.",
      color: "blue", // Mapped to Indigo
    },
    {
      name: "Tejavath Aruna",
      title: "Senior Coach",
      rating: "2450",
      image: "/coach.png",
      specialization: ["Tactical Training", "Youth Development", "Women's Chess"],
      achievements: ["FIDE Rated Player", "Women's Title Holder"],
      experience: "12+ Years",
      students: "150+",
      bio: "Tejavath Aruna specializes in developing young talent and has coached multiple national champions with a focus on tactical sharpness.",
      color: "green", // Mapped to Emerald
    },
    {
      name: "Ranghanathan K S",
      title: "Junior Coach",
      rating: "2400",
      image: "/coach.png",
      specialization: ["Beginner Training", "School Programs", "Online Coaching"],
      achievements: ["International FIDE Rated"],
      experience: "8+ Years",
      students: "100+",
      bio: "Ranghanathan K S brings innovative teaching methods and excels in online chess education, making complex concepts easy to understand.",
      color: "purple", // Mapped to Purple
    },
    {
      name: "Kethavath Lokesh",
      title: "Assistant Coach",
      rating: "2300",
      image: "/coach.png",
      specialization: ["Puzzle Solving", "Pattern Recognition", "Rapid Chess"],
      achievements: ["International FIDE Rated"],
      experience: "6+ Years",
      students: "80+",
      bio: "Kethavath Lokesh is known for expertise in tactical training and rapid chess improvement, helping students spot combinations instantly.",
      color: "pink", // Mapped to Rose
    },
  ];

  const getThemeStyles = (color: string) => {
    switch (color) {
      case "blue":
        return {
          btn: "bg-blue-600 hover:bg-blue-700 shadow-blue-100",
          icon: "text-blue-600",
          badge: "bg-blue-50 text-blue-700 border-blue-100",
          light: "bg-blue-50"
        };
      case "green":
        return {
          btn: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100",
          icon: "text-emerald-600",
          badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
          light: "bg-emerald-50"
        };
      case "purple":
        return {
          btn: "bg-purple-600 hover:bg-purple-700 shadow-purple-100",
          icon: "text-purple-600",
          badge: "bg-purple-50 text-purple-700 border-purple-100",
          light: "bg-purple-50"
        };
      case "orange":
        return {
          btn: "bg-orange-500 hover:bg-orange-600 shadow-orange-100",
          icon: "text-orange-600",
          badge: "bg-orange-50 text-orange-700 border-orange-100",
          light: "bg-orange-50"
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
            <GraduationCap className="w-4 h-4" />
            <span>ELITE SCHOOL FACULTY</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight uppercase">
            MEET YOUR <span className="text-[#f5b81c]">MENTORS</span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed">
            International Masters and FIDE-certified experts dedicated to shaping 
            the next generation of Bharat Chess School champions.
          </p>
        </div>
      </section>

      {/* --- COACHES GRID --- */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 gap-12">
            {coaches.map((coach, index) => {
              return (
                <div 
                  key={index} 
                  className="group relative bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col lg:flex-row hover:border-[#f5b81c] transition-all duration-500"
                >
                  
                  {/* Image Column */}
                  <div className="relative w-full lg:w-[380px] h-80 lg:h-auto overflow-hidden p-4 lg:p-6 pb-0 lg:pb-6 bg-slate-50">
                    <div className="relative h-full w-full rounded-2xl overflow-hidden border-4 border-white shadow-md">
                      <Image
                        src={coach.image}
                        alt={coach.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {/* Rating Overlay */}
                      <div className="absolute bottom-4 left-4 bg-[#0a235c]/90 backdrop-blur-md border border-[#f5b81c]/40 px-4 py-2 rounded-xl shadow-xl flex items-center gap-2.5 text-[#f5b81c]">
                        <Trophy className="w-4 h-4 text-[#f5b81c]" />
                        <span className="text-xs font-black text-white">{coach.rating} ELO Rating</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="p-8 lg:p-12 flex flex-col flex-grow">
                    <div className="mb-6">
                      <div className="inline-block px-3.5 py-1 rounded-lg text-xs font-black uppercase tracking-wider mb-3 bg-amber-50 text-[#0a235c] border border-[#f5b81c]/30">
                        {coach.title}
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-[#0a235c] transition-colors">
                        {coach.name}
                      </h3>
                      <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed">
                        {coach.bio}
                      </p>
                    </div>

                    {/* Stats Mini-Dashboard */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
                      <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                        <div className="p-2.5 rounded-xl bg-white shadow-sm text-[#0a235c]">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-slate-500 font-black tracking-wider">Experience</p>
                          <p className="text-base sm:text-lg font-black text-slate-900">{coach.experience}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                         <div className="p-2.5 rounded-xl bg-white shadow-sm text-[#0a235c]">
                          <Users className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-slate-500 font-black tracking-wider">Mentorship</p>
                          <p className="text-base sm:text-lg font-black text-slate-900">{coach.students} Students</p>
                        </div>
                      </div>
                    </div>

                    {/* Tags & Achievements */}
                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-2">
                        {coach.specialization.map((spec, i) => (
                          <span key={i} className="text-[10px] font-black px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 uppercase tracking-wider">
                            {spec}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-slate-100 gap-4">
                        <div className="flex flex-wrap justify-center sm:justify-start gap-4">
                          {coach.achievements.map((ach, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#046a38]" />
                              {ach}
                            </div>
                          ))}
                        </div>
                        
                        <Link href="/contact" className="w-full sm:w-auto">
                          <Button className="w-full sm:w-auto h-12 px-6 rounded-xl text-xs font-black uppercase tracking-wider text-[#0a235c] bg-[#f5b81c] hover:bg-[#e5a910] transition-all shadow-md flex items-center justify-center gap-2">
                            Book Assessment <ChevronRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- THE ACADEMY STANDARD --- */}
      <section className="py-24 bg-white relative overflow-hidden border-t border-slate-200">
        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0a235c] mb-4 tracking-tight uppercase">THE SCHOOL STANDARD</h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">Why the world&apos;s most promising students choose Bharat Chess School faculty.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Curriculum Design",
                desc: "Our programs are designed by Masters to ensure a scientific path from zero to 2000+ ELO.",
                color: "text-[#f5b81c]",
                bg: "bg-amber-50"
              },
              {
                icon: Users,
                title: "Active Mentorship",
                desc: "We don't just lecture; we mentor. Personalized feedback for every tournament game you play.",
                color: "text-[#0a235c]",
                bg: "bg-blue-50"
              },
              {
                icon: Trophy,
                title: "Elite Exposure",
                desc: "Direct pathways to official state and national FIDE rated tournaments through school entry.",
                color: "text-[#ff671f]",
                bg: "bg-orange-50"
              },
            ].map((feature, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 p-8 rounded-3xl shadow-sm hover:-translate-y-1 transition-all group">
                <div className={`mb-6 w-14 h-14 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm ${feature.bg}`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-black text-[#0a235c] mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-20 px-6 bg-slate-100">
        <div className="container mx-auto max-w-6xl">
          <div className="relative bg-gradient-to-br from-[#0a235c] via-[#06183b] to-[#040f28] rounded-3xl p-10 lg:p-16 text-center overflow-hidden shadow-2xl border border-[#f5b81c]/30">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#f5b81c]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
                <h2 className="text-3xl lg:text-5xl font-black text-white tracking-tight uppercase">Train With Champions.</h2>
                <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto font-medium">
                  Don&apos;t just play chess, master it. Start your elite 1-on-1 coaching assessment today with Bharat Chess School.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
                  <Link href="/contact">
                    <Button className="h-13 px-8 rounded-xl bg-[#f5b81c] hover:bg-[#e5a910] text-[#0a235c] font-black uppercase tracking-wider text-xs shadow-lg transition-all active:scale-95">
                      Book Assessment Now
                    </Button>
                  </Link>
                  <Link href="/courses">
                    <Button variant="outline" className="h-13 px-8 rounded-xl border-[#f5b81c] bg-white/5 text-[#f5b81c] hover:bg-[#f5b81c] hover:text-[#0a235c] font-black uppercase tracking-wider text-xs transition-all">
                      Explore All Courses
                    </Button>
                  </Link>
                </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}