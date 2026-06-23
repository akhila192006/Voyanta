import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voyanta - Premium Tour Package Management",
  description: "Discover and book your next dream vacation with Voyanta. Manage custom tour itineraries and bookings in style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
