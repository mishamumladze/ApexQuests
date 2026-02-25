"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const categories = [
  { id: "all", label: "All", icon: "🌟" },
  { id: "group", label: "Group Tours", icon: "👥" },
  { id: "private", label: "Private Tours", icon: "🧭" },
  { id: "transfer", label: "Transfers", icon: "🚐" },
  { id: "ticket", label: "Activity Tickets", icon: "🎟️" },
];

type Activity = {
  id: number;
  title: string;
  category: string;
  categoryLabel: string;
  price: number;
  unit: string;
  duration: string;
  difficulty?: string;
  emoji: string;
  image: string;
  rating: number;
  reviews: number;
  spots?: number;
  highlight: string;
  badge?: string;
  badgeColor?: string;
};

const activities: Activity[] = [
  {
    id: 1,
    title: "Kazbegi Group Hike",
    category: "group",
    categoryLabel: "Group Tour",
    price: 89,
    unit: "person",
    duration: "Full day",
    difficulty: "Moderate",
    emoji: "🏔️",
    image: "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
    rating: 4.9,
    reviews: 214,
    spots: 4,
    highlight: "Gergeti Trinity Church + glacier views",
    badge: "Bestseller",
    badgeColor: "#FF5C1A",
  },
  {
    id: 2,
    title: "Tbilisi Night Walking Tour",
    category: "group",
    categoryLabel: "Group Tour",
    price: 35,
    unit: "person",
    duration: "3 hours",
    emoji: "🌆",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
    rating: 4.8,
    reviews: 187,
    spots: 8,
    highlight: "Old Town, sulphur baths, rooftop views",
    badge: "Most Fun",
    badgeColor: "#FF6B9D",
  },
  {
    id: 3,
    title: "Svaneti Trek (Private)",
    category: "private",
    categoryLabel: "Private Tour",
    price: 299,
    unit: "group",
    duration: "3 days",
    difficulty: "Challenging",
    emoji: "🎒",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80",
    rating: 5.0,
    reviews: 62,
    highlight: "Medieval towers, alpine meadows, local stay",
    badge: "Exclusive",
    badgeColor: "#7C3AED",
  },
  {
    id: 4,
    title: "Tbilisi → Kazbegi Transfer",
    category: "transfer",
    categoryLabel: "Transfer",
    price: 65,
    unit: "vehicle",
    duration: "3 hours",
    emoji: "🚐",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
    rating: 4.9,
    reviews: 342,
    highlight: "Comfy minivan, A/C, bottled water included",
  },
  {
    id: 5,
    title: "Wine Country Day Trip",
    category: "group",
    categoryLabel: "Group Tour",
    price: 75,
    unit: "person",
    duration: "Full day",
    emoji: "🍷",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80",
    rating: 4.7,
    reviews: 128,
    spots: 6,
    highlight: "Kakheti wine cellars + monastery + feast",
    badge: "New",
    badgeColor: "#00C9A7",
  },
  {
    id: 6,
    title: "Vardzia Cave City Ticket",
    category: "ticket",
    categoryLabel: "Activity Ticket",
    price: 22,
    unit: "person",
    duration: "Self-paced",
    emoji: "🏯",
    image: "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
    rating: 4.6,
    reviews: 98,
    highlight: "Entry ticket + audio guide included",
  },
  {
    id: 7,
    title: "Gudauri Ski Day (Private)",
    category: "private",
    categoryLabel: "Private Tour",
    price: 189,
    unit: "group",
    duration: "Full day",
    difficulty: "Moderate",
    emoji: "⛷️",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
    rating: 4.9,
    reviews: 44,
    highlight: "Lift passes, ski rental, instructor",
    badge: "Winter Pick",
    badgeColor: "#38BDF8",
  },
  {
    id: 8,
    title: "Airport Express Transfer",
    category: "transfer",
    categoryLabel: "Transfer",
    price: 25,
    unit: "vehicle",
    duration: "30 mins",
    emoji: "✈️",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
    rating: 5.0,
    reviews: 411,
    highlight: "Flight monitoring, meet & greet, 24/7",
    badge: "Always On",
    badgeColor: "#1a1a2e",
  },
  {
    id: 9,
    title: "Rafting in Aragvi",
    category: "ticket",
    categoryLabel: "Activity Ticket",
    price: 55,
    unit: "person",
    duration: "Half day",
    difficulty: "Easy",
    emoji: "🌊",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80",
    rating: 4.8,
    reviews: 76,
    spots: 5,
    highlight: "All gear, safety briefing, photos included",
    badge: "Adrenaline",
    badgeColor: "#FF5C1A",
  },
  {
    id: 10,
    title: "Tusheti 4x4 Expedition",
    category: "private",
    categoryLabel: "Private Tour",
    price: 399,
    unit: "group",
    duration: "2 days",
    difficulty: "Adventurous",
    emoji: "🚙",
    image: "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
    rating: 5.0,
    reviews: 31,
    highlight: "Remote highlands, nomadic farms, zero tourists",
    badge: "Off the Grid",
    badgeColor: "#059669",
  },
  {
    id: 11,
    title: "Gori & Stalin Museum Tour",
    category: "group",
    categoryLabel: "Group Tour",
    price: 45,
    unit: "person",
    duration: "Half day",
    emoji: "🏛️",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
    rating: 4.5,
    reviews: 89,
    spots: 10,
    highlight: "Guided museum tour + cave city Uplistsikhe",
  },
  {
    id: 12,
    title: "Zip-line in Ananuri",
    category: "ticket",
    categoryLabel: "Activity Ticket",
    price: 30,
    unit: "person",
    duration: "1 hour",
    emoji: "🎢",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
    rating: 4.7,
    reviews: 52,
    highlight: "Over the reservoir, insane views, all equipment",
    badge: "Thrill",
    badgeColor: "#FF5C1A",
  },
];

