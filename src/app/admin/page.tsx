"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Trash2, 
  Edit3, 
  DollarSign, 
  Users, 
  MapPin, 
  MessageSquare, 
  TrendingUp, 
  Layers, 
  Home as HomeIcon,
  RefreshCw,
  Check,
  X as XIcon,
  Star
} from "lucide-react";
import { TourPackage, Booking, Inquiry } from "../../lib/types";
import {
  getPackages,
  deletePackage,
  getBookings,
  updateBookingStatus,
  getInquiries,
  updateInquiryStatus,
  logoutAdmin
} from "../../lib/data";

export default function AdminDashboard() {
  const router = useRouter();
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Tab state: 'packages' | 'bookings' | 'inquiries'
  const [activeTab, setActiveTab] = useState<'packages' | 'bookings' | 'inquiries'>('packages');

  useEffect(() => {
    setPackages(getPackages());
    setBookings(getBookings());
    setInquiries(getInquiries());
    setLoading(false);
  }, []);

  const refreshData = () => {
    setPackages(getPackages());
    setBookings(getBookings());
    setInquiries(getInquiries());
  };

  const handleDeletePackage = (id: string) => {
    if (confirm("Are you sure you want to delete this tour package? This action cannot be undone.")) {
      deletePackage(id);
      refreshData();
    }
  };

  const handleApproveBooking = (id: string) => {
    updateBookingStatus(id, "approved");
    refreshData();
  };

  const handleCancelBooking = (id: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      updateBookingStatus(id, "cancelled");
      refreshData();
    }
  };

  const handleToggleInquiryStatus = (id: string, currentStatus: 'unread' | 'replied') => {
    const nextStatus = currentStatus === 'unread' ? 'replied' : 'unread';
    updateInquiryStatus(id, nextStatus);
    refreshData();
  };

  // Finance and counts calculations
  const totalRevenue = bookings
    .filter((b) => b.status === "approved")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const pendingBookingsCount = bookings.filter((b) => b.status === "pending").length;
  const unreadInquiriesCount = inquiries.filter((i) => i.status === "unread").length;

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen bg-[#030712]">
        <div className="w-10 h-10 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-slate-100 font-sans relative overflow-hidden">
      
      {/* Background radial blurs */}
      <div className="absolute top-[5%] left-[10%] w-[350px] aspect-square rounded-full bg-blue-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] aspect-square rounded-full bg-indigo-500/5 blur-3xl -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-[#030712]/20 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-widest bg-gradient-to-r from-amber-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
              VOYANTA
            </span>
            <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-450 border border-amber-500/20 text-[9px] font-black uppercase tracking-wider">
              Control Panel
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
            >
              <HomeIcon className="w-4 h-4" />
              Customer Portal
            </Link>
            
            <button
              onClick={() => {
                logoutAdmin();
                router.push("/admin/login");
              }}
              className="px-3.5 py-1.5 rounded-lg border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 text-amber-400 text-xs font-bold tracking-widest uppercase transition-all"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Content Body */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-12 animate-slide-up relative z-10">
        
        {/* Page Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              Operations Control
            </h1>
            <p className="mt-1.5 text-xs text-slate-450 font-light">
              Review analytical dashboards, approve client bookings, resolve inquiries, and update tour collections.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={refreshData}
              className="px-4.5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh Console
            </button>
          </div>
        </div>

        {/* Analytics Card deck */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Revenue */}
          <div className="bg-white/[0.02] backdrop-blur-xl rounded-3xl p-6 border border-white/[0.06] shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider mb-2">Approved Revenue</span>
              <span className="text-2xl font-black text-white">${totalRevenue.toLocaleString()}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>

          {/* Bookings */}
          <div className="bg-white/[0.02] backdrop-blur-xl rounded-3xl p-6 border border-white/[0.06] shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider mb-2">Total Bookings</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white">{bookings.length}</span>
                {pendingBookingsCount > 0 && (
                  <span className="text-[9px] font-bold text-amber-450 uppercase animate-pulse">({pendingBookingsCount} pending)</span>
                )}
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 text-indigo-450 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>

          {/* Active Packages */}
          <div className="bg-white/[0.02] backdrop-blur-xl rounded-3xl p-6 border border-white/[0.06] shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider mb-2">Active Packages</span>
              <span className="text-2xl font-black text-white">{packages.length}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/5 border border-blue-500/10 text-blue-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>

          {/* Unread Inquiries */}
          <div className="bg-white/[0.02] backdrop-blur-xl rounded-3xl p-6 border border-white/[0.06] shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider mb-2">Unread Inquiries</span>
              <span className="text-2xl font-black text-white">{unreadInquiriesCount}</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-pink-500/5 border border-pink-500/10 text-pink-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/[0.06] mb-8">
          <button
            onClick={() => setActiveTab('packages')}
            className={`pb-4 px-6 text-xs font-bold tracking-wider uppercase border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'packages'
                ? "border-amber-500 text-amber-400"
                : "border-transparent text-slate-500 hover:text-slate-400"
            }`}
          >
            Tour Collections ({packages.length})
          </button>
          
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-4 px-6 text-xs font-bold tracking-wider uppercase border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'bookings'
                ? "border-amber-500 text-amber-400"
                : "border-transparent text-slate-500 hover:text-slate-400"
            }`}
          >
            Reservations ({bookings.length})
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`pb-4 px-6 text-xs font-bold tracking-wider uppercase border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'inquiries'
                ? "border-amber-500 text-amber-400"
                : "border-transparent text-slate-500 hover:text-slate-400"
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Tab Body */}

        {/* 1. TOUR PACKAGES CRUD */}
        {activeTab === 'packages' && (
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Catalog Packages</h3>
              
              <Link
                href="/admin/packages/new"
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-600/15 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Create Tour
              </Link>
            </div>

            {packages.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="pb-3.5 pl-2">Tour Package</th>
                      <th className="pb-3.5">Category</th>
                      <th className="pb-3.5">Duration</th>
                      <th className="pb-3.5">Price</th>
                      <th className="pb-3.5">Homepage</th>
                      <th className="pb-3.5 text-right pr-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04] text-xs font-semibold text-slate-300">
                    {packages.map((pkg) => (
                      <tr key={pkg.id} className="hover:bg-white/[0.01]">
                        <td className="py-4 pl-2 flex items-center gap-3.5 min-w-[280px]">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-900 flex-shrink-0">
                            <Image
                              src={pkg.image}
                              alt={pkg.title}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div>
                            <span className="font-bold text-white block line-clamp-1">{pkg.title}</span>
                            <span className="text-[10px] text-slate-500 font-light block">{pkg.locations.join(", ")}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className="px-2.5 py-0.5 rounded-md text-[9px] font-bold bg-white/5 text-slate-400 border border-white/5 uppercase tracking-wider">
                            {pkg.category}
                          </span>
                        </td>
                        <td className="py-4 text-slate-400">{pkg.duration} Days</td>
                        <td className="py-4 text-white font-bold">${pkg.price}</td>
                        <td className="py-4">
                          {pkg.featured ? (
                            <span className="px-2 py-0.5 rounded-md text-[8px] font-black bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider flex items-center gap-1 w-fit">
                              <Star className="w-2.5 h-2.5 fill-amber-400" />
                              Featured
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md text-[8px] font-bold bg-white/5 text-slate-500 uppercase tracking-wider w-fit block">
                              Standard
                            </span>
                          )}
                        </td>
                        <td className="py-4 text-right pr-2">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/admin/packages/${pkg.id}/edit`}
                              className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all"
                              title="Edit Tour Details"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </Link>
                            
                            <button
                              onClick={() => handleDeletePackage(pkg.id)}
                              className="w-8 h-8 rounded-lg border border-rose-500/20 bg-rose-500/5 text-rose-455 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all"
                              title="Delete Tour"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-light">
                No active packages found. Click "Create Tour" to populate your catalog.
              </div>
            )}
          </div>
        )}

        {/* 2. RESERVATIONS MANAGEMENT */}
        {activeTab === 'bookings' && (
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-6">Received Bookings</h3>

            {bookings.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="pb-3.5 pl-2">Client Details</th>
                      <th className="pb-3.5">Tour Package</th>
                      <th className="pb-3.5">Departure & Size</th>
                      <th className="pb-3.5">Invoice Amount</th>
                      <th className="pb-3.5">Status</th>
                      <th className="pb-3.5 text-right pr-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04] text-xs font-semibold text-slate-300">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-white/[0.01]">
                        <td className="py-4 pl-2 min-w-[180px]">
                          <span className="font-bold text-white block">{booking.customerName}</span>
                          <span className="text-[10px] text-slate-500 font-light block">{booking.customerEmail}</span>
                          <span className="text-[10px] text-slate-500 font-light block">{booking.customerPhone}</span>
                        </td>
                        <td className="py-4">
                          <span className="font-semibold text-slate-200 block line-clamp-1">{booking.packageName}</span>
                          <span className="text-[10px] text-slate-500 font-light block">ID: {booking.id}</span>
                        </td>
                        <td className="py-4">
                          <span className="font-semibold text-slate-200 block">{booking.startDate}</span>
                          <span className="text-[10px] text-slate-500 font-light block">{booking.travelersCount} travelers</span>
                        </td>
                        <td className="py-4 text-white font-bold">${booking.totalAmount}</td>
                        <td className="py-4">
                          {booking.status === "approved" ? (
                            <span className="px-2.5 py-0.5 rounded-md text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                              Approved
                            </span>
                          ) : booking.status === "cancelled" ? (
                            <span className="px-2.5 py-0.5 rounded-md text-[9px] font-bold bg-rose-500/10 text-rose-455 border border-rose-500/20 uppercase tracking-wider">
                              Cancelled
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-md text-[9px] font-bold bg-amber-500/10 text-amber-450 border border-amber-500/20 uppercase tracking-wider animate-pulse">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="py-4 text-right pr-2">
                          <div className="flex items-center justify-end gap-2">
                            {booking.status === "pending" && (
                              <>
                                <button
                                  onClick={() => handleApproveBooking(booking.id)}
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleCancelBooking(booking.id)}
                                  className="px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-rose-500 hover:text-white text-slate-300 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                                >
                                  Cancel
                                </button>
                              </>
                            )}
                            {booking.status !== "pending" && (
                              <span className="text-[10px] text-slate-500 italic font-light">Resolved</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-light">
                No bookings located.
              </div>
            )}
          </div>
        )}

        {/* 3. INQUIRIES MANAGEMENT */}
        {activeTab === 'inquiries' && (
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-6">Customer Inquiries</h3>

            {inquiries.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="pb-3.5 pl-2">Traveler</th>
                      <th className="pb-3.5">Reference Tour</th>
                      <th className="pb-3.5 max-w-[320px]">Message Query</th>
                      <th className="pb-3.5">Status</th>
                      <th className="pb-3.5 text-right pr-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04] text-xs font-semibold text-slate-300">
                    {inquiries.map((inquiry) => (
                      <tr key={inquiry.id} className="hover:bg-white/[0.01]">
                        <td className="py-4 pl-2">
                          <span className="font-bold text-white block">{inquiry.customerName}</span>
                          <span className="text-[10px] text-slate-500 font-light block">{inquiry.customerEmail}</span>
                        </td>
                        <td className="py-4">
                          <span className="font-semibold text-slate-200 block line-clamp-1">
                            {inquiry.packageName || "General Catalog Enquiry"}
                          </span>
                        </td>
                        <td className="py-4 max-w-[320px]">
                          <p className="text-xs text-slate-400 font-light leading-relaxed pr-4 line-clamp-2">
                            "{inquiry.message}"
                          </p>
                        </td>
                        <td className="py-4">
                          {inquiry.status === "replied" ? (
                            <span className="px-2.5 py-0.5 rounded-md text-[9px] font-bold bg-white/5 text-slate-500 border border-white/5 uppercase tracking-wider">
                              Replied
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-md text-[9px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
                              Unread
                            </span>
                          )}
                        </td>
                        <td className="py-4 text-right pr-2">
                          <button
                            onClick={() => handleToggleInquiryStatus(inquiry.id, inquiry.status)}
                            className="px-3.5 py-1.5 rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 text-[10px] font-bold uppercase tracking-wider transition-all"
                          >
                            {inquiry.status === 'unread' ? "Mark Replied" : "Mark Unread"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500 font-light">
                No client inquiries registered.
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#030712] border-t border-white/[0.06] text-slate-500 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-xl font-black tracking-widest text-white">
            VOYANTA
          </span>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">Customer Portal</Link>
          </div>
          <span className="text-[10px] font-light text-slate-600">
            &copy; {new Date().getFullYear()} Voyanta Technologies. Control Panel Console.
          </span>
        </div>
      </footer>
    </div>
  );
}
