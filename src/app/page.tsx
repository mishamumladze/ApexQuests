"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const featured = [
  {
    title: "Kazbegi Group Hike",
    type: "Group Tour",
    typeColor: "#00C9A7",
    price: 89,
    duration: "Full day",
    emoji: "🏔️",
    image: "https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80",
    spots: 4,
    rating: 4.9,
  },
  {
    title: "Tbilisi Night Tour",
    type: "Activity Ticket",
    typeColor: "#FF6B9D",
    price: 35,
    duration: "3 hours",
    emoji: "🌆",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=700&q=80",
    spots: 8,
    rating: 4.8,
  },
  {
    title: "Svaneti Private Trek",
    type: "Private Tour",
    typeColor: "#FF5C1A",
    price: 299,
    duration: "3 days",
    emoji: "🎒",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80",
    spots: 2,
    rating: 5.0,
  },
];

const categories = [
  { icon: "👥", label: "Group Tours", desc: "Meet new people, share epic memories", color: "#00C9A7", bg: "rgba(0,201,167,0.1)" },
  { icon: "🧭", label: "Private Tours", desc: "Your itinerary, your pace, your way", color: "#FF5C1A", bg: "rgba(255,92,26,0.1)" },
  { icon: "🚐", label: "Transfers", desc: "Stress-free rides to anywhere in Georgia", color: "#FFD23F", bg: "rgba(255,210,63,0.15)" },
  { icon: "🎟️", label: "Activity Tickets", desc: "One-off experiences & adventure passes", color: "#FF6B9D", bg: "rgba(255,107,157,0.1)" },
];

const reviews = [
  { text: "Honestly the most FUN I've ever had on a tour. The guide had us laughing the entire time!", name: "Mia R.", flag: "🇩🇪", stars: 5 },
  { text: "ApexQuests completely changed how I see Georgia. The group tour was perfect for solo travelers!", name: "James T.", flag: "🇬🇧", stars: 5 },
  { text: "Transfer was on time, driver was hilarious. Already booked my next trip!", name: "Léa M.", flag: "🇫🇷", stars: 5 },
];

const funFacts = [
  { num: "3,400+", label: "Happy adventurers" },
  { num: "48", label: "Unique experiences" },
  { num: "4.9★", label: "Average rating" },
  { num: "100%", label: "Unforgettable" },
];

