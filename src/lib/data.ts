import { TourPackage, Booking, Inquiry, User } from "./types";

const INITIAL_PACKAGES: TourPackage[] = [
  {
    id: "bali-temples-beach",
    title: "Bali Tropical Temples & Beach Escape",
    description: "Experience the spiritual heart and tropical beauty of Bali. Wander through historic water temples in Ubud, watch a dramatic sunset fire dance in Uluwatu, and lounge on pristine beaches. This signature trip includes private cultural excursions, jungle swings, and stays in luxury private pool villas.",
    price: 1250,
    duration: 6,
    locations: ["Ubud", "Seminyak", "Uluwatu", "Nusa Penida"],
    image: "/images/bali.png",
    category: "Beach",
    rating: 4.8,
    reviewCount: 112,
    featured: true,
    itinerary: [
      "Arrive in Bali. Transfer to your luxury private pool villa in Ubud and enjoy a welcome traditional Balinese dinner.",
      "Visit the sacred Monkey Forest, walk through Tegalalang Rice Terraces, and soar on a famous jungle swing.",
      "Explore the holy waters of Tirta Empul temple and hike to a hidden jungle waterfall in Gianyar.",
      "Transfer to Seminyak. Take a cooking class detailing traditional Balinese spices and enjoy beach lounging.",
      "Day trip to Nusa Penida island to see the iconic Kelingking 'T-Rex' beach and swim with manta rays.",
      "Visit Uluwatu Cliff Temple at sunset to watch the Kecak Fire Dance. Farewell seafood dinner at Jimbaran Bay.",
      "Final relaxing spa massage before your transfer to Denpasar Airport for departure."
    ],
    inclusions: [
      "6 nights private pool villa accommodation",
      "Daily breakfast, 3 specialty dinners",
      "Private air-conditioned vehicle with driver-guide",
      "Speedboat transfers to Nusa Penida",
      "All activity passes and temple entry tickets"
    ],
    exclusions: [
      "International airfare",
      "Personal travel insurance",
      "Tips for drivers and villa hosts"
    ]
  },
  {
    id: "maldives-overwater-luxury",
    title: "Maldives Overwater Luxury Retreat",
    description: "Unplug from the world in your private overwater villa suspended above a vibrant turquoise lagoon. This package offers the ultimate tropical luxury experience: private infinity pools, world-class snorkeling right from your deck, couples spa treatments, and candlelit dining on private sandy beaches.",
    price: 2990,
    duration: 5,
    locations: ["Male", "Ari Atoll"],
    image: "/images/maldives.png",
    category: "Beach",
    rating: 5.0,
    reviewCount: 145,
    featured: true,
    itinerary: [
      "Arrive at Male Airport. Board a scenic seaplane transfer directly to your luxury private island resort.",
      "Relax in your private overwater villa. Take a guided snorkeling excursion to explore the coral reef and swim with sea turtles.",
      "Indulge in a signature Balinese massage at the overwater spa, followed by a private sunset dolphin cruise.",
      "Day at leisure. Enjoy paddleboarding, kayaking, or a private culinary class with the resort's head chef.",
      "Experience a romantic beachfront candlelit dinner with a personalized seafood menu under the stars.",
      "Take a morning swim, followed by a speed boat or seaplane transfer back to Male Airport for departure."
    ],
    inclusions: [
      "5 nights in a Premium Overwater Villa with Private Pool",
      "All-inclusive meal plan: daily fine dining, snacks, and select drinks",
      "Round-trip seaplane transfers from Male International Airport",
      "One complimentary couples spa treatment",
      "Complimentary non-motorized water sports gear"
    ],
    exclusions: [
      "International flights",
      "Premium champagne and reserve wines",
      "Scuba diving certification courses"
    ]
  },
  {
    id: "swiss-alpine-wonders",
    title: "Swiss Alpine Heights & Glacier Tour",
    description: "Discover the majestic peaks, roaring waterfalls, and serene mountain lakes of Switzerland. Travel in style on the world-famous Glacier Express, explore the car-free alpine village of Zermatt sitting below the Matterhorn, and ascend to the Jungfraujoch summit for breathtaking ice-palace walks.",
    price: 2450,
    duration: 7,
    locations: ["Lucerne", "Zermatt", "St. Moritz", "Jungfraujoch"],
    image: "/images/swiss_alps.png",
    category: "Adventure",
    rating: 4.9,
    reviewCount: 96,
    featured: true,
    itinerary: [
      "Arrive in Zurich. Board a first-class train to Lucerne and explore its famous medieval Chapel Bridge.",
      "Ride the world's steepest cogwheel railway to Mount Pilatus. Enjoy views of Lake Lucerne and stay overnight at the summit.",
      "Travel by scenic train to Zermatt, the car-free mountain village sitting below the Matterhorn peak.",
      "Board the Gornergrat cogwheel train for a high-altitude ride offering the best view of the Matterhorn glacier.",
      "Embark on the iconic Glacier Express train to St. Moritz, cruising over bridges and through tunnels with panoramic windows.",
      "Discover St. Moritz: walk around the beautiful lake, indulge in boutique shopping, and ride the cable car to Diavolezza.",
      "Final Alpine breakfast before returning by train to Zurich Airport for your flight home."
    ],
    inclusions: [
      "6 nights in 4-star mountain hotels",
      "Daily Swiss breakfast and 3 local specialty dinners",
      "8-Day Swiss Travel Pass (unlimited train, bus, and boat rides)",
      "Reserved seats on the Glacier Express",
      "All cogwheel and cable car excursion passes"
    ],
    exclusions: [
      "International airfare",
      "Lunch and drinks not specified",
      "Mountain guide for advanced trekking"
    ]
  },
  {
    id: "dubai-luxury-safari",
    title: "Dubai Sky-high Luxury & Desert Safari",
    description: "Step into a world of hyper-modern wonders and Arabian traditions. Cruise in a private yacht around Dubai Marina, ascend to the observation deck of Burj Khalifa, and dive into the golden dunes for a premium desert dinner camp under the stars.",
    price: 1850,
    duration: 5,
    locations: ["Dubai Marina", "Burj Khalifa", "Palm Jumeirah"],
    image: "/images/dubai.png",
    category: "Adventure",
    rating: 4.8,
    reviewCount: 132,
    featured: true,
    itinerary: [
      "Arrive in Dubai. Transfer to your luxury hotel overlooking the Marina, followed by a sky-lounge cocktail welcome.",
      "Ascend to Burj Khalifa's 148th floor for panoramic views. Stroll through the massive Dubai Mall and watch the fountain show.",
      "Take a private yacht cruise around the Palm Jumeirah and enjoy a gourmet lunch on board.",
      "Head out in 4x4 vehicles for a premium desert safari: dune bashing, camel riding, and a starry BBQ buffet at a luxury camp.",
      "Day at leisure. Visit the Museum of the Future or shop at the gold and spice souks.",
      "Transfer to Dubai International Airport for departure."
    ],
    inclusions: [
      "5 nights in a 5-star Marina hotel",
      "Daily breakfast, 1 yacht lunch, 1 desert camp dinner",
      "Private VIP entry tickets to Burj Khalifa and Museum of the Future",
      "Premium 4x4 desert safari tour",
      "All private ground transfers"
    ],
    exclusions: [
      "International flights and visa fees",
      "Optional helicopter tour add-on",
      "Gratuities for guides and drivers"
    ]
  },
  {
    id: "paris-art-culinary",
    title: "Paris Romantic Art & Culinary Escape",
    description: "Wander through the artistic quarters of the City of Light. Enjoy private guided access to the Louvre and Musee d'Orsay, a champagne tasting cruise along the Seine river, and a Michelin-starred cooking workshop in the historic Saint-Germain district.",
    price: 2100,
    duration: 6,
    locations: ["Paris", "Versailles", "Seine River"],
    image: "/images/paris.png",
    category: "Cultural",
    rating: 4.7,
    reviewCount: 104,
    featured: false,
    itinerary: [
      "Arrive in Paris. Transfer to your boutique hotel near the Seine. Welcome French wine-tasting dinner.",
      "Skip-the-line private guided tour of the Louvre Museum. Ascend the Eiffel Tower at sunset.",
      "Take a morning pastry workshop cooking croissants, followed by a gourmet Seine river dinner cruise.",
      "Day excursion to the Palace of Versailles. Stroll through the grand Hall of Mirrors and royal gardens.",
      "Explore the historic artistic quarter of Montmartre and visit the Sacré-Cœur Basilica. Free afternoon for shopping.",
      "Enjoy a final café breakfast before checking out and transferring to Paris CDG Airport."
    ],
    inclusions: [
      "5 nights boutique hotel accommodation",
      "Daily breakfast, 1 wine-tasting dinner, 1 cruise dinner",
      "Louvre Museum & Versailles skip-the-line private guides",
      "Eiffel Tower summit passes",
      "Traditional pastry cooking class"
    ],
    exclusions: [
      "International flights",
      "Versailles garden show ticket (on select days)",
      "Metro tickets and public transit passes"
    ]
  },
  {
    id: "singapore-gardens-heritage",
    title: "Singapore Modern Gardens & Heritage Tour",
    description: "Explore the futuristic city-state where nature meets technology. Walk through the giant glass domes of Gardens by the Bay, admire the supertree light show, eat your way through Michelin-starred street food stalls, and relax at Sentosa Island's luxury clubs.",
    price: 1350,
    duration: 5,
    locations: ["Gardens by the Bay", "Marina Bay Sands", "Sentosa Island"],
    image: "/images/singapore.png",
    category: "Cultural",
    rating: 4.9,
    reviewCount: 88,
    featured: false,
    itinerary: [
      "Arrive in Singapore. Transfer to your high-rise hotel. Evening light show at Marina Bay Sands.",
      "Walk the cloud forest dome and supertree observatory at Gardens by the Bay. Dinner at a famous Hawker center.",
      "Explore Chinatown and Little India on a historic heritage and street-food tasting walk.",
      "Transfer to Sentosa Island. Ride the cable car, visit Universal Studios, or lounge at a beach club.",
      "Free morning for luxury shopping on Orchard Road. Farewell dinner at a Michelin-star rooftop restaurant.",
      "Transfer to Changi Airport (visit the Jewel waterfall) for departure."
    ],
    inclusions: [
      "5 nights luxury city hotel accommodation",
      "Daily breakfast, 1 street food tour, 1 farewell dinner",
      "All museum and observatory entry passes",
      "Sentosa cable car and island passes",
      "Private airport transfers"
    ],
    exclusions: [
      "International flights",
      "Sentosa theme park express passes",
      "Personal items and shopping"
    ]
  },
  {
    id: "goa-heritage-beaches",
    title: "Goa Heritage Churches & Sandy Beaches",
    description: "Uncover the laid-back coastal charm of Goa. Stroll through the bright Portuguese quarters of Fontainhas, visit the historic churches of Old Goa, and watch the sun melt into the Arabian Sea while dining on fresh seafood at a private beach club.",
    price: 850,
    duration: 5,
    locations: ["Panaji", "Old Goa", "Anjuna", "Palolem Beach"],
    image: "/images/goa.png",
    category: "Beach",
    rating: 4.6,
    reviewCount: 78,
    featured: false,
    itinerary: [
      "Arrive at Goa Airport. Transfer to your luxury beach resort in South Goa. Sunset beach stroll.",
      "Explore Old Goa: visit Basilica of Bom Jesus (UNESCO site) and taking a walking tour of Fontainhas Latin Quarter.",
      "Spice plantation tour in Ponda: enjoy a traditional Goan buffet lunch and elephant interaction.",
      "Head to North Goa: visit the historic Aguada Fort and spend the afternoon at a luxury private beach club in Anjuna.",
      "Day at leisure. Enjoy watersports (jet-skiing, parasailing) or relax with an Ayurvedic spa treatment.",
      "Final beachside breakfast. Transfer to Goa Airport for departure."
    ],
    inclusions: [
      "5 nights in a 5-star beachfront resort",
      "Daily breakfast, 1 plantation lunch, 1 beach club dinner",
      "Guided Old Goa and Fontainhas walking tours",
      "Spice plantation admission & lunch",
      "Private airport transfers"
    ],
    exclusions: [
      "Flights to Goa",
      "Watersports activities fees",
      "Alcoholic beverages outside specified dinners"
    ]
  },
  {
    id: "kashmir-valley-retreat",
    title: "Kashmir Paradise Valley & Houseboat Retreat",
    description: "Immerse yourself in the breathtaking beauty of Kashmir, often called Paradise on Earth. Wake up to misty mornings on a luxury wooden houseboat, take a shikara ride across Dal Lake, and walk through the royal Mughal Gardens in Srinagar.",
    price: 950,
    duration: 6,
    locations: ["S Srinagar", "Gulmarg", "Pahalgam"],
    image: "/images/kashmir.png",
    category: "Adventure",
    rating: 4.9,
    reviewCount: 92,
    featured: true,
    itinerary: [
      "Arrive at Srinagar Airport. Transfer to a luxury wooden houseboat on Dal Lake. Enjoy a sunset Shikara ride.",
      "Visit the royal Mughal Gardens (Shalimar and Nishat Bagh). Traditional Kashmiri Wazwan dinner.",
      "Day trip to Gulmarg. Ride the famous Gondola (one of the highest in the world) to see snow-covered peaks.",
      "Travel to Pahalgam (Valley of Shepherds). Walk along the gushing Lidder River and visit Aru Valley.",
      "Explore the local saffron fields and historic ruins of Avantipura. Free afternoon for shopping Pashmina shawls.",
      "Final lakeview breakfast before transferring to Srinagar Airport for departure."
    ],
    inclusions: [
      "2 nights luxury houseboat, 3 nights premium hotels",
      "Daily breakfast and dinner (Half Board)",
      "VIP Gulmarg Gondola phase 1 passes",
      "All Shikara boat rides on Dal Lake",
      "Private dedicated vehicle for the entire tour"
    ],
    exclusions: [
      "Airfare to Srinagar",
      "Pony rides in Gulmarg/Pahalgam",
      "Gulmarg Gondola phase 2 passes"
    ]
  }
];

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "b1",
    packageId: "bali-temples-beach",
    packageName: "Bali Tropical Temples & Beach Escape",
    customerName: "Jane Doe",
    customerEmail: "jane.doe@example.com",
    customerPhone: "+1 (555) 019-2834",
    startDate: "2026-09-15",
    travelersCount: 2,
    totalAmount: 2500,
    status: "approved",
    createdAt: "2026-06-23T10:15:30Z"
  },
  {
    id: "b2",
    packageId: "maldives-overwater-luxury",
    packageName: "Maldives Overwater Luxury Retreat",
    customerName: "John Smith",
    customerEmail: "john.smith@example.com",
    customerPhone: "+1 (555) 015-8822",
    startDate: "2026-11-20",
    travelersCount: 2,
    totalAmount: 5980,
    status: "pending",
    createdAt: "2026-06-23T12:05:00Z"
  }
];

