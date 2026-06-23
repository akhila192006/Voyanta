"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { isAdminAuthenticated } from "../../lib/data";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If it's the admin login page, bypass authentication check
    if (pathname === "/admin/login") {
      setAuthorized(true);
      setLoading(false);
      return;
    }

    const checkAuth = () => {
      const isAuth = isAdminAuthenticated();
      if (!isAuth) {
        router.push("/admin/login");
      } else {
        setAuthorized(true);
      }
      setLoading(false);
    };

    // Run auth check
    checkAuth();

    // Listen for auth changes
    window.addEventListener("voyanta_auth_change", checkAuth);
    return () => {
      window.removeEventListener("voyanta_auth_change", checkAuth);
    };
  }, [pathname, router]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen bg-[#030712]">
        <div className="w-10 h-10 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
      </div>
    );
  }

  // Only render children if authorized (or on login page)
  if (!authorized && pathname !== "/admin/login") {
    return null;
  }

  return <>{children}</>;
}
