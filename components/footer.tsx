"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Globe,
  Building2,
  Sparkles,
} from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/telanganachessacademy", label: "Facebook", bgColor: "hover:bg-[#1877F2]" },
    { icon: Twitter, href: "#", label: "Twitter", bgColor: "hover:bg-[#1DA1F2]" },
    { icon: Instagram, href: "#", label: "Instagram", bgColor: "hover:bg-[#E4405F]" },
    { icon: Youtube, href: "#", label: "YouTube", bgColor: "hover:bg-[#FF0000]" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Courses", href: "/courses" },
    { name: "Meet Coaches", href: "/coaches" },
    { name: "Tournament Events", href: "https://www.telanganachessacademy.com/events" },
    { name: "Photo Gallery", href: "/gallery" },
    { name: "Chess Blogs", href: "/blogs" },
    { name: "Contact & Admissions", href: "/contact" },
  ];

  const networkGroups = [
    {
      title: "Telangana Network",
      tagline: "State & Regional Initiatives",
      items: [
        { name: "Telangana Chess Academy", url: "https://www.telanganachessacademy.com", displayUrl: "www.telanganachessacademy.com" },
        { name: "Telangana Chess Institute", url: "https://www.telanganachessinstitute.com", displayUrl: "www.telanganachessinstitute.com" },
        { name: "Telangana Chess School", url: "https://www.telanganachess.com", displayUrl: "www.telanganachess.com" },
        { name: "Telangana Chess School", url: "https://www.telanganachessschool.com", displayUrl: "www.telanganachessschool.com" },
        { name: "Telangana Chess Foundation", url: "https://www.telanganachessfoundation.com", displayUrl: "www.telanganachessfoundation.com" },
        { name: "Telangana Sports Academy", url: "https://www.telanganasportsacademy.com", displayUrl: "www.telanganasportsacademy.com" },
        { name: "Telangana Chess Centre", url: "https://www.telanganachesscentre.com", displayUrl: "www.telanganachesscentre.com" },
      ],
    },
    {
      title: "Bharat Network",
      tagline: "National Chess Excellence",
      items: [
        { name: "Bharat Chess Academy", url: "https://www.bharatchessacademy.com", displayUrl: "www.bharatchessacademy.com" },
        { name: "Bharat Chess School", url: "https://www.bharatchess.com", displayUrl: "www.bharatchess.com" },
        { name: "Bharat Chess School", url: "https://www.bharatchessschool.com", displayUrl: "www.bharatchessschool.com" },
        { name: "Bharat Chess Institute", url: "https://www.bharatchessinstitute.com", displayUrl: "www.bharatchessinstitute.com" },
        { name: "Bharat Sports Academy", url: "https://www.bharatsportsacademy.com", displayUrl: "www.bharatsportsacademy.com" },
      ],
    },
    {
      title: "Hyderabad Network",
      tagline: "Metro Chess Community",
      items: [
        { name: "Hyderabad Chess Institute", url: "https://www.hyderabadchessinstitute.com", displayUrl: "www.hyderabadchessinstitute.com" },
        { name: "Hyderabad Chess Club", url: "https://www.hyderabadchessclub.com", displayUrl: "www.hyderabadchessclub.com" },
      ],
    },
  ];

  return (
    <footer className="bg-[#040f26] text-slate-300 font-sans relative overflow-hidden border-t border-[#0d2350]">
      
      {/* Decorative Tricolor & Gold Top Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#ff671f] via-[#f5b81c] to-[#046a38]"></div>

      {/* Aesthetic Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[450px] h-[450px] bg-blue-900/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-10 relative z-10">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white border-2 border-amber-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src="/logo.png"
                  alt="Bharat Chess School"
                  width={48}
                  height={48}
                  className="object-contain w-full h-full rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-white tracking-tight leading-tight">
                  BHARAT <span className="text-amber-400">CHESS</span> <span className="text-white">SCHOOL</span>
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  FIDE Certified School
                </span>
              </div>
            </Link>
            
            <p className="text-slate-400 font-medium text-sm leading-relaxed max-w-sm">
              The premier institution for strategic excellence and Grandmaster preparation. We empower minds by blending classical theory with modern engine tactics.
            </p>

            {/* Social Buttons */}
            <div className="flex gap-2.5 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 group ${social.bgColor} hover:text-white hover:-translate-y-1`}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-black text-white text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span>Explore Portal</span>
              <span className="h-0.5 w-6 bg-amber-400 rounded-full" />
            </h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-xs sm:text-sm font-semibold text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <ChevronRight className="w-3 h-3 mr-1 text-slate-600 group-hover:text-amber-400 transition-transform group-hover:translate-x-0.5" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-black text-white text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span>Official Contacts</span>
              <span className="h-0.5 w-6 bg-amber-400 rounded-full" />
            </h4>
            
            <div className="grid sm:grid-cols-2 gap-3.5">
              <a 
                href="tel:+919864646481" 
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-400/50 transition-all group"
              >
                <div className="w-10 h-10 bg-emerald-950/80 border border-emerald-800/60 rounded-xl flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">Direct Call & WhatsApp</span>
                  <span className="text-xs sm:text-sm font-black text-white truncate block">+91 9864646481</span>
                </div>
              </a>

              <a 
                href="mailto:bharatchessschool@gmail.com" 
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-400/50 transition-all group"
              >
                <div className="w-10 h-10 bg-blue-950/80 border border-blue-800/60 rounded-xl flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">Official Email</span>
                  <span className="text-xs sm:text-sm font-black text-white truncate block">bharatchessschool@gmail.com</span>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800">
              <div className="w-10 h-10 bg-amber-950/80 border border-amber-800/60 rounded-xl flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block">School Headquarter</span>
                <span className="text-xs sm:text-sm font-bold text-white block">Kothapet, Hyderabad, Telangana 500035</span>
              </div>
            </div>
          </div>

        </div>

        {/* Institutional Network Section */}
        <div className="mt-14 pt-10 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  Our Institutional & Academy Network
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                </h3>
                <p className="text-xs text-slate-400">Affiliated centers, academies, and foundational training networks</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] font-semibold text-slate-400 self-start sm:self-auto">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>Statewide & National Network</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {networkGroups.map((group, groupIdx) => (
              <div 
                key={groupIdx} 
                className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-5 hover:border-amber-400/30 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between border-b border-slate-800/70 pb-3 mb-4">
                  <div>
                    <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest">
                      {group.title}
                    </h4>
                    <span className="text-[10px] font-medium text-slate-500">{group.tagline}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {group.items.length} Centers
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {group.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/item flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/60 hover:border-amber-400/40 transition-all text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 group-hover/item:scale-125 transition-transform" />
                            <div className="truncate">
                              <span className="font-bold text-slate-200 group-hover/item:text-amber-300 transition-colors block truncate">
                                {item.name}
                              </span>
                              {item.displayUrl && (
                                <span className="text-[10px] text-slate-500 group-hover/item:text-slate-400 transition-colors block truncate font-mono">
                                  {item.displayUrl}
                                </span>
                              )}
                            </div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover/item:text-amber-400 shrink-0 transition-transform group-hover/item:translate-x-0.5" />
                        </a>
                      ) : (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/40 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0" />
                          <span className="font-semibold text-slate-300 truncate">
                            {item.name}
                          </span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-900 mt-14 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-slate-500 text-xs font-semibold">
              © {new Date().getFullYear()} <span className="text-white font-bold">Bharat Chess School</span>. All rights reserved. Empowering strategic minds.
            </p>
            
            <div className="flex items-center gap-6">
              <Link href="/terms" className="text-xs font-semibold text-slate-500 hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/contact" className="text-xs font-semibold text-slate-500 hover:text-white transition-colors">
                Support
              </Link>
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 rounded-lg border border-slate-800 text-[10px] font-bold text-amber-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified School</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}