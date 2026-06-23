"use client";

import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Trash2, 
  MapPin, 
  DollarSign, 
  Clock, 
  Camera,
  CheckCircle,
  X,
  AlertCircle
} from "lucide-react";
import { TourPackage } from "../../../../../lib/types";
import { getPackages, savePackage } from "../../../../../lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditPackage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);

  // Load state
  const [loading, setLoading] = useState(true);
  const [packageFound, setPackageFound] = useState(false);

  // Basic Details States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [duration, setDuration] = useState(0);
  const [locations, setLocations] = useState("");
  const [category, setCategory] = useState<TourPackage["category"]>("Cultural");
  const [featured, setFeatured] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [rating, setRating] = useState(5.0);
  const [reviewCount, setReviewCount] = useState(0);

  // Dynamic Lists States
  const [itinerary, setItinerary] = useState<string[]>([]);
  const [inclusions, setInclusions] = useState<string[]>([]);
  const [exclusions, setExclusions] = useState<string[]>([]);

  // Image Choices
  const imageOptions = [
    { label: "Tokyo & Mt Fuji", path: "/images/tokyo.png" },
    { label: "Paris & Eiffel", path: "/images/paris.png" },
    { label: "Serengeti Safari", path: "/images/safari.png" },
    { label: "Maldives Beach", path: "/images/maldives.png" },
    { label: "Swiss Alps", path: "/images/swiss_alps.png" }
  ];

  useEffect(() => {
    const list = getPackages();
    const found = list.find((p) => p.id === id);
    if (found) {
      setPackageFound(true);
      setTitle(found.title);
      setDescription(found.description);
      setPrice(found.price);
      setDuration(found.duration);
      setLocations(found.locations.join(", "));
      setCategory(found.category);
      setFeatured(found.featured);
      setSelectedImage(found.image);
      setRating(found.rating);
      setReviewCount(found.reviewCount);
      setItinerary(found.itinerary);
      setInclusions(found.inclusions);
      setExclusions(found.exclusions);
    }
    setLoading(false);
  }, [id]);

  // List Handlers
  const handleListChange = (
    index: number,
    value: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const updated = [...list];
    updated[index] = value;
    setList(updated);
  };

  const handleAddListItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setList([...list, ""]);
  };

  const handleRemoveListItem = (
    index: number,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (list.length > 1) {
      setList(list.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !locations) {
      alert("Please enter all required fields.");
      return;
    }

    const cleanLocations = locations
      .split(",")
      .map((loc) => loc.trim())
      .filter((loc) => loc.length > 0);

    const cleanItinerary = itinerary.map((day) => day.trim()).filter((day) => day.length > 0);
    const cleanInclusions = inclusions.map((item) => item.trim()).filter((item) => item.length > 0);
    const cleanExclusions = exclusions.map((item) => item.trim()).filter((item) => item.length > 0);

    if (cleanItinerary.length === 0) {
      alert("Please detail at least Day 1 for the itinerary.");
      return;
    }

    const updatedPkg: TourPackage = {
      id, // keep original ID
      title,
      description,
      price,
      duration,
      locations: cleanLocations,
      image: selectedImage,
      category,
      rating,
      reviewCount,
      featured,
      itinerary: cleanItinerary,
      inclusions: cleanInclusions,
      exclusions: cleanExclusions
    };

    savePackage(updatedPkg);
    router.push("/admin");
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen bg-[#030712]">
        <div className="w-10 h-10 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
      </div>
    );
  }

  if (!packageFound) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[70vh] bg-[#030712] px-6 text-center animate-slide-up">
        <AlertCircle className="w-16 h-16 text-rose-500 mb-4 animate-bounce" />
        <h2 className="text-2xl font-black text-white mb-2">Package Not Found</h2>
        <p className="text-sm text-slate-455 mb-8 max-w-xs font-light">
          The requested package cannot be retrieved. It may have been removed.
        </p>
        <Link
          href="/admin"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:opacity-95 transition-all"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-slate-105 font-sans relative overflow-hidden">
      
      {/* Background blurs */}
      <div className="absolute top-[10%] left-[20%] w-[350px] aspect-square rounded-full bg-blue-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] aspect-square rounded-full bg-indigo-500/5 blur-3xl -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-[#030712]/20 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-amber-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
            VOYANTA ADMIN
          </span>
          <Link
            href="/admin"
            className="text-xs font-bold tracking-widest text-slate-455 hover:text-white uppercase transition-colors"
          >
            Cancel Edits
          </Link>
        </div>
      </header>

      {/* Content Form */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-6 py-12 animate-slide-up relative z-10">
        
        {/* Back Link */}
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-slate-500 hover:text-white uppercase mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Admin Board
        </Link>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white mb-10">
          Modify Tour Package: <span className="text-amber-400">"{title}"</span>
        </h1>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-8 bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] rounded-[32px] p-6 md:p-10 shadow-2xl">
          
          {/* Section 1: Basic Specifications */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-white/[0.06] pb-2">
              1. Basic Specifications
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">
                  Tour Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Kyoto Cherry Blossoms & Historic Tea Walk"
                  className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 placeholder-slate-650 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TourPackage["category"])}
                  className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  <option value="Cultural" className="bg-slate-950 text-slate-300">Cultural</option>
                  <option value="Adventure" className="bg-slate-955 text-slate-300">Adventure</option>
                  <option value="Beach" className="bg-slate-955 text-slate-300">Beach</option>
                  <option value="Wildlife" className="bg-slate-955 text-slate-300">Wildlife</option>
                  <option value="Cruises" className="bg-slate-955 text-slate-300">Cruises</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">
                  Price ($ per traveler) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                    <DollarSign className="w-4 h-4" />
                  </span>
                  <input
                    type="number"
                    required
                    min={1}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">
                  Duration (Days) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                    <Clock className="w-4 h-4" />
                  </span>
                  <input
                    type="number"
                    required
                    min={1}
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Locations */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">
                  Locations Included (comma-separated) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-505 pointer-events-none">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={locations}
                    onChange={(e) => setLocations(e.target.value)}
                    placeholder="Tokyo, Kyoto, Nara"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Destination Graphics */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 border-b border-white/[0.06] pb-2 flex items-center gap-1.5">
              <Camera className="w-4 h-4" />
              2. Destination Graphic Asset
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {imageOptions.map((opt) => {
                const isSelected = selectedImage === opt.path;
                return (
                  <button
                    key={opt.path}
                    type="button"
                    onClick={() => setSelectedImage(opt.path)}
                    className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all text-left ${
                      isSelected 
                        ? "border-amber-500 scale-[1.03] shadow-lg shadow-amber-500/10" 
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={opt.path}
                      alt={opt.label}
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-2.5">
                      <span className="text-[9px] font-bold text-white leading-tight line-clamp-1">{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">
              Package Presentation Details *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail what makes this itinerary unique, its properties, or luxury accents..."
              className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/60 text-slate-100 placeholder-slate-600 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-light leading-relaxed"
            />
          </div>

          {/* Featured toggler */}
          <label className="flex items-center gap-3.5 p-4.5 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="accent-amber-500 w-4 h-4"
            />
            <div className="text-xs">
              <span className="font-bold text-slate-200 block">Flag as Featured Showcase package</span>
              <span className="text-slate-500 font-light block">Featured packages appear in the 3D rotating carousel of the Customer Site.</span>
            </div>
          </label>

          {/* Itinerary Accordion builder */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                3. Day-by-Day Itinerary Builder
              </h3>
              <button
                type="button"
                onClick={() => handleAddListItem(itinerary, setItinerary)}
                className="px-3.5 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg text-[9px] font-bold tracking-widest uppercase transition-all"
              >
                + Add Day
              </button>
            </div>

            <div className="space-y-4">
              {itinerary.map((dayText, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <span className="mt-3.5 w-12 text-[10px] font-bold text-slate-500 text-right uppercase">Day {idx + 1}:</span>
                  <div className="flex-grow">
                    <textarea
                      required
                      rows={2}
                      value={dayText}
                      onChange={(e) => handleListChange(idx, e.target.value, itinerary, setItinerary)}
                      placeholder={`Detail locations, hotels, and sights scheduled for Day ${idx + 1}`}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-light leading-relaxed"
                    />
                  </div>
                  {itinerary.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveListItem(idx, itinerary, setItinerary)}
                      className="mt-2 text-rose-500 hover:text-rose-600 p-1.5"
                      title="Remove Day"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Inclusions and Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Inclusions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-450">Inclusions</span>
                <button
                  type="button"
                  onClick={() => handleAddListItem(inclusions, setInclusions)}
                  className="px-3 py-1.5 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400 rounded-lg text-[9px] font-bold uppercase tracking-widest transition-all"
                >
                  + Add Inclusion
                </button>
              </div>
              <div className="space-y-3.5">
                {inclusions.map((item, idx) => (
                  <div key={idx} className="flex gap-2.5 items-center">
                    <input
                      type="text"
                      required
                      value={item}
                      onChange={(e) => handleListChange(idx, e.target.value, inclusions, setInclusions)}
                      placeholder="e.g. 5-star Villa accommodation"
                      className="flex-grow px-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    {inclusions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveListItem(idx, inclusions, setInclusions)}
                        className="text-rose-500 hover:text-rose-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Exclusions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-455">Exclusions</span>
                <button
                  type="button"
                  onClick={() => handleAddListItem(exclusions, setExclusions)}
                  className="px-3 py-1.5 bg-rose-500/5 hover:bg-rose-500/10 text-rose-450 rounded-lg text-[9px] font-bold uppercase tracking-widest transition-all"
                >
                  + Add Exclusion
                </button>
              </div>
              <div className="space-y-3.5">
                {exclusions.map((item, idx) => (
                  <div key={idx} className="flex gap-2.5 items-center">
                    <input
                      type="text"
                      required
                      value={item}
                      onChange={(e) => handleListChange(idx, e.target.value, exclusions, setExclusions)}
                      placeholder="e.g. Flight tickets"
                      className="flex-grow px-4 py-2.5 rounded-xl border border-white/5 bg-[#030712]/50 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    {exclusions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveListItem(idx, exclusions, setExclusions)}
                        className="text-rose-500 hover:text-rose-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-8 border-t border-white/[0.06] flex items-center justify-end gap-4">
            <Link
              href="/admin"
              className="px-6 py-3 rounded-xl border border-white/10 text-slate-350 hover:bg-white/5 text-xs font-bold uppercase tracking-wider transition-all"
            >
              Discard Edits
            </Link>
            
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-indigo-650/15"
            >
              Save Package
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
