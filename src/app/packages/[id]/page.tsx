"use client";

import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Star, 
  Users, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  DollarSign, 
  Phone, 
  Mail, 
  User as UserIcon, 
  HelpCircle,
  ChevronDown
} from "lucide-react";
import { TourPackage, User } from "../../../lib/types";
import { getPackages, addBooking, addInquiry, getCurrentUser, logoutUser } from "../../../lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PackageDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [pkg, setPkg] = useState<TourPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Accordion state for itinerary days
  const [activeItineraryDay, setActiveItineraryDay] = useState<number | null>(0);
  
  // Widget tab state
  const [activeTab, setActiveTab] = useState<'book' | 'inquiry'>('book');

  // Booking Form State
  const [startDate, setStartDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  
  // Add-ons
  const [airportTransfer, setAirportTransfer] = useState(false);
  const [hotelUpgrade, setHotelUpgrade] = useState(false);
  
  // Inquiry Form State
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");

  // Success Popups
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  useEffect(() => {
    const list = getPackages();
    const found = list.find((p) => p.id === id);
    if (found) {
      setPkg(found);
    }
    
    // Pre-populate fields for logged-in user
    const checkUser = () => {
      const user = getCurrentUser();
      setCurrentUser(user);
      if (user) {
        setCustomerName(user.name);
        setCustomerEmail(user.email);
        setCustomerPhone(user.phone);
        setInquiryName(user.name);
        setInquiryEmail(user.email);
      } else {
        setCustomerName("");
        setCustomerEmail("");
        setCustomerPhone("");
        setInquiryName("");
        setInquiryEmail("");
      }
    };

    checkUser();
    
    window.addEventListener("voyanta_auth_change", checkUser);
    
    setLoading(false);
    return () => {
      window.removeEventListener("voyanta_auth_change", checkUser);
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen bg-[#030712]">
        <div className="w-10 h-10 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[70vh] bg-[#030712] px-6 text-center">
        <AlertCircle className="w-16 h-16 text-rose-500 mb-4 animate-bounce" />
        <h2 className="text-2xl font-black text-white mb-2">Tour Package Not Found</h2>
        <p className="text-sm text-slate-400 mb-8 max-w-xs font-light">
          The requested tour package does not exist or may have been removed.
        </p>
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:opacity-95 transition-all"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  // Live total calculations
  const baseCost = pkg.price * travelers;
  const transferCost = airportTransfer ? 50 : 0;
  const upgradeCost = hotelUpgrade ? 150 * travelers : 0;
  const totalAmount = baseCost + transferCost + upgradeCost;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !customerName || !customerEmail || !customerPhone) {
      alert("Please enter all required details.");
      return;
    }

    const user = getCurrentUser();
    addBooking({
      packageId: pkg.id,
      packageName: pkg.title,
      customerName,
      customerEmail,
      customerPhone,
      startDate,
      travelersCount: travelers,
      totalAmount,
      status: "pending",
      userId: user?.id
    });

    setBookingSuccess(true);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMessage) {
      alert("Please fill in all inquiry inputs.");
      return;
    }

    const user = getCurrentUser();
    addInquiry({
      packageId: pkg.id,
      packageName: pkg.title,
      customerName: inquiryName,
      customerEmail: inquiryEmail,
      message: inquiryMessage,
      status: "unread",
      userId: user?.id
    });

    setInquirySuccess(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-slate-100 font-sans relative overflow-hidden">
      
      {/* Background ambient glowing points */}
      <div className="absolute top-[10%] left-[20%] w-[300px] aspect-square rounded-full bg-indigo-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] aspect-square rounded-full bg-blue-500/5 blur-3xl -z-10" />

      {/* Glassmorphic Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-[#030712]/20 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-amber-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
              VOYANTA
            </span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/admin"
              className="text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
            >
              Control Panel
            </Link>
            {currentUser ? (
              <div className="flex items-center gap-4 border-l border-white/10 pl-6">
                <span className="text-[10px] font-black tracking-widest text-amber-400 uppercase bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
                  Hi, {currentUser.name.split(" ")[0]}
                </span>
                <button
                  onClick={() => logoutUser()}
                  className="text-xs font-bold tracking-widest text-rose-500 hover:text-rose-400 uppercase transition-colors"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4 border-l border-white/10 pl-6">
                <Link
                  href="/login"
                  className="text-xs font-bold tracking-widest text-slate-450 hover:text-white uppercase transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold tracking-wider uppercase transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-12 animate-slide-up relative z-10">
        
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-slate-450 hover:text-white uppercase mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collections
        </Link>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Info Column (Left) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Cover Image Banner */}
            <div className="relative h-[300px] md:h-[460px] w-full rounded-[32px] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)] border border-white/[0.06] bg-slate-900">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                className="object-cover"
                sizes="(max-w-7xl) 66vw, 100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-3">
                <span className="px-3.5 py-1.5 rounded-full text-[10px] font-black tracking-widest bg-amber-500 text-black shadow-lg shadow-amber-500/25 inline-block uppercase">
                  {pkg.category} Package
                </span>
                
                <h1 className="text-2xl md:text-4xl font-black tracking-tight text-white leading-tight">
                  {pkg.title}
                </h1>
                
                <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-bold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    {pkg.duration} Days / {pkg.duration - 1} Nights
                  </span>
                  <span className="text-white/10">•</span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    {pkg.locations.join(", ")}
                  </span>
                  <span className="text-white/10">•</span>
                  <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-md text-[10px] font-black uppercase text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {pkg.rating.toFixed(1)} ({pkg.reviewCount} Reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Overview Box */}
            <div className="bg-white/[0.02] backdrop-blur-xl rounded-[28px] p-6 md:p-8 border border-white/[0.06] shadow-sm space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-white">Overview</h2>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                {pkg.description}
              </p>
            </div>

            {/* Day-by-Day Timeline Itinerary */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-white">Itinerary Timeline</h2>
              
              <div className="relative pl-6 border-l border-white/10 space-y-6 ml-3">
                {pkg.itinerary.map((dayText, idx) => {
                  const isOpen = activeItineraryDay === idx;
                  return (
                    <div key={idx} className="relative">
                      {/* Timeline dot */}
                      <span className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 transition-all ${
                        isOpen 
                          ? "bg-amber-400 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
                          : "bg-[#030712] border-white/20"
                      }`} />
                      
                      <div className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden transition-all duration-200">
                        <button
                          onClick={() => setActiveItineraryDay(isOpen ? null : idx)}
                          className="w-full px-6 py-4.5 flex items-center justify-between text-left focus:outline-none"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-black text-amber-400 tracking-wider">DAY {idx + 1}</span>
                            <span className="text-sm font-bold text-slate-200">Itinerary Focus</span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 transition-transform duration-250 ${
                              isOpen ? "rotate-180 text-amber-400" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                            >
                              <div className="px-6 pb-6 pt-1 border-t border-white/[0.04]">
                                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                                  {dayText}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions and Exclusions side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Inclusions */}
              <div className="bg-emerald-500/[0.02] rounded-[24px] p-6 border border-emerald-500/10 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-450 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-450" />
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {pkg.inclusions.map((item, idx) => (
                    <li key={idx} className="text-xs text-slate-400 font-light flex gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-rose-500/[0.02] rounded-[24px] p-6 border border-rose-500/10 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-rose-455 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-455" />
                  What's Excluded
                </h3>
                <ul className="space-y-3">
                  {pkg.exclusions.map((item, idx) => (
                    <li key={idx} className="text-xs text-slate-400 font-light flex gap-2">
                      <span className="text-rose-500">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Widget (Right) */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl">
              
              {/* Widget Tabs */}
              <div className="flex border-b border-white/[0.06] mb-6">
                <button
                  onClick={() => {
                    setActiveTab('book');
                    setBookingSuccess(false);
                  }}
                  className={`flex-1 pb-3 text-xs font-bold tracking-wider uppercase text-center border-b-2 transition-all ${
                    activeTab === 'book'
                      ? "border-amber-500 text-amber-400"
                      : "border-transparent text-slate-500 hover:text-slate-450"
                  }`}
                >
                  Book Tour
                </button>
                
                <button
                  onClick={() => {
                    setActiveTab('inquiry');
                    setInquirySuccess(false);
                  }}
                  className={`flex-1 pb-3 text-xs font-bold tracking-wider uppercase text-center border-b-2 transition-all ${
                    activeTab === 'inquiry'
                      ? "border-amber-500 text-amber-400"
                      : "border-transparent text-slate-500 hover:text-slate-450"
                  }`}
                >
                  Inquire
                </button>
              </div>

              {/* BOOKING TAB FORM */}
              {activeTab === 'book' && (
                <div>
                  {bookingSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Booking Requested</h3>
                      <p className="text-xs text-slate-400 max-w-[240px] mx-auto font-light leading-relaxed">
                        Reservation request received. Our desk will contact you at <strong>{customerEmail}</strong> with formal invoices within 2 hours.
                      </p>
                      <button
                        onClick={() => {
                          setBookingSuccess(false);
                          setStartDate("");
                          setCustomerName("");
                          setCustomerEmail("");
                          setCustomerPhone("");
                          setAirportTransfer(false);
                          setHotelUpgrade(false);
                        }}
                        className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 text-xs font-bold rounded-xl transition-all"
                      >
                        Reset Booking Widget
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-5">
                      
                      {/* Price Banner */}
                      <div className="flex items-baseline justify-between p-4.5 rounded-2xl bg-[#030712]/50 border border-white/[0.04]">
                        <span className="text-xs font-bold text-slate-450 uppercase">Base Price</span>
                        <div className="text-right">
                          <span className="text-xl font-black text-amber-400">${pkg.price}</span>
                          <span className="text-[9px] text-slate-500 block font-light">per person</span>
                        </div>
                      </div>

                      {/* Travel Date */}
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Travel Date *
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                            <Calendar className="w-4 h-4" />
                          </span>
                          <input
                            type="date"
                            required
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>
                      </div>

                      {/* Traveler Count */}
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Number of Travelers *
                        </label>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setTravelers(Math.max(1, travelers - 1))}
                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center font-bold text-slate-350 transition-all focus:outline-none"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-bold text-xs text-white">
                            {travelers} {travelers === 1 ? "Traveler" : "Travelers"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setTravelers(travelers + 1)}
                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center font-bold text-slate-350 transition-all focus:outline-none"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Optional Addons */}
                      <div className="space-y-2.5 pt-2">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase">
                          Optional Upgrades
                        </span>
                        
                        {/* Option 1 */}
                        <label className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={airportTransfer}
                            onChange={(e) => setAirportTransfer(e.target.checked)}
                            className="mt-1 accent-amber-500"
                          />
                          <div className="text-[11px]">
                            <span className="font-bold text-slate-200 block">Private Helicopter/Limo Transfer</span>
                            <span className="text-slate-500 font-light block">+$50 flat fee</span>
                          </div>
                        </label>

                        {/* Option 2 */}
                        <label className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={hotelUpgrade}
                            onChange={(e) => setHotelUpgrade(e.target.checked)}
                            className="mt-1 accent-amber-500"
                          />
                          <div className="text-[11px]">
                            <span className="font-bold text-slate-200 block">5-Star Presidential Suite Upgrade</span>
                            <span className="text-slate-500 font-light block">+$150 / traveler</span>
                          </div>
                        </label>
                      </div>

                      {/* Contact fields */}
                      <div className="space-y-3 pt-2">
                        <span className="block text-[10px] font-bold text-slate-450 uppercase border-b border-white/[0.06] pb-1">
                          Contact Details
                        </span>
                        
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                            <UserIcon className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Full Name *"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>

                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                            <Mail className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="email"
                            required
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            placeholder="Email Address *"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>

                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                            <Phone className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="tel"
                            required
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder="Phone Number *"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                        </div>
                      </div>

                      {/* Total & Checkout button */}
                      <div className="pt-4 border-t border-white/[0.06] space-y-4">
                        <div className="flex items-center justify-between font-bold text-slate-300">
                          <span className="text-xs uppercase tracking-wider">Estimated Total</span>
                          <span className="text-2xl font-black text-amber-400">
                            ${totalAmount}
                          </span>
                        </div>
                        
                        <button
                          type="submit"
                          className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-indigo-600/10 transition-all flex items-center justify-center gap-1.5"
                        >
                          Submit Reservation
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* INQUIRIES TAB FORM */}
              {activeTab === 'inquiry' && (
                <div>
                  {inquirySuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="w-14 h-14 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto border border-indigo-500/20">
                        <HelpCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-bold text-white">Inquiry Forwarded</h3>
                      <p className="text-xs text-slate-400 max-w-[240px] mx-auto font-light leading-relaxed">
                        Your query has been sent to our travel experts. A response will be delivered to <strong>{inquiryEmail}</strong> within 12 hours.
                      </p>
                      <button
                        onClick={() => {
                          setInquirySuccess(false);
                          setInquiryName("");
                          setInquiryEmail("");
                          setInquiryMessage("");
                        }}
                        className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 text-xs font-bold rounded-xl transition-all"
                      >
                        Ask Another Question
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Your Message *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={inquiryMessage}
                          onChange={(e) => setInquiryMessage(e.target.value)}
                          placeholder="Ask us anything about custom guides, dietary preferences, or private transport modifications..."
                          className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-light leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
                      >
                        Send Inquiry
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#030712] border-t border-white/[0.06] text-slate-500 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-xl font-black tracking-widest text-white">
            VOYANTA
          </span>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">Explore</Link>
            <Link href="/admin" className="hover:text-white transition-colors">Control Panel</Link>
          </div>
          <span className="text-[10px] font-light text-slate-600">
            &copy; {new Date().getFullYear()} Voyanta Technologies. Crafted with Spatial UI design.
          </span>
        </div>
      </footer>
    </div>
  );
}
