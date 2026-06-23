"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Users, 
  Sparkles, 
  ArrowRight,
  Search,
  CheckCircle,
  HelpCircle,
  Menu,
  X
} from "lucide-react";
import { TourPackage, User } from "../lib/types";
import { getPackages, getCurrentUser, logoutUser } from "../lib/data";
import Globe3D from "../components/Globe3D";
import Carousel3D from "../components/Carousel3D";
import StarsBackground from "../components/StarsBackground";


export default function Home() {
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [budget, setBudget] = useState<number>(4000);
  const [duration, setDuration] = useState<number>(10);
  const [travelers, setTravelers] = useState<number>(2);
  const [travelType, setTravelType] = useState<string>("All");
  const [departureDate, setDepartureDate] = useState("");
  
  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // AI Agent Assistant state
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiPlanning, setAiPlanning] = useState(false);

  useEffect(() => {
    setPackages(getPackages());
    
    // Auth status checking
    setCurrentUser(getCurrentUser());
    const handleAuthChange = () => {
      setCurrentUser(getCurrentUser());
    };
    window.addEventListener("voyanta_auth_change", handleAuthChange);
    return () => {
      window.removeEventListener("voyanta_auth_change", handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    logoutUser();
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAiPlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setAiPlanning(true);
    setAiResponse(null);

    // Simulated luxury AI itinerary recommendation
    setTimeout(() => {
      const match = packages.find(p => 
        p.title.toLowerCase().includes(aiPrompt.toLowerCase()) || 
        p.description.toLowerCase().includes(aiPrompt.toLowerCase()) ||
        p.locations.some(loc => loc.toLowerCase().includes(aiPrompt.toLowerCase()))
      );

      if (match) {
        setAiResponse(`### 🤖 Voyanta AI Recommendation Found! \n\nI recommend your perfect match: **${match.title}** (${match.duration} Days) for **$${match.price}**.\n\n**Why it matches your profile:**\n- Custom ${match.category} theme featuring private guides.\n- Highlights cover visits to: ${match.locations.join(", ")}.\n- Fully covers inclusions like luxury stays, breakfasts, and transfers.\n\nWould you like me to reserve a slot? Or adjust your budget?`);
      } else {
        setAiResponse(`### 🤖 Custom AI Package Formulated! \n\nI have generated a bespoke itinerary matching your prompt **"${aiPrompt}"**:\n\n**Proposed Bespoke Itinerary:**\n- **Duration:** 6 Days\n- **Route:** Tailored sightseeing and exclusive culinary walks.\n- **Hotel Rating:** Premium boutique stays (5-star guaranteed).\n- **Estimate:** $1,850 per person.\n\n*Note: Our sales desk will coordinate custom guides and bookings immediately upon reservation request.*`);
      }
      setAiPlanning(false);
    }, 1500);
  };

  // Main catalog search filters
  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch =
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.locations.some((loc) => loc.toLowerCase().includes(searchQuery.toLowerCase())) ||
      pkg.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = travelType === "All" || pkg.category === travelType;
    const matchesPrice = pkg.price <= budget;
    const matchesDuration = pkg.duration <= duration;

    return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
  });

  const categories = ["All", "Adventure", "Beach", "Cultural", "Wildlife"];

  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-slate-100 font-sans relative overflow-x-hidden">
      {/* 3D Nebula background */}
      <StarsBackground />

      {/* Glassmorphic Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-[#030712]/20 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-amber-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              VOYANTA
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => handleScrollToSection("showcase")} 
              className="text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
            >
              3D Showcase
            </button>
            <button 
              onClick={() => handleScrollToSection("catalog")} 
              className="text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
            >
              Collections
            </button>
            <button 
              onClick={() => setAiModalOpen(true)} 
              className="text-xs font-bold tracking-widest text-amber-400 hover:text-amber-300 uppercase transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Plan With AI
            </button>
            <Link
              href="/admin"
              className="text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
            >
              Control Panel
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setAiModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-blue-600/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Travel
            </button>

            {currentUser ? (
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
                  Hi, {currentUser.name.split(" ")[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs font-bold tracking-widest text-rose-500 hover:text-rose-400 uppercase transition-colors"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  href="/login"
                  className="text-xs font-bold tracking-widest text-slate-450 hover:text-white uppercase transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold tracking-wider uppercase transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* IMMERSIVE HERO SECTION */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-16 px-6 overflow-hidden">
        {/* Apple Vision Pro subtle circle grids */}
        <div className="absolute top-[20%] left-[10%] w-[350px] aspect-square rounded-full border border-blue-500/10 -z-10 animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-[450px] aspect-square rounded-full border border-indigo-500/10 -z-10" />

        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content Column (Left) */}
          <div className="lg:col-span-7 space-y-8 text-left z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest text-amber-400 bg-amber-500/5 border border-amber-500/15 uppercase">
                <Sparkles className="w-3 h-3 text-amber-400" />
                Apple Vision Pro UI Level
              </span>
              
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-white">
                Experience Travel in <br />
                <span className="bg-gradient-to-r from-amber-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Spatial Luxury
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-400 max-w-xl font-light leading-relaxed">
                Step into a new dimension of vacation curation. Our interactive 3D portal connects travelers to curated retreats with absolute logistical clarity.
              </p>
            </motion.div>

            {/* AI Center Search Bar Widget */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-5.5 rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/[0.08] shadow-[0_30px_70px_rgba(0,0,0,0.7)] space-y-4 max-w-xl"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-350">
                <Search className="w-4 h-4 text-blue-500" />
                <span>Custom Travel Query Planner</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {/* Destination Search */}
                <div className="col-span-2 relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Destination (e.g. Bali, Paris, Kashmir...)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Travel Type Category */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Travel Type</label>
                  <select
                    value={travelType}
                    onChange={(e) => setTravelType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-slate-950 text-slate-300">{c}</option>
                    ))}
                  </select>
                </div>

                {/* Departure Date */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Departure Date</label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Budget Slider */}
                <div>
                  <label className="flex items-center justify-between text-[10px] font-bold text-slate-450 uppercase mb-1">
                    <span>Max Budget</span>
                    <span className="text-amber-400 font-bold">${budget}</span>
                  </label>
                  <input
                    type="range"
                    min="800"
                    max="4000"
                    step="100"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-blue-500 h-1 bg-white/5 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Duration Slider */}
                <div>
                  <label className="flex items-center justify-between text-[10px] font-bold text-slate-450 uppercase mb-1">
                    <span>Max Duration</span>
                    <span className="text-blue-400 font-bold">{duration} Days</span>
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="10"
                    step="1"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full accent-blue-500 h-1 bg-white/5 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => handleScrollToSection("catalog")}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold tracking-wide uppercase transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-1.5"
                >
                  Explore Packages
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                
                <button
                  type="button"
                  onClick={() => setAiModalOpen(true)}
                  className="py-3 px-4 rounded-xl border border-amber-500/25 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10 text-xs font-bold tracking-wide uppercase transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Plan with AI
                </button>
              </div>
            </motion.div>
          </div>

          {/* 3D Globe Column (Right) */}
          <div className="lg:col-span-5 flex items-center justify-center relative z-10">
            {/* Visual Glass Ring surrounding Globe */}
            <div className="absolute inset-0 scale-[1.08] border border-white/[0.04] rounded-full pointer-events-none" />
            <Globe3D />
          </div>
        </div>
      </section>

      {/* 3D DESTINATION SHOWCASE SECTION */}
      <section id="showcase" className="relative py-24 border-t border-white/[0.06] bg-[#030712]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest text-indigo-400 bg-indigo-500/5 border border-indigo-500/15 uppercase">
              Interact in 3D
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-black tracking-tight text-white leading-none">
              3D Destination Showcase
            </h2>
            <p className="mt-4 text-sm text-slate-400 font-light leading-relaxed">
              Swipe or slide to rotate through our custom portfolio of luxury packages with unique spatial perspective.
            </p>
          </div>

          {/* Carousel component */}
          <Carousel3D />
        </div>
      </section>

      {/* ALL PACKAGES CATALOG GRID */}
      <section id="catalog" className="relative py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest text-blue-400 bg-blue-500/5 border border-blue-500/15 uppercase">
                Voyanta Collection
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white leading-none">
                Bespoke Tour Portfolios
              </h2>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-450 font-semibold tracking-wide uppercase">
                Viewing {filteredPackages.length} Destinations
              </span>
            </div>
          </div>

          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPackages.map((pkg, idx) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group relative rounded-[24px] bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] hover:border-amber-500/25 shadow-sm overflow-hidden flex flex-col hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
                >
                  {/* Card Image Header */}
                  <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      sizes="(max-w-7xl) 33vw, 100vw"
                    />
                    
                    {/* Top Overlay Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-black/60 backdrop-blur-md border border-white/10 text-slate-200">
                        {pkg.category}
                      </span>
                    </div>

                    {pkg.featured && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-2.5 py-1 rounded-full text-[9px] font-black tracking-wider uppercase bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/20">
                          Gold Tier
                        </span>
                      </div>
                    )}

                    {/* Bottom overlay details */}
                    <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/5 px-2.5 py-1 rounded-lg text-slate-200 text-xs font-semibold">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-amber-400">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                      </svg>
                      <span>{pkg.rating.toFixed(1)}</span>
                      <span className="text-slate-400 font-normal">({pkg.reviewCount})</span>
                    </div>
                  </div>

                  {/* Card Content body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-blue-450 mb-2">
                      <span>{pkg.duration} Days</span>
                      <span className="text-white/10">•</span>
                      <span>{pkg.locations.length} Locations</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2.5 line-clamp-1">
                      {pkg.title}
                    </h3>
                    
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-6 font-light">
                      {pkg.description}
                    </p>

                    <div className="mt-auto pt-5 border-t border-white/[0.06] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block mb-0.5 font-light">Starting At</span>
                        <span className="text-xl font-black text-white">
                          ${pkg.price}
                        </span>
                        <span className="text-[10px] text-slate-500 font-light ml-1">/ person</span>
                      </div>
                      
                      <Link
                        href={`/packages/${pkg.id}`}
                        className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500 hover:bg-blue-600/10 text-slate-200 hover:text-blue-400 text-xs font-bold transition-all flex items-center gap-1.5"
                      >
                        Explore Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-[28px] border border-dashed border-white/10 bg-slate-900/20">
              <Compass className="w-12 h-12 text-slate-650 mx-auto mb-4.5 animate-spin" style={{ animationDuration: "12s" }} />
              <h3 className="text-base font-bold text-slate-300 mb-1">No collections match your criteria</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-light leading-relaxed">
                Try widening your budget filter, increasing the max duration, or adjusting the travel categories.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE VOYANTA EXPERIENCE */}
      <section className="bg-slate-900/25 border-y border-white/[0.06] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest text-indigo-400 bg-indigo-500/5 border border-indigo-500/15 uppercase">
              Exclusive Value
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white leading-none">
              The Voyanta Experience
            </h2>
            <p className="mt-4 text-sm text-slate-400 font-light leading-relaxed">
              We focus on spatial perfection, ensuring every hotel stay, transfer, and private itinerary is seamlessly organized.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all">
              <div className="w-11 h-11 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-center text-blue-400 mb-5">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">5-Star Stays Guaranteed</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Every reservation upgrades you directly to handpicked luxury suites and private pool villas vetted for complete comfort.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all">
              <div className="w-11 h-11 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400 mb-5">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">Expert Private Concierge</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Licensed local scholar-guides escort you through historic routes, ensuring cultural richness and zero line wait times.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all">
              <div className="w-11 h-11 rounded-xl bg-pink-500/5 border border-pink-500/10 flex items-center justify-center text-pink-400 mb-5">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">AI-Driven Customization</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Use our integrated AI assistant to dynamically scale your itineraries, re-estimate costs, and create custom flight setups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#030712] border-t border-white/[0.06] text-slate-500 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-xl font-black tracking-widest text-white">
            VOYANTA
          </span>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
            <button onClick={() => handleScrollToSection("showcase")} className="hover:text-white transition-colors">3D Showcase</button>
            <button onClick={() => handleScrollToSection("catalog")} className="hover:text-white transition-colors">Collections</button>
            <Link href="/admin" className="hover:text-white transition-colors">Admin Area</Link>
          </div>
          <span className="text-[10px] font-light text-slate-600">
            &copy; {new Date().getFullYear()} Voyanta Technologies. Crafted with Spatial UI design.
          </span>
        </div>
      </footer>

      {/* AI PLANNER MODAL */}
      <AnimatePresence>
        {aiModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAiModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg rounded-3xl bg-[#0b0f19]/90 border border-white/10 p-6 md:p-8 shadow-2xl z-10 glass overflow-hidden"
            >
              {/* Top ambient glow */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: "3s" }} />
                  <h3 className="text-lg font-black tracking-wide text-white">Voyanta Copilot AI</h3>
                </div>
                <button
                  onClick={() => setAiModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white bg-white/5 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {aiResponse ? (
                <div className="space-y-6">
                  <div className="p-5.5 rounded-2xl bg-white/[0.02] border border-white/5 max-h-72 overflow-y-auto text-xs text-slate-300 font-light leading-relaxed whitespace-pre-line">
                    {aiResponse}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setAiResponse(null)}
                      className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs font-bold uppercase rounded-xl transition-all"
                    >
                      Search Again
                    </button>
                    <button
                      onClick={() => setAiModalOpen(false)}
                      className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold uppercase rounded-xl transition-all"
                    >
                      Book Recommendation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAiPlanSubmit} className="space-y-4">
                  <p className="text-xs text-slate-455 font-light leading-relaxed">
                    Enter details about your dream vacation (destination theme, group structure, or general vibes). Our travel neural-net will parse listings and build a custom package.
                  </p>
                  
                  <textarea
                    required
                    rows={4}
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="e.g. A 5-day honeymoon in the Maldives with private dining, or an adventure trip in Switzerland to see the mountains..."
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/60 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-light leading-relaxed"
                  />

                  <button
                    type="submit"
                    disabled={aiPlanning}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {aiPlanning ? (
                      <>
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Analyzing Catalog Database...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        Formulate Custom Itinerary
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