const difficultyColors: Record<string, string> = {
  Easy: "#00C9A7",
  Moderate: "#FFD23F",
  Challenging: "#FF5C1A",
  Adventurous: "#7C3AED",
};

export default function ActivitiesPage() {
  const [active, setActive] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [search, setSearch] = useState("");

  const filtered = activities
    .filter((a) => active === "all" || a.category === active)
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()) || a.highlight.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  return (
    <>
      <style>{`
        .act-page-hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%);
          padding: 80px 24px 100px;
          position: relative;
          overflow: hidden;
        }
        .filter-pill {
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 0.88rem;
          padding: 10px 20px;
          border-radius: 999px;
          border: 2px solid rgba(26,26,46,0.12);
          background: white;
          color: #1a1a2e;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .filter-pill:hover, .filter-pill.active {
          background: #FF5C1A;
          border-color: #FF5C1A;
          color: white;
          transform: translateY(-2px);
        }
        .act-card {
          background: white;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.07);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
          position: relative;
        }
        .act-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 50px rgba(0,0,0,0.14);
        }
        .act-card-img {
          height: 210px;
          position: relative;
          overflow: hidden;
        }
        .act-card-img img {
          transition: transform 0.5s ease;
        }
        .act-card:hover .act-card-img img {
          transform: scale(1.07);
        }
        .act-badge {
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 0.68rem;
          padding: 4px 10px;
          border-radius: 999px;
          letter-spacing: 0.04em;
          color: white;
        }
        .sort-select {
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          padding: 10px 16px;
          border-radius: 12px;
          border: 2px solid rgba(26,26,46,0.1);
          background: white;
          color: #1a1a2e;
          font-size: 0.88rem;
          cursor: pointer;
          outline: none;
        }
        .search-input {
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          padding: 10px 16px 10px 40px;
          border-radius: 12px;
          border: 2px solid rgba(26,26,46,0.1);
          background: white;
          color: #1a1a2e;
          font-size: 0.88rem;
          outline: none;
          width: 220px;
          transition: border-color 0.2s;
        }
        .search-input:focus {
          border-color: #FF5C1A;
        }
        .book-now-btn {
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 0.88rem;
          padding: 12px;
          border-radius: 14px;
          background: #FF5C1A;
          color: white;
          border: none;
          cursor: pointer;
          width: 100%;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(255,92,26,0.3);
          text-align: center;
          display: block;
          letter-spacing: 0.02em;
        }
        .book-now-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(255,92,26,0.45);
        }
        .no-results {
          text-align: center;
          padding: 80px 24px;
          grid-column: 1 / -1;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .act-card {
          animation: fadeInUp 0.4s ease forwards;
        }
      `}</style>

      {/* Hero */}
      <div className="act-page-hero">
        {/* blobs */}
        <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "60% 40% 70% 30% / 50% 60% 40% 70%", background: "rgba(255,92,26,0.1)" }} />
        <div style={{ position: "absolute", bottom: -40, left: 100, width: 200, height: 200, borderRadius: "50%", background: "rgba(0,201,167,0.08)" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,92,26,0.2)", borderRadius: 999, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "#FF5C1A", letterSpacing: "0.15em", textTransform: "uppercase" }}>48 experiences</span>
          </div>
          <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "white", lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 16 }}>
            Every Adventure<br />
            <span style={{ color: "#FF5C1A" }}>Waiting for You</span>
          </h1>
          <p style={{ fontWeight: 700, color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", maxWidth: 520, lineHeight: 1.6 }}>
            Group tours, private expeditions, seamless transfers, and wild activity tickets — filter by vibe and book in seconds.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div style={{ background: "white", borderBottom: "1px solid rgba(26,26,46,0.07)", position: "sticky", top: 64, zIndex: 40, padding: "16px 24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center justify-between">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map((c) => (
              <button
                key={c.id}
                className={`filter-pill ${active === c.id ? "active" : ""}`}
                onClick={() => setActive(c.id)}
              >
                <span>{c.icon}</span> {c.label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: "1rem" }}>🔍</span>
              <input
                className="search-input"
                placeholder="Search activities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section style={{ padding: "48px 24px 96px", background: "#f8f6f0" }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ marginBottom: 24, fontWeight: 700, fontSize: "0.88rem", color: "rgba(26,26,46,0.45)" }}>
            Showing {filtered.length} {filtered.length === 1 ? "result" : "results"}
            {search && <span> for "<span style={{ color: "#FF5C1A" }}>{search}</span>"</span>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.length === 0 ? (
              <div className="no-results">
                <div style={{ fontSize: "3rem", marginBottom: 12 }}>😅</div>
                <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "1.2rem", marginBottom: 8 }}>Nothing found</div>
                <div style={{ fontWeight: 600, color: "rgba(26,26,46,0.5)" }}>Try a different search or category</div>
              </div>
            ) : (
              filtered.map((a, idx) => (
                <div key={a.id} className="act-card" style={{ animationDelay: `${idx * 0.05}s` }}>
                  <div className="act-card-img">
                    <Image src={a.image} alt={a.title} fill style={{ objectFit: "cover" }} />
                    {/* Overlays */}
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)" }} />
                    <div style={{ position: "absolute", top: 12, left: 12 }}>
                      <span className="act-badge" style={{ background: a.categoryLabel === "Group Tour" ? "#00C9A7" : a.categoryLabel === "Private Tour" ? "#7C3AED" : a.categoryLabel === "Transfer" ? "#1a1a2e" : "#FF6B9D" }}>
                        {a.categoryLabel}
                      </span>
                    </div>
                    {a.badge && (
                      <div style={{ position: "absolute", top: 12, right: 12 }}>
                        <span className="act-badge" style={{ background: a.badgeColor || "#FF5C1A" }}>{a.badge}</span>
                      </div>
                    )}
                    <div style={{ position: "absolute", bottom: 10, left: 12, right: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(0,0,0,0.5)", borderRadius: 999, padding: "3px 10px" }}>
                        <span style={{ color: "#FFD23F", fontSize: "0.75rem" }}>★</span>
                        <span style={{ fontWeight: 800, fontSize: "0.75rem", color: "white" }}>{a.rating}</span>
                        <span style={{ fontWeight: 600, fontSize: "0.7rem", color: "rgba(255,255,255,0.6)" }}>({a.reviews})</span>
                      </div>
                      {a.difficulty && (
                        <span style={{ background: difficultyColors[a.difficulty], borderRadius: 999, padding: "3px 10px", fontWeight: 800, fontSize: "0.68rem", color: "white" }}>{a.difficulty}</span>
                      )}
                    </div>
                  </div>

                  <div style={{ padding: "16px 16px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                      <span style={{ fontSize: "1.2rem" }}>{a.emoji}</span>
                      <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "0.85rem", margin: 0, color: "#1a1a2e", lineHeight: 1.3 }}>{a.title}</h3>
                    </div>
                    <p style={{ fontWeight: 600, fontSize: "0.78rem", color: "rgba(26,26,46,0.5)", marginBottom: 14, lineHeight: 1.5 }}>{a.highlight}</p>

                    <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                      <div style={{ background: "rgba(255,92,26,0.08)", borderRadius: 8, padding: "5px 10px", fontSize: "0.72rem", fontWeight: 800, color: "#FF5C1A" }}>⏱ {a.duration}</div>
                      {a.spots && <div style={{ background: "rgba(255,107,157,0.1)", borderRadius: 8, padding: "5px 10px", fontSize: "0.72rem", fontWeight: 800, color: "#FF6B9D" }}>🔥 {a.spots} left</div>}
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <div>
                        <span style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "1.25rem", color: "#FF5C1A" }}>${a.price}</span>
                        <span style={{ fontWeight: 600, fontSize: "0.72rem", color: "rgba(26,26,46,0.4)", marginLeft: 4 }}>/{a.unit}</span>
                      </div>
                    </div>

                    <Link href="/about#contact" className="book-now-btn">
                      Book Now →
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ padding: "64px 24px", background: "#FFFCF5", textAlign: "center" }}>
        <div className="max-w-xl mx-auto">
          <div style={{ fontSize: "3rem", marginBottom: 16 }}>🤔</div>
          <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "1.8rem", marginBottom: 12, letterSpacing: "-0.03em" }}>
            Can't decide? We got you.
          </h2>
          <p style={{ fontWeight: 700, color: "rgba(26,26,46,0.55)", marginBottom: 28, lineHeight: 1.6 }}>
            Tell us your dates, group size, and vibe — we'll put together the perfect itinerary for you.
          </p>
          <Link href="/about#contact" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "1rem", padding: "16px 36px", borderRadius: 999, background: "#FF5C1A", color: "white", display: "inline-block", boxShadow: "0 6px 20px rgba(255,92,26,0.4)", transition: "transform 0.2s" }}>
            Chat with Us 💬
          </Link>
        </div>
      </section>
    </>
  );
}