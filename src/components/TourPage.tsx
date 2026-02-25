"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import type { TourData, TourVariant } from "@/data/tours";

interface TourPageProps {
  tour: TourData;
  variant: TourVariant;
}

type InfoTab = "included" | "not-included" | "bring" | "know";

export default function TourPage({ tour, variant }: TourPageProps) {
  const v = tour.variants[variant];
  const isPrivate = variant === "private";

  const [activeStop, setActiveStop] = useState<number>(-1);
  const [selectedDate, setSelectedDate] = useState<string>(v.nextDates[0] ?? "");
  const [guests, setGuests] = useState(isPrivate ? v.maxGuests : 2);
  const [floatVisible, setFloatVisible] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<InfoTab>("included");
  const bookingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setFloatVisible(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // For private tours price is flat; for group it's per-person × guests
  const totalPrice = isPrivate ? v.price : v.price * guests;

  const scrollToBooking = () =>
    bookingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <>
      <style>{`
        @keyframes fadeUp  { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes pulse   { 0%,100%{transform:scale(1)} 50%{transform:scale(1.04)} }
        @keyframes shimmer { 0%{opacity:0.6} 50%{opacity:1} 100%{opacity:0.6} }

        /* ── Reset ── */
        *, *::before, *::after { box-sizing:border-box; }
        .tp { font-family:'Nunito',sans-serif; background:#FFFCF5; color:#1a1a2e; }

        /* ── Hero ── */
        .tp-hero { position:relative; height:90vh; min-height:540px; overflow:hidden; }
        .tp-hero-img { position:absolute; inset:0; }
        .tp-hero-img img { object-fit:cover; filter:brightness(0.5); transition:transform 9s ease; }
        .tp-hero-img:hover img { transform:scale(1.03); }
        .tp-hero-grad { position:absolute; inset:0; background:linear-gradient(to top, rgba(26,26,46,0.96) 0%, rgba(26,26,46,0.35) 45%, transparent 72%); }
        .tp-hero-body { position:absolute; bottom:0; left:0; right:0; padding:36px 24px 44px; }
        .tp-hero-inner { max-width:1100px; margin:0 auto; }

        .tp-badge-row { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px; animation:fadeUp 0.5s ease both; }
        .tp-badge { font-weight:800; font-size:0.7rem; padding:5px 12px; border-radius:999px; letter-spacing:0.06em; text-transform:uppercase; }

        .tp-title { font-family:'Unbounded',sans-serif; font-weight:900; font-size:clamp(2rem,6vw,4.5rem); color:white; line-height:1.05; letter-spacing:-0.03em; margin-bottom:10px; animation:fadeUp 0.5s 0.1s ease both; }
        .tp-tagline { font-weight:700; font-size:1.05rem; color:rgba(255,255,255,0.6); margin-bottom:26px; animation:fadeUp 0.5s 0.18s ease both; }

        .tp-stats { display:flex; gap:6px; flex-wrap:wrap; animation:fadeUp 0.5s 0.26s ease both; }
        .tp-stat { display:flex; align-items:center; gap:7px; background:rgba(255,255,255,0.1); backdrop-filter:blur(8px); border:1px solid rgba(255,255,255,0.14); border-radius:11px; padding:7px 13px; }
        .tp-stat-val { font-weight:900; font-size:0.88rem; color:white; }
        .tp-stat-lbl { font-weight:700; font-size:0.68rem; color:rgba(255,255,255,0.48); }

        /* ── Private callout banner ── */
        .tp-private-banner { background:linear-gradient(135deg,#7C3AED,#5b21b6); color:white; padding:16px 24px; display:flex; align-items:center; gap:12px; }
        .tp-private-banner-icon { font-size:1.4rem; flex-shrink:0; }
        .tp-private-banner-text { font-weight:700; font-size:0.9rem; line-height:1.5; }

        /* ── Body layout ── */
        .tp-body { max-width:1100px; margin:0 auto; padding:48px 24px 96px; display:grid; grid-template-columns:1fr 340px; gap:48px; align-items:start; }
        @media(max-width:900px){ .tp-body{ grid-template-columns:1fr; } }

        /* ── Quick facts ── */
        .tp-facts { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:rgba(26,26,46,0.09); border-radius:18px; overflow:hidden; margin-bottom:48px; }
        @media(max-width:680px){ .tp-facts{grid-template-columns:repeat(2,1fr)} }
        .tp-fact { background:#FFFCF5; padding:18px 16px; }
        .tp-fact-lbl { font-weight:800; font-size:0.63rem; letter-spacing:0.15em; text-transform:uppercase; color:rgba(26,26,46,0.38); margin-bottom:5px; }
        .tp-fact-val { font-weight:800; font-size:0.92rem; color:#1a1a2e; display:flex; align-items:center; gap:5px; }

        /* ── Section chrome ── */
        .tp-eyebrow { font-weight:800; font-size:0.68rem; letter-spacing:0.18em; text-transform:uppercase; color:#FF5C1A; display:block; margin-bottom:7px; }
        .tp-sec-title { font-family:'Unbounded',sans-serif; font-weight:900; font-size:1.45rem; margin-bottom:22px; letter-spacing:-0.02em; }
        .tp-sec { margin-bottom:52px; }

        /* ── Intro ── */
        .tp-intro { font-weight:700; font-size:0.97rem; color:rgba(26,26,46,0.68); line-height:1.75; }

        /* ── Timeline ── */
        .tp-stop { display:grid; grid-template-columns:52px 1fr; cursor:pointer; }
        .tp-stop-left { display:flex; flex-direction:column; align-items:center; padding-top:3px; }
        .tp-stop-icon { width:46px; height:46px; border-radius:50%; border:3px solid #ede9e0; display:flex; align-items:center; justify-content:center; font-size:1.2rem; background:white; flex-shrink:0; position:relative; z-index:1; transition:border-color 0.2s, box-shadow 0.2s; }
        .tp-stop.is-active .tp-stop-icon { border-color:#FF5C1A; box-shadow:0 0 0 4px rgba(255,92,26,0.13); }
        .tp-stop.is-transit .tp-stop-icon { background:#1a1a2e; border-color:#1a1a2e; }
        .tp-stop.is-highlight .tp-stop-icon { background:#FF5C1A; border-color:#FF5C1A; }
        .tp-stop-line { width:2px; flex:1; background:#ede9e0; margin:3px 0; min-height:20px; }
        .tp-stop:last-child .tp-stop-line { display:none; }

        .tp-stop-right { padding:3px 0 28px 16px; }
        .tp-stop-time { font-weight:800; font-size:0.68rem; letter-spacing:0.1em; text-transform:uppercase; color:#FF5C1A; margin-bottom:3px; }
        .tp-stop-title { font-family:'Unbounded',sans-serif; font-weight:700; font-size:0.95rem; line-height:1.3; color:#1a1a2e; }
        .tp-stop.is-transit .tp-stop-title { color:rgba(26,26,46,0.45); }
        .tp-stop-dur { display:inline-block; font-weight:800; font-size:0.65rem; padding:2px 9px; border-radius:999px; background:rgba(255,92,26,0.1); color:#FF5C1A; margin-top:5px; }
        .tp-stop-hl  { display:inline-flex; align-items:center; gap:4px; background:#FF5C1A; color:white; font-weight:800; font-size:0.63rem; padding:2px 9px; border-radius:999px; margin-top:5px; text-transform:uppercase; letter-spacing:0.04em; }
        .tp-stop-food{ display:inline-flex; align-items:center; gap:4px; background:rgba(255,210,63,0.18); color:#92650a; font-weight:800; font-size:0.63rem; padding:2px 9px; border-radius:999px; margin-top:5px; }

        .tp-stop-body { max-height:0; overflow:hidden; transition:max-height 0.42s ease, margin-top 0.25s ease; }
        .tp-stop.is-active .tp-stop-body { max-height:700px; margin-top:12px; }

        .tp-stop-desc { font-weight:700; font-size:0.86rem; color:rgba(26,26,46,0.68); line-height:1.7; margin-bottom:12px; }
        .tp-act-list { list-style:none; padding:0; margin:0 0 12px; display:flex; flex-direction:column; gap:5px; }
        .tp-act-list li { display:flex; gap:7px; font-weight:700; font-size:0.82rem; color:rgba(26,26,46,0.68); }
        .tp-act-list li::before { content:'✓'; color:#00C9A7; font-weight:900; flex-shrink:0; }
        .tp-stop-note { font-weight:700; font-size:0.73rem; color:rgba(26,26,46,0.38); display:flex; align-items:center; gap:4px; }
        .tp-stop-img { border-radius:13px; overflow:hidden; height:170px; position:relative; margin-top:12px; }

        /* ── Info tabs ── */
        .tp-tab-bar { display:flex; gap:4px; flex-wrap:wrap; margin-bottom:20px; }
        .tp-tab { font-family:'Nunito',sans-serif; font-weight:800; font-size:0.78rem; padding:8px 16px; border-radius:999px; border:2px solid rgba(26,26,46,0.1); background:white; color:rgba(26,26,46,0.48); cursor:pointer; transition:all 0.18s; }
        .tp-tab:hover { border-color:#FF5C1A; color:#FF5C1A; }
        .tp-tab.is-active { background:#FF5C1A; border-color:#FF5C1A; color:white; }

        .tp-info-list { display:flex; flex-direction:column; gap:9px; }
        .tp-info-item { display:flex; gap:11px; align-items:flex-start; padding:13px 15px; border-radius:13px; background:white; box-shadow:0 2px 10px rgba(0,0,0,0.04); }
        .tp-info-icon { font-size:1.1rem; flex-shrink:0; margin-top:1px; }
        .tp-info-text { font-weight:700; font-size:0.86rem; color:rgba(26,26,46,0.72); line-height:1.5; }
        .tp-info-title { font-weight:800; font-size:0.86rem; color:#1a1a2e; margin-bottom:3px; }

        /* ── Gallery ── */
        .tp-gallery { display:grid; grid-template-columns:repeat(3,1fr); gap:7px; border-radius:16px; overflow:hidden; }
        @media(max-width:580px){ .tp-gallery{grid-template-columns:repeat(2,1fr)} }
        .tp-gal-cell { position:relative; height:155px; overflow:hidden; cursor:pointer; }
        .tp-gal-cell img { transition:transform 0.4s ease; }
        .tp-gal-cell:hover img { transform:scale(1.08); }
        .tp-gal-over { position:absolute; inset:0; background:transparent; transition:background 0.2s; display:flex; align-items:center; justify-content:center; font-size:1.4rem; opacity:0; }
        .tp-gal-cell:hover .tp-gal-over { background:rgba(0,0,0,0.3); opacity:1; }

        /* ── Lightbox ── */
        .tp-lb { position:fixed; inset:0; z-index:999; background:rgba(0,0,0,0.93); display:flex; align-items:center; justify-content:center; padding:20px; animation:fadeIn 0.18s ease; }
        .tp-lb-inner { position:relative; max-width:880px; width:100%; border-radius:16px; overflow:hidden; }
        .tp-lb-close { position:absolute; top:14px; right:14px; background:rgba(0,0,0,0.55); color:white; border:none; border-radius:50%; width:38px; height:38px; font-size:1.1rem; cursor:pointer; font-weight:900; display:flex; align-items:center; justify-content:center; z-index:10; }

        /* ── Reviews ── */
        .tp-review { background:white; border-radius:17px; padding:22px; box-shadow:0 3px 14px rgba(0,0,0,0.055); }

        /* ── Booking sidebar ── */
        .tp-book { background:white; border-radius:22px; padding:26px; position:sticky; top:86px; box-shadow:0 8px 38px rgba(0,0,0,0.1); border:1px solid rgba(26,26,46,0.06); }
        .tp-price-row { display:flex; align-items:baseline; gap:5px; margin-bottom:6px; }
        .tp-price-big { font-family:'Unbounded',sans-serif; font-weight:900; font-size:2.1rem; color:#FF5C1A; }
        .tp-price-unit { font-weight:700; font-size:0.8rem; color:rgba(26,26,46,0.42); }
        .tp-price-note { font-weight:700; font-size:0.75rem; color:rgba(26,26,46,0.38); margin-bottom:18px; }

        /* Date grid (group) */
        .tp-date-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:5px; margin-bottom:18px; }
        .tp-date-btn { font-family:'Nunito',sans-serif; font-weight:800; font-size:0.7rem; padding:8px 4px; border-radius:9px; border:2px solid rgba(26,26,46,0.1); background:white; color:rgba(26,26,46,0.55); cursor:pointer; text-align:center; transition:all 0.18s; }
        .tp-date-btn:hover { border-color:#FF5C1A; color:#FF5C1A; }
        .tp-date-btn.is-sel { background:#FF5C1A; border-color:#FF5C1A; color:white; }

        /* Guest row (group only) */
        .tp-guest-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; padding:13px 15px; border-radius:13px; border:2px solid rgba(26,26,46,0.08); }
        .tp-guest-lbl { font-weight:800; font-size:0.86rem; }
        .tp-guest-ctrl { display:flex; align-items:center; gap:11px; }
        .tp-guest-btn { width:30px; height:30px; border-radius:50%; border:2px solid rgba(26,26,46,0.12); background:white; font-size:1rem; cursor:pointer; display:flex; align-items:center; justify-content:center; font-weight:900; transition:all 0.18s; }
        .tp-guest-btn:hover { border-color:#FF5C1A; color:#FF5C1A; }
        .tp-guest-n { font-family:'Unbounded',sans-serif; font-weight:900; font-size:1rem; min-width:22px; text-align:center; }

        /* Private custom date */
        .tp-private-date { background:rgba(124,58,237,0.06); border:1.5px solid rgba(124,58,237,0.18); border-radius:13px; padding:16px; margin-bottom:18px; text-align:center; }
        .tp-private-date-title { font-weight:800; font-size:0.86rem; color:#7C3AED; margin-bottom:5px; }
        .tp-private-date-desc { font-weight:700; font-size:0.78rem; color:rgba(26,26,46,0.5); line-height:1.5; }

        /* Total */
        .tp-total-row { display:flex; justify-content:space-between; align-items:center; padding:13px 0; border-top:1px solid rgba(26,26,46,0.08); margin-bottom:16px; }
        .tp-total-lbl { font-weight:700; font-size:0.82rem; color:rgba(26,26,46,0.48); }
        .tp-total-val { font-family:'Unbounded',sans-serif; font-weight:900; font-size:1.25rem; color:#FF5C1A; }

        /* Book button */
        .tp-book-btn { font-family:'Nunito',sans-serif; font-weight:900; font-size:0.97rem; padding:16px; border-radius:13px; background:#FF5C1A; color:white; border:none; cursor:pointer; width:100%; transition:transform 0.18s, box-shadow 0.18s; box-shadow:0 5px 18px rgba(255,92,26,0.38); letter-spacing:0.02em; animation:pulse 3.5s ease-in-out infinite; }
        .tp-book-btn:hover { transform:translateY(-2px) scale(1.01); box-shadow:0 9px 26px rgba(255,92,26,0.48); animation:none; }

        .tp-trust { display:flex; justify-content:center; gap:14px; margin-top:14px; }
        .tp-trust span { font-weight:700; font-size:0.7rem; color:rgba(26,26,46,0.38); display:flex; align-items:center; gap:4px; }

        /* Sidebar includes */
        .tp-side-inc { margin-top:20px; padding-top:18px; border-top:1px solid rgba(26,26,46,0.07); }
        .tp-side-inc-item { display:flex; gap:7px; margin-bottom:7px; font-weight:700; font-size:0.78rem; color:rgba(26,26,46,0.58); }
        .tp-side-inc-item::before { content:'✓'; color:#00C9A7; font-weight:900; flex-shrink:0; }

        /* ── Float bar ── */
        .tp-float { position:fixed; bottom:0; left:0; right:0; z-index:100; background:white; box-shadow:0 -3px 24px rgba(0,0,0,0.1); padding:13px 24px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; transform:translateY(100%); transition:transform 0.38s cubic-bezier(0.16,1,0.3,1); }
        .tp-float.is-vis { transform:translateY(0); }
        .tp-float-price { font-family:'Unbounded',sans-serif; font-weight:900; font-size:1.4rem; color:#FF5C1A; }
        .tp-float-name  { font-weight:800; font-size:0.85rem; }
        .tp-float-meta  { font-weight:600; font-size:0.72rem; color:rgba(26,26,46,0.42); }
      `}</style>

      <div className="tp">

        {/* ══ HERO ══ */}
        <div className="tp-hero">
          <div className="tp-hero-img">
            <Image src={tour.heroImage} alt={tour.name} fill priority />
          </div>
          <div className="tp-hero-grad" />
          <div className="tp-hero-body">
            <div className="tp-hero-inner">

              {/* Breadcrumb */}
              <div style={{ display:"flex", gap:6, alignItems:"center", marginBottom:14, animation:"fadeUp 0.4s ease both" }}>
                <Link href="/" style={{ fontWeight:700, fontSize:"0.75rem", color:"rgba(255,255,255,0.4)" }}>Home</Link>
                <span style={{ color:"rgba(255,255,255,0.22)" }}>›</span>
                <Link href="/activities" style={{ fontWeight:700, fontSize:"0.75rem", color:"rgba(255,255,255,0.4)" }}>Activities</Link>
                <span style={{ color:"rgba(255,255,255,0.22)" }}>›</span>
                <Link href={`/${variant}/tours`} style={{ fontWeight:700, fontSize:"0.75rem", color:"rgba(255,255,255,0.4)", textTransform:"capitalize" }}>{variant} Tours</Link>
                <span style={{ color:"rgba(255,255,255,0.22)" }}>›</span>
                <span style={{ fontWeight:700, fontSize:"0.75rem", color:"rgba(255,255,255,0.65)" }}>{tour.name}</span>
              </div>

              <div className="tp-badge-row">
                <span className="tp-badge" style={{ background: v.typeBadgeColor, color:"white" }}>{v.typeBadgeLabel}</span>
                <span className="tp-badge" style={{ background:"rgba(255,255,255,0.14)", color:"white", border:"1px solid rgba(255,255,255,0.18)" }}>🏔️ {tour.region.split(",")[0]}</span>
                <span className="tp-badge" style={{ background:"#FFD23F", color:"#1a1a2e" }}>⭐ {tour.rating} · {tour.reviewCount} reviews</span>
                <span className="tp-badge" style={{ background:"rgba(255,92,26,0.85)", color:"white" }}>🔥 Bestseller</span>
              </div>

              <h1 className="tp-title">{v.typeBadgeLabel}: {tour.name}</h1>
              <p className="tp-tagline">{v.tagline}</p>

              <div className="tp-stats">
                {[
                  { icon:"⏱", val:tour.duration,    lbl:"Duration"     },
                  { icon:"👥", val:v.groupSizeCopy,  lbl:"Group size"   },
                  { icon:"🗣", val:tour.language,    lbl:"Language"     },
                  { icon:"📍", val:"Tbilisi",        lbl:"Departs from" },
                  { icon:"💰", val:`From $${v.price}`, lbl:v.priceUnit  },
                ].map(s => (
                  <div key={s.lbl} className="tp-stat">
                    <span style={{ fontSize:"0.95rem" }}>{s.icon}</span>
                    <div>
                      <div className="tp-stat-val">{s.val}</div>
                      <div className="tp-stat-lbl">{s.lbl}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Private callout banner */}
        {isPrivate && v.privateCallout && (
          <div className="tp-private-banner">
            <span className="tp-private-banner-icon">🧭</span>
            <span className="tp-private-banner-text">{v.privateCallout}</span>
          </div>
        )}

        {/* ══ BODY ══ */}
        <div className="tp-body">

          {/* ── LEFT ── */}
          <div>

            {/* Quick facts */}
            <div className="tp-facts">
              {[
                { icon:"🌍", lbl:"Region",     val: tour.region      },
                { icon:"⏱", lbl:"Duration",   val: tour.duration    },
                { icon:"💪", lbl:"Difficulty", val: tour.difficulty  },
                { icon:"🎨", lbl:"Theme",      val: tour.theme       },
              ].map(f => (
                <div key={f.lbl} className="tp-fact">
                  <div className="tp-fact-lbl">{f.lbl}</div>
                  <div className="tp-fact-val"><span>{f.icon}</span>{f.val}</div>
                </div>
              ))}
            </div>

            {/* Intro */}
            <div className="tp-sec">
              <p className="tp-intro">{v.intro}</p>
            </div>

            {/* ── ITINERARY ── */}
            <div className="tp-sec">
              <span className="tp-eyebrow">Day by day</span>
              <h2 className="tp-sec-title">Your Itinerary</h2>
              <p style={{ fontWeight:700, fontSize:"0.88rem", color:"rgba(26,26,46,0.48)", marginBottom:28, lineHeight:1.65 }}>
                Tap any stop to expand the full details. Total route: Tbilisi → Ananuri → Gudauri → Kazbegi → Gergeti → Tbilisi (~350 km round trip).
              </p>

              <div>
                {tour.itinerary.map((stop, i) => (
                  <div
                    key={i}
                    className={[
                      "tp-stop",
                      activeStop === i ? "is-active" : "",
                      stop.isTransit   ? "is-transit" : "",
                      stop.isHighlight ? "is-highlight" : "",
                    ].join(" ").trim()}
                    onClick={() => setActiveStop(activeStop === i ? -1 : i)}
                  >
                    <div className="tp-stop-left">
                      <div className="tp-stop-icon">{stop.icon}</div>
                      <div className="tp-stop-line" />
                    </div>
                    <div className="tp-stop-right">
                      <div className="tp-stop-time">{stop.time}</div>
                      <div className="tp-stop-title">{stop.title}</div>
                      {stop.duration   && <div className="tp-stop-dur">{stop.duration}</div>}
                      {stop.isHighlight && <div className="tp-stop-hl">⭐ Highlight of the day</div>}
                      {stop.isFood     && <div className="tp-stop-food">💰 Own expense</div>}

                      <div className="tp-stop-body">
                        <p className="tp-stop-desc">{stop.desc}</p>
                        {stop.activities && (
                          <ul className="tp-act-list">
                            {stop.activities.map((a, j) => <li key={j}>{a}</li>)}
                          </ul>
                        )}
                        {stop.note && (
                          <div className="tp-stop-note">📍 {stop.note}</div>
                        )}
                        <div className="tp-stop-img">
                          <Image src={stop.image} alt={stop.title} fill style={{ objectFit:"cover" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── INFO TABS ── */}
            <div className="tp-sec">
              <span className="tp-eyebrow">Everything you need to know</span>
              <h2 className="tp-sec-title">Tour Details</h2>

              <div className="tp-tab-bar">
                {([
                  { id:"included",     label:"✓ Included"         },
                  { id:"not-included", label:"✗ Not Included"      },
                  { id:"bring",        label:"🎒 What to Bring"    },
                  { id:"know",         label:"💡 Know Before You Go"},
                ] as const).map(t => (
                  <button
                    key={t.id}
                    className={`tp-tab${activeTab === t.id ? " is-active" : ""}`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="tp-info-list">
                {activeTab === "included" && tour.included.map((item, i) => (
                  <div key={i} className="tp-info-item">
                    <span className="tp-info-icon">✅</span>
                    <span className="tp-info-text">{item}</span>
                  </div>
                ))}
                {activeTab === "not-included" && tour.notIncluded.map((item, i) => (
                  <div key={i} className="tp-info-item">
                    <span className="tp-info-icon">❌</span>
                    <span className="tp-info-text">{item}</span>
                  </div>
                ))}
                {activeTab === "bring" && tour.whatToBring.map((item, i) => (
                  <div key={i} className="tp-info-item">
                    <span className="tp-info-icon">{item.icon}</span>
                    <span className="tp-info-text">{item.item}</span>
                  </div>
                ))}
                {activeTab === "know" && tour.knowBefore.map((item, i) => (
                  <div key={i} className="tp-info-item" style={{ flexDirection:"column" }}>
                    <div style={{ display:"flex", gap:9, alignItems:"center", marginBottom:3 }}>
                      <span className="tp-info-icon">{item.icon}</span>
                      <span className="tp-info-title">{item.title}</span>
                    </div>
                    <span className="tp-info-text" style={{ paddingLeft:32 }}>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── GALLERY ── */}
            <div className="tp-sec">
              <span className="tp-eyebrow">From the route</span>
              <h2 className="tp-sec-title">Photo Gallery</h2>
              <div className="tp-gallery">
                {tour.gallery.map((img, i) => (
                  <div key={i} className="tp-gal-cell" onClick={() => setGalleryOpen(i)}>
                    <Image src={img} alt={`Photo ${i + 1}`} fill style={{ objectFit:"cover" }} />
                    <div className="tp-gal-over">🔍</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── REVIEWS ── */}
            <div className="tp-sec">
              <span className="tp-eyebrow">What people are saying</span>
              <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:22, flexWrap:"wrap", gap:10 }}>
                <h2 className="tp-sec-title" style={{ margin:0 }}>Reviews</h2>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <div style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"2.2rem", color:"#FF5C1A" }}>{tour.rating}</div>
                  <div>
                    <div style={{ display:"flex", gap:2 }}>{Array(5).fill(null).map((_,i)=><span key={i} style={{ color:"#FFD23F", fontSize:"0.95rem" }}>★</span>)}</div>
                    <div style={{ fontWeight:700, fontSize:"0.72rem", color:"rgba(26,26,46,0.38)" }}>{tour.reviewCount} reviews</div>
                  </div>
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {tour.reviews.map((r, i) => (
                  <div key={i} className="tp-review">
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:9 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                        <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(255,92,26,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.15rem" }}>{r.flag}</div>
                        <div>
                          <div style={{ fontWeight:800, fontSize:"0.86rem" }}>{r.name}</div>
                          <div style={{ fontWeight:600, fontSize:"0.7rem", color:"rgba(26,26,46,0.38)" }}>{r.date}</div>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:2 }}>{Array(r.stars).fill(null).map((_,j)=><span key={j} style={{ color:"#FFD23F", fontSize:"0.9rem" }}>★</span>)}</div>
                    </div>
                    <p style={{ fontWeight:700, fontSize:"0.86rem", color:"rgba(26,26,46,0.68)", lineHeight:1.65, margin:0 }}>"{r.text}"</p>
                    <div style={{ marginTop:9, fontWeight:800, fontSize:"0.7rem", color:"#FF5C1A" }}>✓ Verified booking · {v.typeBadgeLabel}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>{/* /left */}

          {/* ── BOOKING SIDEBAR ── */}
          <div>
            <div className="tp-book" ref={bookingRef}>

              {/* Rating */}
              <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:16 }}>
                <div style={{ display:"flex", gap:2 }}>{Array(5).fill(null).map((_,i)=><span key={i} style={{ color:"#FFD23F", fontSize:"0.85rem" }}>★</span>)}</div>
                <span style={{ fontWeight:800, fontSize:"0.78rem" }}>{tour.rating}</span>
                <span style={{ fontWeight:700, fontSize:"0.72rem", color:"rgba(26,26,46,0.38)" }}>· {tour.reviewCount} reviews</span>
              </div>

              {/* Price */}
              <div className="tp-price-row">
                <span className="tp-price-big">${v.price}</span>
                <span className="tp-price-unit">/ {v.priceUnit}</span>
              </div>
              {v.priceNote && <div className="tp-price-note">{v.priceNote}</div>}

              {/* ── GROUP: date picker + guest counter ── */}
              {!isPrivate && (
                <>
                  <div style={{ fontWeight:800, fontSize:"0.72rem", letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(26,26,46,0.38)", marginBottom:8 }}>
                    Select a date
                  </div>
                  <div className="tp-date-grid">
                    {v.nextDates.map(d => (
                      <button key={d} className={`tp-date-btn${selectedDate === d ? " is-sel" : ""}`} onClick={() => setSelectedDate(d)}>{d}</button>
                    ))}
                    <button className="tp-date-btn" style={{ gridColumn:"span 1", color:"rgba(26,26,46,0.38)" }}>More →</button>
                  </div>

                  <div className="tp-guest-row">
                    <span className="tp-guest-lbl">👥 Guests</span>
                    <div className="tp-guest-ctrl">
                      <button className="tp-guest-btn" onClick={() => setGuests(Math.max(1, guests - 1))}>−</button>
                      <span className="tp-guest-n">{guests}</span>
                      <button className="tp-guest-btn" onClick={() => setGuests(Math.min(v.maxGuests, guests + 1))}>+</button>
                    </div>
                  </div>
                </>
              )}

              {/* ── PRIVATE: custom date flow ── */}
              {isPrivate && (
                <div className="tp-private-date">
                  <div className="tp-private-date-title">📅 Pick any date that works for you</div>
                  <div className="tp-private-date-desc">
                    Private tours run any day of the week. Tell us your preferred date when booking and we'll confirm within 2 hours.
                  </div>
                </div>
              )}

              {/* Total */}
              <div className="tp-total-row">
                <span className="tp-total-lbl">
                  {isPrivate
                    ? `Flat rate · ${v.priceNote}`
                    : `$${v.price} × ${guests} ${guests === 1 ? "person" : "people"}`
                  }
                </span>
                <span className="tp-total-val">${totalPrice}</span>
              </div>

              {/* CTA */}
              <button className="tp-book-btn">
                {isPrivate ? "Request This Date 🧭" : `Book Now — ${selectedDate} 🚀`}
              </button>

              <div className="tp-trust">
                <span>🔒 Secure checkout</span>
                <span>↩ Free cancellation</span>
              </div>

              {/* Sidebar includes */}
              <div className="tp-side-inc">
                <div style={{ fontWeight:800, fontSize:"0.68rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(26,26,46,0.32)", marginBottom:9 }}>Included in price</div>
                {tour.included.map((item, i) => (
                  <div key={i} className="tp-side-inc-item">{item}</div>
                ))}
              </div>

              {/* Contact link */}
              <div style={{ marginTop:18, paddingTop:16, borderTop:"1px solid rgba(26,26,46,0.07)", textAlign:"center" }}>
                <div style={{ fontWeight:700, fontSize:"0.78rem", color:"rgba(26,26,46,0.42)", marginBottom:9 }}>Questions? We reply in under 2 hours</div>
                <Link href="/about#contact" style={{ fontWeight:900, fontSize:"0.83rem", color:"#FF5C1A", display:"inline-flex", alignItems:"center", gap:5 }}>
                  💬 Contact us
                </Link>
              </div>
            </div>

            {/* Share / Save */}
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              {["🔗 Share", "🤍 Save"].map(label => (
                <button key={label} style={{ flex:1, fontFamily:"'Nunito',sans-serif", fontWeight:800, fontSize:"0.8rem", padding:"11px", borderRadius:11, border:"2px solid rgba(26,26,46,0.09)", background:"white", cursor:"pointer", color:"rgba(26,26,46,0.55)", transition:"all 0.18s" }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

        </div>{/* /body */}

        {/* ══ FLOATING BAR ══ */}
        <div className={`tp-float${floatVisible ? " is-vis" : ""}`}>
          <div>
            <div className="tp-float-name">{v.typeBadgeLabel}: {tour.name}</div>
            <div className="tp-float-meta">⭐ {tour.rating} · {tour.duration} · Departs 09:00 AM</div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div>
              <span className="tp-float-price">${v.price}</span>
              <span style={{ fontWeight:700, fontSize:"0.72rem", color:"rgba(26,26,46,0.42)", marginLeft:4 }}>/ {v.priceUnit}</span>
            </div>
            <button className="tp-book-btn" style={{ width:"auto", padding:"11px 22px", animation:"none" }} onClick={scrollToBooking}>
              {isPrivate ? "Request Date 🧭" : "Book Now 🚀"}
            </button>
          </div>
        </div>

        {/* ══ LIGHTBOX ══ */}
        {galleryOpen !== null && (
          <div className="tp-lb" onClick={() => setGalleryOpen(null)}>
            <div className="tp-lb-inner" onClick={e => e.stopPropagation()} style={{ height:"70vh" }}>
              <button className="tp-lb-close" onClick={() => setGalleryOpen(null)}>✕</button>
              <Image src={tour.gallery[galleryOpen]} alt="Gallery photo" fill style={{ objectFit:"contain" }} />
            </div>
          </div>
        )}

      </div>
    </>
  );
}