const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "i1",
    packageId: "kashmir-valley-retreat",
    packageName: "Kashmir Paradise Valley & Houseboat Retreat",
    customerName: "Alice Cooper",
    customerEmail: "alice@example.com",
    message: "Hi, is this tour suitable for senior citizens? We are planning this for our parents' anniversary.",
    status: "unread",
    createdAt: "2026-06-23T11:42:00Z"
  }
];

// Helper to check if window is available
const isClient = () => typeof window !== "undefined";

export function getPackages(): TourPackage[] {
  if (!isClient()) return INITIAL_PACKAGES;
  const stored = localStorage.getItem("voyanta_packages");
  if (!stored) {
    localStorage.setItem("voyanta_packages", JSON.stringify(INITIAL_PACKAGES));
    return INITIAL_PACKAGES;
  }
  return JSON.parse(stored);
}

export function savePackage(pkg: TourPackage): TourPackage[] {
  if (!isClient()) return INITIAL_PACKAGES;
  const packages = getPackages();
  const index = packages.findIndex((p) => p.id === pkg.id);
  if (index >= 0) {
    packages[index] = pkg;
  } else {
    packages.push(pkg);
  }
  localStorage.setItem("voyanta_packages", JSON.stringify(packages));
  return packages;
}

export function deletePackage(id: string): TourPackage[] {
  if (!isClient()) return INITIAL_PACKAGES;
  const packages = getPackages();
  const filtered = packages.filter((p) => p.id !== id);
  localStorage.setItem("voyanta_packages", JSON.stringify(filtered));
  return filtered;
}

