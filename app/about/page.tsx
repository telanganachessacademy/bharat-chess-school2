import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Users,
  Target,
  Award,
  BookOpen,
  Star,
  ChevronDown,
  Mail,
  UserCheck,
  FileText,
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="pt-36 pb-20 px-4 bg-gradient-to-b from-[#0a235c] via-[#06183b] to-[#040f28] text-white relative overflow-hidden">
        {/* Tricolor decorative ribbon */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff671f] via-white to-[#046a38]" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#f5b81c]/10 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-[#f5b81c] text-[#0a235c] font-black tracking-wider px-6 py-2 text-sm sm:text-base border border-[#f5b81c]/40 shadow-md">
            ABOUT OUR ACADEMY
          </Badge>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-6 text-white uppercase">
            Bharat Chess School
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed mb-8">
            Nurturing chess champions since 2010, we are dedicated to developing
            strategic thinking, problem-solving skills, and competitive
            excellence in players of all ages.
          </p>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-[#f5b81c] text-[#f5b81c] hover:bg-[#f5b81c] hover:text-[#0a235c] bg-white/5 font-black tracking-wider transition-all"
              >
                EXPLORE MORE <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-white border border-slate-200 shadow-xl rounded-xl p-1.5">
              <DropdownMenuItem asChild>
                <Link href="/contact" className="flex items-center cursor-pointer font-bold text-slate-800 hover:text-[#0a235c] hover:bg-amber-50 rounded-lg p-2">
                  <Mail className="mr-2 h-4 w-4 text-[#0a235c]" />
                  Contact Us
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/coaches" className="flex items-center cursor-pointer font-bold text-slate-800 hover:text-[#0a235c] hover:bg-amber-50 rounded-lg p-2">
                  <UserCheck className="mr-2 h-4 w-4 text-[#0a235c]" />
                  Our Coaches
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/blogs" className="flex items-center cursor-pointer font-bold text-slate-800 hover:text-[#0a235c] hover:bg-amber-50 rounded-lg p-2">
                  <FileText className="mr-2 h-4 w-4 text-[#0a235c]" />
                  Blogs
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-[#0a235c] to-[#06183b] text-white border border-[#f5b81c]/30 shadow-xl hover:-translate-y-1 transition-transform">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-[#f5b81c]/15 flex items-center justify-center border border-[#f5b81c]/30 mb-6">
                  <Target className="w-8 h-8 text-[#f5b81c]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black mb-4 text-[#f5b81c]">Our Mission</h3>
                <p className="text-base sm:text-lg leading-relaxed text-slate-200">
                  To provide world-class chess education that develops critical
                  thinking, strategic planning, and competitive spirit while
                  fostering a love for the game that lasts a lifetime.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#06183b] to-[#040f28] text-white border border-[#ff671f]/30 shadow-xl hover:-translate-y-1 transition-transform">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-[#ff671f]/15 flex items-center justify-center border border-[#ff671f]/30 mb-6">
                  <Star className="w-8 h-8 text-[#ff671f]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black mb-4 text-[#f5b81c]">Our Vision</h3>
                <p className="text-base sm:text-lg leading-relaxed text-slate-200">
                  To be the premier chess academy in India, producing national and
                  international champions while making chess accessible to every
                  aspiring player.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-[#0a235c]">
            Our Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, number: "500+", label: "Students Trained" },
              { icon: Trophy, number: "50+", label: "Tournaments Won" },
              { icon: Award, number: "15+", label: "National Champions" },
              { icon: BookOpen, number: "12+", label: "Years Experience" },
            ].map((stat, index) => (
              <Card
                key={index}
                className="text-center p-6 bg-slate-50 border border-slate-200 hover:border-[#f5b81c] hover:shadow-lg transition-all rounded-2xl group"
              >
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#0a235c] to-[#06183b] rounded-2xl flex items-center justify-center border border-[#f5b81c]/40 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-8 h-8 text-[#f5b81c]" />
                  </div>
                  <div className="text-3xl font-black text-[#0a235c] mb-1">
                    {stat.number}
                  </div>
                  <div className="text-slate-600 font-semibold text-sm">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-8 text-[#0a235c]">
                Our Story
              </h2>
              <div className="space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                <p>
                  Founded in 2020 by Grandmaster Tejavath Naresh, Bharat Chess
                  School began as a small coaching center with just 10 students.
                  Our founder&apos;s vision was to create a nurturing environment where
                  young minds could develop their chess skills while building
                  character.
                </p>
                <p>
                  Over the years, we have grown into one of India&apos;s most respected
                  chess academies, producing numerous state and national champions.
                  Our systematic approach to chess education combines traditional
                  teaching methods with modern technology.
                </p>
                <p>
                  Today, we continue to inspire the next generation of chess
                  players, maintaining our commitment to excellence while making
                  chess education accessible to all.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#0a235c] via-[#06183b] to-[#040f28] rounded-3xl p-8 text-white shadow-2xl border-2 border-[#f5b81c]/30 hover:-translate-y-1 transition-transform">
                <div className="text-6xl mb-4 text-[#f5b81c]">♔</div>
                <h3 className="text-2xl font-black mb-4 text-[#f5b81c]">Excellence in Chess Education</h3>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  We believe every student has the potential to become a champion.
                  Our personalized approach ensures each player receives the
                  attention they need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-[#0a235c]">
            Our Educational Philosophy
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <Card className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:border-[#f5b81c] transition-colors">
                <h3 className="text-xl font-black text-[#0a235c] mb-2">
                  Holistic Development
                </h3>
                <p className="text-slate-600 text-sm sm:text-base">
                  We focus not just on chess skills, but on developing analytical
                  thinking, patience, and decision-making abilities that benefit
                  students in all areas of life.
                </p>
              </Card>
              <Card className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:border-[#f5b81c] transition-colors">
                <h3 className="text-xl font-black text-[#0a235c] mb-2">
                  Personalized Learning
                </h3>
                <p className="text-slate-600 text-sm sm:text-base">
                  Every student learns differently. Our instructors adapt their
                  teaching methods to match each student&apos;s learning style, pace, and
                  goals.
                </p>
              </Card>
              <Card className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:border-[#f5b81c] transition-colors">
                <h3 className="text-xl font-black text-[#0a235c] mb-2">
                  Progressive Curriculum
                </h3>
                <p className="text-slate-600 text-sm sm:text-base">
                  Our structured curriculum takes students from basic rules to
                  advanced strategies, ensuring solid foundations before moving to
                  complex concepts.
                </p>
              </Card>
            </div>
            <div className="bg-gradient-to-br from-[#0a235c] to-[#06183b] rounded-3xl p-8 border border-[#f5b81c]/30 text-white shadow-xl">
              <h3 className="text-2xl sm:text-3xl font-black text-[#f5b81c] mb-6">
                Our Teaching Principles
              </h3>
              <ul className="space-y-4 text-slate-200 font-medium">
                {[
                  "Build strong fundamentals before advancing to complex strategies",
                  "Encourage critical thinking and independent analysis",
                  "Foster a positive learning environment that celebrates progress",
                  "Integrate technology to enhance traditional teaching methods",
                  "Prepare students for competitive play while maintaining love for the game",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 bg-[#f5b81c] rounded-full mt-2 flex-shrink-0 shadow-sm"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-br from-[#0a235c] via-[#06183b] to-[#040f28] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-16 text-[#f5b81c]">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Excellence",
                description:
                  "We strive for the highest standards in chess education and student development.",
              },
              {
                title: "Integrity",
                description:
                  "We maintain honesty, fairness, and ethical practices in all our interactions.",
              },
              {
                title: "Innovation",
                description:
                  "We continuously evolve our teaching methods to provide the best learning experience.",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border border-[#f5b81c]/30 text-white hover:bg-white/15 transition-all rounded-2xl"
              >
                <CardContent className="p-8 text-left">
                  <h3 className="text-2xl font-black mb-4 text-[#f5b81c]">{value.title}</h3>
                  <p className="text-base text-slate-200 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