export default function Home() {
  const [activeReview, setActiveReview] = useState(0);
  const [wiggle, setWiggle] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setWiggle(true);
      setTimeout(() => setWiggle(false), 600);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-14px) rotate(2deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(3deg); }
          50% { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg) scale(1.05); }
          75% { transform: rotate(5deg) scale(1.05); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.9); opacity: 0.8; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes colorPop {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hero-title {
          font-family: 'Unbounded', sans-serif;
          font-weight: 900;
          font-size: clamp(2.8rem, 7vw, 6rem);
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #1a1a2e;
          animation: slideInLeft 0.7s ease forwards;
        }
        .hero-title .highlight {
          color: #FF5C1A;
          display: inline-block;
          position: relative;
        }
        .hero-title .highlight::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 0;
          right: 0;
          height: 6px;
          background: #FFD23F;
          z-index: -1;
          border-radius: 3px;
        }
        .hero-sub {
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 1.15rem;
          color: rgba(26,26,46,0.65);
          line-height: 1.6;
          animation: slideInUp 0.7s 0.2s ease forwards;
          opacity: 0;
        }

        .blob-shape {
          position: absolute;
          border-radius: 60% 40% 70% 30% / 50% 60% 40% 70%;
          z-index: 0;
          animation: float 6s ease-in-out infinite;
        }

        .category-card {
          border-radius: 20px;
          padding: 28px 24px;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .category-card:hover {
          transform: translateY(-8px) rotate(-1deg);
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
        }
        .category-card .cat-icon {
          font-size: 2.8rem;
          margin-bottom: 12px;
          display: block;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .category-card:hover .cat-icon {
          transform: scale(1.2) rotate(-5deg);
        }
        .category-card .cat-title {
          font-family: 'Unbounded', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 6px;
        }
        .category-card .cat-desc {
          font-size: 0.85rem;
          font-weight: 600;
          opacity: 0.65;
          line-height: 1.5;
        }

        .tour-card {
          border-radius: 22px;
          overflow: hidden;
          background: white;
          box-shadow: 0 4px 20px rgba(0,0,0,0.07);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
          cursor: pointer;
        }
        .tour-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 50px rgba(0,0,0,0.14);
        }
        .tour-card .tour-img {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        .tour-card .tour-img img {
          transition: transform 0.5s ease;
        }
        .tour-card:hover .tour-img img {
          transform: scale(1.08);
        }
        .tour-badge {
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 0.72rem;
          padding: 5px 12px;
          border-radius: 999px;
          letter-spacing: 0.05em;
        }
        .spots-indicator {
          display: flex;
          gap: 4px;
          align-items: center;
        }
        .spot-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #FF5C1A;
        }
        .spot-dot.empty {
          background: rgba(0,0,0,0.1);
        }

        .marquee-track {
          display: flex;
          gap: 32px;
          animation: marquee 20s linear infinite;
          white-space: nowrap;
        }
        .marquee-item {
          font-family: 'Unbounded', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          color: #1a1a2e;
          opacity: 0.15;
        }

        .review-card {
          background: white;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
        }

        .fun-stat {
          text-align: center;
          padding: 24px;
        }
        .fun-stat .stat-num {
          font-family: 'Unbounded', sans-serif;
          font-weight: 900;
          font-size: 2.2rem;
          color: #FF5C1A;
          display: block;
        }
        .fun-stat .stat-label {
          font-weight: 700;
          font-size: 0.85rem;
          color: rgba(26,26,46,0.55);
          margin-top: 4px;
        }

        .cta-strip {
          background: #1a1a2e;
          border-radius: 28px;
          padding: 60px 48px;
          position: relative;
          overflow: hidden;
        }
        .cta-strip .cta-title {
          font-family: 'Unbounded', sans-serif;
          font-weight: 900;
          font-size: clamp(1.8rem, 4vw, 3rem);
          color: white;
          line-height: 1.15;
        }
        .cta-strip .cta-title span { color: #FF5C1A; }
        
        .pulse-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #00C9A7;
          position: relative;
        }
        .pulse-dot::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: #00C9A7;
          animation: pulse-ring 1.5s ease-out infinite;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: white;
          border-radius: 999px;
          padding: 8px 16px;
          font-weight: 800;
          font-size: 0.82rem;
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
          color: #1a1a2e;
          animation: slideInUp 0.7s 0.4s ease forwards;
          opacity: 0;
        }

        .scroll-hint {
          animation: float2 2.5s ease-in-out infinite;
          font-size: 1.5rem;
        }
        
        .wiggle-active {
          animation: wiggle 0.5s ease;
        }

        .section-title {
          font-family: 'Unbounded', sans-serif;
          font-weight: 900;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          color: #1a1a2e;
          line-height: 1.15;
        }
        .section-eyebrow {
          font-weight: 800;
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #FF5C1A;
          margin-bottom: 10px;
          display: block;
        }

        .book-cta-btn {
          font-family: 'Nunito', sans-serif;
          font-weight: 900;
          font-size: 1rem;
          padding: 16px 36px;
          border-radius: 999px;
          background: #FF5C1A;
          color: white;
          border: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 6px 20px rgba(255,92,26,0.4);
          letter-spacing: 0.02em;
          display: inline-block;
        }
        .book-cta-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 12px 30px rgba(255,92,26,0.5);
        }
        .book-cta-btn.secondary {
          background: rgba(255,255,255,0.12);
          box-shadow: none;
          border: 2px solid rgba(255,255,255,0.2);
          color: white;
        }
        .book-cta-btn.secondary:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-3px);
          box-shadow: none;
        }
      `}</style>

      {/* ─── HERO ─── */}
      <section style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", overflow: "hidden", position: "relative", padding: "40px 24px" }}>
        {/* Background blobs */}
        <div className="blob-shape" style={{ width: 500, height: 500, background: "rgba(0,201,167,0.12)", top: -100, right: -100, animationDelay: "0s" }} />
        <div className="blob-shape" style={{ width: 350, height: 350, background: "rgba(255,92,26,0.1)", bottom: 0, left: -80, animationDelay: "2s", animationName: "float2" }} />
        <div className="blob-shape" style={{ width: 200, height: 200, background: "rgba(255,210,63,0.2)", top: "30%", right: "15%", animationDelay: "1s" }} />

        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left */}
          <div>
            <div className="hero-badge mb-6">
              <div className="pulse-dot" />
              <span>Georgia's #1 Adventure Travel</span>
            </div>

            <h1 className="hero-title mb-6">
              Your Next<br />
              <span className="highlight">Epic Quest</span><br />
              Starts Here
            </h1>

            <p className="hero-sub mb-8">
              Group tours, private adventures, smooth transfers, and wild activity tickets — all in the most underrated country on Earth. 🇬🇪
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", animation: "slideInUp 0.7s 0.35s ease forwards", opacity: 0 }}>
              <Link href="/activities" className="book-cta-btn">Explore Activities 🚀</Link>
              <Link href="/about" className="book-cta-btn" style={{ background: "white", color: "#1a1a2e", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                Our Story →
              </Link>
            </div>

            {/* Mini stats */}
            <div style={{ display: "flex", gap: 28, marginTop: 40, animation: "slideInUp 0.7s 0.5s ease forwards", opacity: 0 }}>
              {[["3,400+", "adventurers"], ["4.9★", "rating"], ["48", "experiences"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "1.25rem", color: "#FF5C1A" }}>{n}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.78rem", color: "rgba(26,26,46,0.5)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stacked image collage */}
          <div style={{ position: "relative", height: 480 }}>
            {/* Main image */}
            <div style={{ position: "absolute", top: 0, right: 0, width: "80%", height: 300, borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", border: "4px solid white", animation: "float 5s ease-in-out infinite" }}>
              <Image src="https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80" alt="Kazbegi" fill style={{ objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, background: "white", borderRadius: 14, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: "1.6rem" }}>🏔️</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "#1a1a2e" }}>Kazbegi Summit</div>
                  <div style={{ fontWeight: 700, fontSize: "0.72rem", color: "rgba(26,26,46,0.5)" }}>4 spots left · $89/person</div>
                </div>
              </div>
            </div>
            {/* Second image */}
            <div style={{ position: "absolute", bottom: 0, left: 0, width: "55%", height: 220, borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.18)", border: "4px solid white", animation: "float2 4.5s ease-in-out infinite", animationDelay: "1s" }}>
              <Image src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=500&q=80" alt="Tbilisi" fill style={{ objectFit: "cover" }} />
            </div>
            {/* Float badge */}
            <div
              className={wiggle ? "wiggle-active" : ""}
              style={{ position: "absolute", bottom: 60, right: 0, background: "#FFD23F", borderRadius: 18, padding: "14px 18px", boxShadow: "0 8px 24px rgba(255,210,63,0.4)", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 10 }}
            >
              <span style={{ fontSize: "1.8rem" }}>🎉</span>
              <span style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "0.75rem", color: "#1a1a2e", marginTop: 4 }}>Fun Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE STRIP ─── */}
      <div style={{ background: "#FF5C1A", padding: "14px 0", overflow: "hidden" }}>
        <div className="marquee-track" style={{ opacity: 1 }}>
          {Array(16).fill(null).map((_, i) => (
            <span key={i} style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "rgba(255,255,255,0.9)", whiteSpace: "nowrap", letterSpacing: "0.05em" }}>
              {i % 4 === 0 ? "🏔️ GROUP TOURS" : i % 4 === 1 ? "✈️ PRIVATE TOURS" : i % 4 === 2 ? "🚐 TRANSFERS" : "🎟️ ACTIVITY TICKETS"}&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ─── CATEGORIES ─── */}
      <section style={{ padding: "96px 24px" }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="section-eyebrow">What we do</span>
            <h2 className="section-title">Pick your<br /><span style={{ color: "#FF5C1A" }}>adventure type</span></h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {categories.map((c) => (
              <Link key={c.label} href="/activities">
                <div className="category-card" style={{ background: c.bg, border: `2px solid ${c.color}20` }}>
                  <span className="cat-icon">{c.icon}</span>
                  <div className="cat-title" style={{ color: "#1a1a2e" }}>{c.label}</div>
                  <div className="cat-desc">{c.desc}</div>
                  <div style={{ marginTop: 18, fontWeight: 800, fontSize: "0.82rem", color: c.color }}>Explore →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED TOURS ─── */}
      <section style={{ padding: "0 24px 96px" }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="section-eyebrow">Hot right now</span>
              <h2 className="section-title">Quests people<br /><span style={{ color: "#FF5C1A" }}>are loving 🔥</span></h2>
            </div>
            <Link href="/activities" style={{ fontWeight: 800, color: "#FF5C1A", fontSize: "0.95rem" }}>See all 48 →</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((t) => (
              <div key={t.title} className="tour-card">
                <div className="tour-img">
                  <Image src={t.image} alt={t.title} fill style={{ objectFit: "cover" }} />
                  <div style={{ position: "absolute", top: 12, left: 12 }}>
                    <span className="tour-badge" style={{ background: t.typeColor, color: "white" }}>{t.type}</span>
                  </div>
                  <div style={{ position: "absolute", top: 12, right: 12, background: "white", borderRadius: 10, padding: "4px 10px", fontWeight: 800, fontSize: "0.82rem" }}>
                    ★ {t.rating}
                  </div>
                </div>
                <div style={{ padding: "20px 20px 22px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: "1.4rem" }}>{t.emoji}</span>
                    <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "0.95rem", margin: 0, color: "#1a1a2e" }}>{t.title}</h3>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: "1.35rem", color: "#FF5C1A" }}>${t.price}</div>
                      <div style={{ fontWeight: 600, fontSize: "0.78rem", color: "rgba(26,26,46,0.5)" }}>{t.duration}</div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.72rem", color: "rgba(26,26,46,0.45)", marginBottom: 5 }}>
                        {t.spots} spots left
                      </div>
                      <div className="spots-indicator">
                        {Array(8).fill(null).map((_, i) => (
                          <div key={i} className={`spot-dot ${i >= (8 - t.spots) ? "" : "empty"}`} style={{ background: i >= (8 - t.spots) ? "#FF5C1A" : undefined }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <Link href="/activities" className="book-cta-btn" style={{ marginTop: 16, width: "100%", textAlign: "center", padding: "12px" }}>
                    Book this Quest →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FUN STATS BAND ─── */}
      <section style={{ background: "#1a1a2e", padding: "64px 24px", overflow: "hidden", position: "relative" }}>
        <div className="blob-shape" style={{ width: 400, height: 400, background: "rgba(255,92,26,0.08)", top: -150, right: -100 }} />
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
          {funFacts.map((f) => (
            <div key={f.label} className="fun-stat">
              <span className="stat-num">{f.num}</span>
              <div className="stat-label" style={{ color: "rgba(255,255,255,0.45)" }}>{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section style={{ padding: "96px 24px" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: 28, overflow: "hidden", height: 420, position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.15)" }}>
              <Image src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" alt="Adventure" fill style={{ objectFit: "cover" }} />
            </div>
            {/* Floating cards */}
            <div style={{ position: "absolute", bottom: -20, right: -20, background: "#FFD23F", borderRadius: 20, padding: "18px 22px", boxShadow: "0 12px 30px rgba(255,210,63,0.35)" }}>
              <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "1.4rem", color: "#1a1a2e" }}>98%</div>
              <div style={{ fontWeight: 700, fontSize: "0.78rem", color: "rgba(26,26,46,0.6)", marginTop: 2 }}>rebooking rate</div>
            </div>
            <div style={{ position: "absolute", top: -16, left: -16, background: "white", borderRadius: 18, padding: "14px 18px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: "1.8rem" }}>🥇</span>
              <div style={{ fontWeight: 800, fontSize: "0.82rem", color: "#1a1a2e" }}>Top Rated<br /><span style={{ color: "#FF5C1A" }}>in Georgia</span></div>
            </div>
          </div>

          <div>
            <span className="section-eyebrow">Why ApexQuests</span>
            <h2 className="section-title mb-6">We don't do<br /><span style={{ color: "#FF5C1A" }}>boring tours.</span><br />Ever.</h2>
            <p style={{ fontWeight: 700, fontSize: "1rem", color: "rgba(26,26,46,0.6)", lineHeight: 1.7, marginBottom: 32 }}>
              We handpick every guide, obsess over every detail, and make sure every single traveler leaves with stories they'll be telling for years. Georgia is wild and beautiful — our job is to make sure you feel every bit of it.
            </p>

            {[
              { icon: "🎯", title: "Curated Experiences", desc: "Every activity is handpicked and tested by our team." },
              { icon: "🤝", title: "Local Guides Only", desc: "Real locals who know every hidden corner of Georgia." },
              { icon: "💬", title: "Always Reachable", desc: "WhatsApp us 24/7 — seriously, we always reply fast." },
            ].map((item) => (
              <div key={item.title} style={{ display: "flex", gap: 16, marginBottom: 22 }}>
                <div style={{ width: 50, height: 50, background: "rgba(255,92,26,0.1)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.95rem", marginBottom: 3 }}>{item.title}</div>
                  <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "rgba(26,26,46,0.55)" }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section style={{ padding: "0 24px 96px" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-eyebrow">Real people, real fun</span>
            <h2 className="section-title">What travelers<br /><span style={{ color: "#FF5C1A" }}>are saying 💬</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="review-card" style={{ border: i === activeReview ? "2px solid #FF5C1A" : "2px solid transparent", transition: "border 0.3s" }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {Array(r.stars).fill(null).map((_, s) => (
                    <span key={s} style={{ color: "#FFD23F", fontSize: "1.1rem" }}>★</span>
                  ))}
                </div>
                <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "rgba(26,26,46,0.75)", lineHeight: 1.6, marginBottom: 18 }}>"{r.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,92,26,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
                    {r.flag}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: "0.88rem" }}>{r.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA STRIP ─── */}
      <section style={{ padding: "0 24px 96px" }}>
        <div className="max-w-6xl mx-auto">
          <div className="cta-strip">
            {/* bg decorations */}
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,92,26,0.12)" }} />
            <div style={{ position: "absolute", bottom: -30, left: 200, width: 140, height: 140, borderRadius: "50%", background: "rgba(0,201,167,0.08)" }} />

            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 20 }}>
              <span style={{ fontSize: "3rem" }}>🚀</span>
              <h2 className="cta-title">Ready to write your<br /><span>next great story?</span></h2>
              <p style={{ fontWeight: 700, color: "rgba(255,255,255,0.55)", maxWidth: 480, lineHeight: 1.6, fontSize: "1rem" }}>
                Browse all our adventures and book in 2 minutes flat. No boring forms, no waiting — just vibes and mountains.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                <Link href="/activities" className="book-cta-btn">See All Activities ✦</Link>
                <Link href="/about" className="book-cta-btn secondary">Meet the Team</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}