export function getBookings(): Booking[] {
  if (!isClient()) return INITIAL_BOOKINGS;
  const stored = localStorage.getItem("voyanta_bookings");
  if (!stored) {
    localStorage.setItem("voyanta_bookings", JSON.stringify(INITIAL_BOOKINGS));
    return INITIAL_BOOKINGS;
  }
  return JSON.parse(stored);
}

export function addBooking(booking: Omit<Booking, "id" | "createdAt">): Booking {
  const newBooking: Booking = {
    ...booking,
    id: "b_" + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  
  if (isClient()) {
    const bookings = getBookings();
    bookings.push(newBooking);
    localStorage.setItem("voyanta_bookings", JSON.stringify(bookings));
  }
  return newBooking;
}

export function updateBookingStatus(id: string, status: 'approved' | 'cancelled'): Booking[] {
  if (!isClient()) return INITIAL_BOOKINGS;
  const bookings = getBookings();
  const index = bookings.findIndex((b) => b.id === id);
  if (index >= 0) {
    bookings[index].status = status;
    localStorage.setItem("voyanta_bookings", JSON.stringify(bookings));
  }
  return bookings;
}

export function getInquiries(): Inquiry[] {
  if (!isClient()) return INITIAL_INQUIRIES;
  const stored = localStorage.getItem("voyanta_inquiries");
  if (!stored) {
    localStorage.setItem("voyanta_inquiries", JSON.stringify(INITIAL_INQUIRIES));
    return INITIAL_INQUIRIES;
  }
  return JSON.parse(stored);
}

export function addInquiry(inquiry: Omit<Inquiry, "id" | "createdAt">): Inquiry {
  const newInquiry: Inquiry = {
    ...inquiry,
    id: "i_" + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  
  if (isClient()) {
    const inquiries = getInquiries();
    inquiries.push(newInquiry);
    localStorage.setItem("voyanta_inquiries", JSON.stringify(inquiries));
  }
  return newInquiry;
}

export function updateInquiryStatus(id: string, status: 'unread' | 'replied'): Inquiry[] {
  if (!isClient()) return INITIAL_INQUIRIES;
  const inquiries = getInquiries();
  const index = inquiries.findIndex((i) => i.id === id);
  if (index >= 0) {
    inquiries[index].status = status;
    localStorage.setItem("voyanta_inquiries", JSON.stringify(inquiries));
  }
  return inquiries;
}

export function getUsers(): User[] {
  if (!isClient()) return [];
  const stored = localStorage.getItem("voyanta_users");
  return stored ? JSON.parse(stored) : [];
}

export function registerUser(name: string, email: string, phone: string, password?: string): User {
  const newUser: User = {
    id: "u_" + Math.random().toString(36).substr(2, 9),
    name,
    email,
    phone,
    password,
    createdAt: new Date().toISOString()
  };
  
  if (isClient()) {
    const users = getUsers();
    users.push(newUser);
    localStorage.setItem("voyanta_users", JSON.stringify(users));
    localStorage.setItem("voyanta_current_user", JSON.stringify(newUser));
    window.dispatchEvent(new Event("voyanta_auth_change"));
  }
  return newUser;
}

export function loginUser(email: string, password?: string): User | null {
  if (!isClient()) return null;
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (user) {
    localStorage.setItem("voyanta_current_user", JSON.stringify(user));
    window.dispatchEvent(new Event("voyanta_auth_change"));
    return user;
  }
  return null;
}

export function getCurrentUser(): User | null {
  if (!isClient()) return null;
  const stored = localStorage.getItem("voyanta_current_user");
  return stored ? JSON.parse(stored) : null;
}

export function logoutUser(): void {
  if (!isClient()) return;
  localStorage.removeItem("voyanta_current_user");
  window.dispatchEvent(new Event("voyanta_auth_change"));
}

export function loginAdmin(email: string, password?: string): boolean {
  if (!isClient()) return false;
  if (email === "admin@voyanta.com" && password === "adminpassword123") {
    localStorage.setItem("voyanta_admin_auth", "true");
    window.dispatchEvent(new Event("voyanta_auth_change"));
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  if (!isClient()) return;
  localStorage.removeItem("voyanta_admin_auth");
  window.dispatchEvent(new Event("voyanta_auth_change"));
}

export function isAdminAuthenticated(): boolean {
  if (!isClient()) return false;
  return localStorage.getItem("voyanta_admin_auth") === "true";
}
