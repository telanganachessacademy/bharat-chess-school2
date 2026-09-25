"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Camera, Trophy, Users, BookOpen, Grid3X3, List, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Clock, MapPin, ArrowRight, CheckCircle, Globe, Headphones, Monitor } from "lucide-react"
import { format } from "date-fns"

export default function OnlineCoachingPage() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedCoach, setSelectedCoach] = useState("")
  const [selectedPackage, setSelectedPackage] = useState("")

  const packages = [
    { name: "Single Session", price: "₹800", duration: "60 minutes", description: "Perfect for trying out online coaching or getting help with specific problems.", features: ["1-on-1 coaching", "Screen sharing", "Game analysis", "Homework assignment"], color: "from-blue-700 to-cyan-700", popular: false },
    { name: "Weekly Package", price: "₹2,800", duration: "4 sessions", description: "Consistent weekly coaching for steady improvement over a month.", features: ["4 sessions (1 per week)", "Progress tracking", "Custom study plan", "WhatsApp support"], color: "from-teal-700 to-emerald-700", popular: true },
    { name: "Intensive Monthly", price: "₹5,200", duration: "8 sessions", description: "Accelerated learning with twice-weekly sessions for rapid improvement.", features: ["8 sessions (2 per week)", "Tournament preparation", "Opening repertoire", "24/7 chat support"], color: "from-purple-700 to-pink-700", popular: false },
    { name: "Master Class", price: "₹9,600", duration: "12 sessions", description: "Comprehensive coaching program for serious players aiming for titles.", features: ["12 sessions (3 per week)", "GM-level analysis", "Psychological training", "Competition coaching"], color: "from-yellow-600 to-orange-600", popular: false },
  ]

  const coaches = [
    { name: "GM Rajesh Kumar", rating: "2650", price: "₹1000/hr", speciality: "Opening Theory" },
    { name: "WGM Priya Sharma", rating: "2450", price: "₹800/hr", speciality: "Tactical Training" },
    { name: "IM Arjun Reddy", rating: "2400", price: "₹700/hr", speciality: "Endgame Mastery" },
    { name: "FM Kavitha Nair", rating: "2300", price: "₹600/hr", speciality: "Youth Coaching" },
  ]

  const timeSlots = ["09:00 AM","10:00 AM","11:00 AM","02:00 PM","03:00 PM","04:00 PM","05:00 PM","06:00 PM","07:00 PM"]

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Hero Section */}
      <section className="pt-36 pb-20 px-4 bg-gradient-to-b from-[#0a235c] via-[#06183b] to-[#040f28] text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff671f] via-white to-[#046a38]" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#f5b81c]/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-[#f5b81c] text-[#0a235c] font-black tracking-wider px-5 py-2 text-xs border border-[#f5b81c]/40 uppercase shadow-md">
            GLOBAL VIRTUAL CLASSROOM
          </Badge>
          <h1 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight uppercase">
            LEARN CHESS <span className="text-[#f5b81c]">ONLINE</span>
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-200 font-medium">
            Get personalized coaching from expert instructors with interactive, flexible sessions at Bharat Chess School.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-16 text-center text-[#0a235c] uppercase">
            Why Choose Online Coaching?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[{icon:Globe,title:"Learn Anywhere",description:"Access world-class coaching from anywhere with internet."},
              {icon:Clock,title:"Flexible Timing",description:"Choose time slots that suit your schedule."},
              {icon:Monitor,title:"Interactive Tools",description:"Includes screen sharing and real-time analysis."},
              {icon:Headphones,title:"Personalized Attention",description:"One-on-one sessions tailored to your goals."}]
              .map((f,i) => (
                <Card key={i} className="text-center border border-slate-200 hover:border-[#f5b81c] transition-all hover:-translate-y-1 p-6 rounded-2xl shadow-sm bg-slate-50 group">
                  <div className="w-14 h-14 mb-4 mx-auto rounded-2xl bg-gradient-to-br from-[#0a235c] to-[#06183b] flex items-center justify-center border border-[#f5b81c]/40 group-hover:scale-110 transition-transform">
                    <f.icon className="w-7 h-7 text-[#f5b81c]" />
                  </div>
                  <h3 className="font-black text-lg mb-2 text-[#0a235c]">{f.title}</h3>
                  <p className="text-slate-600 text-sm font-medium">{f.description}</p>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-16 text-center text-[#0a235c] uppercase">
            Choose Your Package
          </h2>
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {packages.map((pkg,i) => (
              <Card key={i} className={`relative shadow-lg border rounded-3xl overflow-hidden bg-white ${pkg.popular ? "border-2 border-[#f5b81c] ring-2 ring-[#f5b81c]/30" : "border-slate-200"}`}>
                {pkg.popular && <div className="absolute top-0 right-0 bg-[#f5b81c] text-[#0a235c] px-4 py-1 rounded-bl-xl font-black text-xs uppercase tracking-wider">Most Popular</div>}
                <div className="h-2 bg-[#0a235c]"></div>
                <CardContent className="p-6">
                  <div className="text-center mb-6 pt-2">
                    <h3 className="text-xl font-black mb-2 text-[#0a235c]">{pkg.name}</h3>
                    <div className="text-3xl font-black text-[#0a235c] mb-1">{pkg.price}</div>
                    <div className="text-slate-500 font-bold text-xs uppercase tracking-wider">{pkg.duration}</div>
                  </div>
                  <p className="text-center mb-6 text-slate-600 text-xs sm:text-sm font-medium">{pkg.description}</p>
                  <div className="space-y-3 mb-6 border-t border-slate-100 pt-4">
                    {pkg.features.map((f,i) => (
                      <div key={i} className="flex items-center gap-2.5 text-slate-700 text-xs font-bold">
                        <CheckCircle className="w-4 h-4 text-[#046a38] flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-[#f5b81c] hover:bg-[#e5a910] text-[#0a235c] font-black text-xs uppercase tracking-wider h-11 rounded-xl shadow-md" onClick={() => setSelectedPackage(pkg.name)}>Select Package</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="py-20 px-4 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-16 text-center text-[#0a235c] uppercase">
            Book Your Session
          </h2>
          <Card className="shadow-xl border border-slate-200 rounded-3xl p-6 sm:p-10 bg-slate-50">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Full Name</Label>
                    <Input id="name" placeholder="Enter full name" className="h-11 rounded-xl bg-white border-slate-200" />
                  </div>
                  <div>
                    <Label htmlFor="email" className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter email" className="h-11 rounded-xl bg-white border-slate-200" />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Phone Number</Label>
                    <Input id="phone" placeholder="Enter phone" className="h-11 rounded-xl bg-white border-slate-200" />
                  </div>
                  <div>
                    <Label className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Select Coach</Label>
                    <Select value={selectedCoach} onValueChange={setSelectedCoach}>
                      <SelectTrigger className="w-full h-11 rounded-xl bg-white border-slate-200">
                        <SelectValue placeholder="Choose coach" />
                      </SelectTrigger>
                      <SelectContent>
                        {coaches.map((c,i) => (
                          <SelectItem key={i} value={c.name}>{c.name} ({c.rating}) - {c.price}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Package</Label>
                    <Select value={selectedPackage} onValueChange={setSelectedPackage}>
                      <SelectTrigger className="w-full h-11 rounded-xl bg-white border-slate-200">
                        <SelectValue placeholder="Choose package" />
                      </SelectTrigger>
                      <SelectContent>
                        {packages.map((p,i) => (
                          <SelectItem key={i} value={p.name}>{p.name} - {p.price}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button className="w-full justify-start h-11 rounded-xl bg-white border-slate-200 text-slate-700" variant="outline">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, 'PPP') : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent>
                        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Time Slot</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time,i) => (
                        <Button key={i} size="sm" variant="outline" className="bg-white hover:bg-amber-50 hover:text-[#0a235c] hover:border-[#f5b81c] font-bold text-xs h-9 rounded-lg">{time}</Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="level" className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Chess Level</Label>
                    <Select>
                      <SelectTrigger className="w-full h-11 rounded-xl bg-white border-slate-200">
                        <SelectValue placeholder="Choose your level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (0-1000)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (1000-1500)</SelectItem>
                        <SelectItem value="advanced">Advanced (1500-2000)</SelectItem>
                        <SelectItem value="expert">Expert (2000+)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="goals" className="block font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">Learning Goals</Label>
                    <Textarea placeholder="Your goals here" className="rounded-xl bg-white border-slate-200 min-h-[70px]" />
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Button size="lg" className="bg-[#0a235c] hover:bg-[#06183b] text-[#f5b81c] font-black uppercase tracking-wider text-xs px-12 h-12 rounded-xl shadow-lg">
                  Book Session <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-[#0a235c] via-[#06183b] to-[#040f28] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-16 text-white uppercase">Student Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{name:"Rahul Sharma",improvement:"800 → 1400 rating",testimonial:"Online coaching helped me improve rapidly. The flexibility was perfect for my schedule."},
              {name:"Anita Patel",improvement:"Beginner → State Champion",testimonial:"Started as a beginner and won the state championship within 2 years!"},
              {name:"Kiran Kumar",improvement:"1200 → 1800 rating",testimonial:"The personalized attention and analysis helped me reach new heights."}]
              .map((s,i) => (
                <Card key={i} className="bg-white/10 backdrop-blur-md border border-[#f5b81c]/30 rounded-3xl p-8 text-left">
                  <div className="w-14 h-14 rounded-2xl bg-[#f5b81c]/15 flex items-center justify-center mb-6 border border-[#f5b81c]/40">
                    <Star className="w-7 h-7 text-[#f5b81c]" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-1">{s.name}</h3>
                  <div className="text-[#f5b81c] font-bold text-xs uppercase tracking-wider mb-3">{s.improvement}</div>
                  <p className="text-slate-300 font-medium text-sm leading-relaxed">&ldquo;{s.testimonial}&rdquo;</p>
                </Card>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}
