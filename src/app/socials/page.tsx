"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const posts = [
  { id:1, user:"aventura_mia", flag:"🇩🇪", avatar:"M", avatarColor:"#FF5C1A",
    image:"https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=600&q=80",
    caption:"Finally did it 🏔️ Kazbegi summit with ApexQuests — views had me speechless!!",
    likes:342, tour:"Kazbegi Group Hike", time:"2d", tall:false },
  { id:2, user:"wandering_james", flag:"🇬🇧", avatar:"J", avatarColor:"#00C9A7",
    image:"https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=600&q=80",
    caption:"Tbilisi at night hits different 🌆✨ 10/10 would come back every year",
    likes:218, tour:"Tbilisi Night Tour", time:"4d", tall:true },
  { id:3, user:"lea_explores", flag:"🇫🇷", avatar:"L", avatarColor:"#E1306C",
    image:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80",
    caption:"Svaneti looked like another planet 🏔️🌿 Nobody told me Georgia was THIS beautiful",
    likes:509, tour:"Svaneti Private Trek", time:"1w", tall:false },
  { id:4, user:"tomoki.go", flag:"🇯🇵", avatar:"T", avatarColor:"#7C3AED",
    image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    caption:"Our guide knew every single hidden trail 💎 Private tour was 1000% worth it",
    likes:167, tour:"Tusheti 4x4", time:"1w", tall:false },
  { id:5, user:"sara.adventures", flag:"🇺🇸", avatar:"S", avatarColor:"#FFD23F",
    image:"https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=600&q=80",
    caption:"Georgia wine + ancient monastery = perfect day 🍷🏛️ already planning my return",
    likes:289, tour:"Wine Country Tour", time:"2w", tall:false },
  { id:6, user:"max.on.the.road", flag:"🇦🇺", avatar:"M", avatarColor:"#059669",
    image:"https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=600&q=80",
    caption:"Zip-line over Ananuri reservoir 😂🎢 heart rate is still up from yesterday",
    likes:401, tour:"Zip-line Ananuri", time:"2w", tall:false },
];

const ytVideos = [
  { id:"v1", title:"Kazbegi in 60 Seconds 🏔️", views:"84K", duration:"1:02",
    thumb:"https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80", featured:true },
  { id:"v2", title:"Georgia Wine Caves Full Tour 🍷", views:"52K", duration:"8:34",
    thumb:"https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=500&q=80", featured:false },
  { id:"v3", title:"Rafting the Aragvi River 🌊", views:"61K", duration:"4:17",
    thumb:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=500&q=80", featured:false },
  { id:"v4", title:"Medieval Svaneti Towers 🏰", views:"39K", duration:"12:08",
    thumb:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80", featured:false },
];

const reels = [
  { id:"r1", caption:"POV: you just summited Kazbegi 🏔️", plays:"1.2M", likes:"94K",
    thumb:"https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=400&q=80" },
  { id:"r2", caption:"Georgia food tour in 30 secs 🍽️", plays:"840K", likes:"71K",
    thumb:"https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80" },
  { id:"r3", caption:"The most underrated country 🇬🇪", plays:"3.1M", likes:"220K",
    thumb:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80" },
  { id:"r4", caption:"Solo travel to Georgia 🎒✈️", plays:"620K", likes:"48K",
    thumb:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80" },
];

const discordChannels = [
  { name:"general-chat", desc:"Say hi and meet fellow adventurers!", online:142, emoji:"👋" },
  { name:"trip-planning", desc:"Advice, itineraries, questions", online:89, emoji:"🗺️" },
  { name:"photo-dump", desc:"Share your Georgia pics", online:203, emoji:"📸" },
  { name:"deals-and-drops", desc:"First access to discounts & new tours", online:317, emoji:"🔥" },
  { name:"georgia-tips", desc:"Visas, weather, food, currency", online:67, emoji:"💡" },
];

const discordMessages = [
  { emoji:"🏔️", user:"giorgi_guide", role:"GUIDE", roleColor:"#FF5C1A",
    msg:"Welcome everyone! New Kazbegi dates just dropped 👀", time:"Today 9:14 AM" },
  { emoji:"🇩🇪", user:"mia_aventura", role:"MEMBER", roleColor:"#5865F2",
    msg:"Just booked my 3rd trip — Tusheti this time 🙏 ApexQuests never disappoints", time:"Today 10:02 AM" },
  { emoji:"🇬🇧", user:"james_wanders", role:"MEMBER", roleColor:"#5865F2",
    msg:"The #photo-dump channel is genuinely the most beautiful thing I follow online", time:"Today 10:45 AM" },
  { emoji:"✨", user:"nino_aq", role:"TEAM", roleColor:"#00C9A7",
    msg:"Dropping a 15% discount code in #deals-and-drops in 1 hour!! 🔥🔥", time:"Today 11:30 AM" },
];

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function IgIcon({ size=28 }:{ size?:number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs>
        <radialGradient id="ig" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497"/>
          <stop offset="45%" stopColor="#fd5949"/>
          <stop offset="60%" stopColor="#d6249f"/>
          <stop offset="90%" stopColor="#285AEB"/>
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig)"/>
      <circle cx="12" cy="12" r="4.5" stroke="white" strokeWidth="1.8" fill="none"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="white"/>
    </svg>
  );
}

function DcIcon({ size=28 }:{ size?:number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#5865F2"/>
      <path d="M16.1 7.3a10.8 10.8 0 0 0-2.7-.8l-.1.3c-1 .17-1.97.47-2.86.9A11.5 11.5 0 0 0 6 14.3c.87.65 1.84 1.16 2.87 1.5l.58-.8a7.1 7.1 0 0 1-1.12-.56l.27-.22A8.2 8.2 0 0 0 12 15.5c1.26 0 2.5-.3 3.6-.8l.27.22a7.1 7.1 0 0 1-1.12.55l.58.8c1.03-.34 2-.85 2.87-1.5a11.5 11.5 0 0 0-4.5-6.67 10.8 10.8 0 0 0-.6-.3zm-5.6 5.3c-.7 0-1.26-.64-1.26-1.42s.55-1.43 1.25-1.43 1.27.65 1.26 1.43c0 .78-.56 1.43-1.25 1.43zm4.5 0c-.7 0-1.25-.64-1.25-1.42s.55-1.43 1.25-1.43 1.26.65 1.25 1.43c0 .78-.55 1.43-1.25 1.43z" fill="white"/>
    </svg>
  );
}

function TtIcon({ size=28 }:{ size?:number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#010101"/>
      <path d="M17 8.5a4 4 0 0 1-2.33-.74v5.24a4.43 4.43 0 1 1-3.17-4.24v2.25a2.18 2.18 0 1 0 1.52 2.07V4h1.95c.16 1.37 1.1 2.48 2.46 2.62v1.88H17z" fill="white"/>
    </svg>
  );
}

function YtIcon({ size=28 }:{ size?:number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#FF0000"/>
      <path d="M19.6 8.4a2 2 0 0 0-1.4-1.4C16.88 6.6 12 6.6 12 6.6s-4.88 0-6.2.4a2 2 0 0 0-1.4 1.4C4 9.7 4 12 4 12s0 2.3.4 3.6a2 2 0 0 0 1.4 1.4c1.32.4 6.2.4 6.2.4s4.88 0 6.2-.4a2 2 0 0 0 1.4-1.4C20 14.3 20 12 20 12s0-2.3-.4-3.6z" fill="white"/>
      <path d="M10 14.5v-5l5 2.5-5 2.5z" fill="#FF0000"/>
    </svg>
  );
}

export default function SocialsPage() {
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [activeReel, setActiveReel] = useState(0);
  const [activeDcChannel, setActiveDcChannel] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveReel(p => (p + 1) % reels.length), 2800);
    return () => clearInterval(t);
  }, []);

  const toggleLike = (id: number) => {
    setLiked(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  return (
    <>
      <style>{`
        @keyframes float    { 0%,100%{transform:translateY(0) rotate(-1deg)} 50%{transform:translateY(-14px) rotate(1deg)} }
        @keyframes pulse    { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
        @keyframes heartPop { 0%{transform:scale(1)} 40%{transform:scale(1.55)} 100%{transform:scale(1)} }
        @keyframes marquee  { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes ttGlow   { 0%,100%{text-shadow:3px 0 0 #69C9D0,-3px 0 0 #EE1D52} 50%{text-shadow:5px 0 4px #69C9D0,-5px 0 4px #EE1D52} }
        @keyframes onlinePulse { 0%,100%{box-shadow:0 0 0 0 rgba(35,165,90,0.5)} 50%{box-shadow:0 0 0 6px rgba(35,165,90,0)} }

        /* ── Shared ── */
        .sec { padding:88px 24px; }
        .eyebrow { font-weight:800; font-size:0.75rem; letter-spacing:0.18em; text-transform:uppercase; display:block; margin-bottom:10px; }
        .sec-title { font-family:'Unbounded',sans-serif; font-weight:900; font-size:clamp(1.8rem,4vw,2.8rem); line-height:1.1; }
        .follow-btn {
          font-family:'Nunito',sans-serif; font-weight:900; font-size:0.92rem;
          padding:13px 28px; border-radius:999px; border:none; cursor:pointer;
          transition:transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s;
          display:inline-flex; align-items:center; gap:8px; text-decoration:none;
        }
        .follow-btn:hover { transform:translateY(-3px) scale(1.04); }

        /* ── Hero ── */
        .hero-bg {
          padding:88px 24px 80px; position:relative; overflow:hidden;
          background:linear-gradient(160deg,#0f0f1a 0%,#1a1a2e 60%,#12122a 100%);
        }
        .platform-pill {
          display:inline-flex; align-items:center; gap:10px;
          background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1);
          border-radius:999px; padding:10px 20px; cursor:pointer;
          transition:all 0.2s; text-decoration:none; color:white;
          font-weight:800; font-size:0.85rem;
        }
        .platform-pill:hover { background:rgba(255,255,255,0.12); transform:translateY(-2px); }

        /* ── Instagram ── */
        .ig-card {
          background:white; border-radius:18px; overflow:hidden;
          box-shadow:0 4px 20px rgba(0,0,0,0.07);
          transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
          break-inside:avoid; margin-bottom:18px;
        }
        .ig-card:hover { transform:translateY(-6px); box-shadow:0 16px 40px rgba(0,0,0,0.12); }
        .masonry { columns:1; column-gap:18px; }
        @media(min-width:640px){ .masonry{columns:2} }
        @media(min-width:1024px){ .masonry{columns:3} }
        .like-btn { background:none; border:none; cursor:pointer; font-size:1.3rem; transition:transform 0.15s; padding:4px; line-height:1; }
        .like-btn:hover { transform:scale(1.25); }
        .like-btn.liked { animation:heartPop 0.3s ease; }

        /* ── TikTok ── */
        .tt-bg { background:#0a0a0a; }
        .reel-card {
          position:relative; border-radius:14px; overflow:hidden; cursor:pointer;
          transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
          aspect-ratio:9/16;
        }
        .reel-card:hover { transform:scale(1.04) rotate(-0.8deg); }
        .reel-card.reel-active { outline:3px solid #EE1D52; box-shadow:0 0 30px rgba(238,29,82,0.4); }
        .tt-stat { font-family:'Unbounded',sans-serif; font-weight:900; font-size:clamp(2.8rem,7vw,5.5rem); color:white; line-height:1; animation:ttGlow 2.5s ease-in-out infinite; }

        /* ── YouTube ── */
        .yt-bg { background:#f8f6f0; }
        .yt-card {
          background:white; border-radius:16px; overflow:hidden; cursor:pointer;
          box-shadow:0 4px 16px rgba(0,0,0,0.07);
          transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s;
        }
        .yt-card:hover { transform:translateY(-8px); box-shadow:0 20px 44px rgba(0,0,0,0.14); }
        .yt-thumb { position:relative; overflow:hidden; }
        .yt-thumb img { transition:transform 0.5s ease; }
        .yt-card:hover .yt-thumb img { transform:scale(1.07); }
        .yt-play {
          position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
          width:46px; height:46px; background:rgba(255,0,0,0.92); border-radius:50%;
          display:flex; align-items:center; justify-content:center; color:white; font-size:1rem;
          transition:transform 0.2s; box-shadow:0 4px 20px rgba(255,0,0,0.45);
        }
        .yt-card:hover .yt-play { transform:translate(-50%,-50%) scale(1.18); }

        /* ── Discord ── */
        .dc-bg { background:#1e1f23; }
        .dc-server { background:#2b2d31; border-radius:22px; overflow:hidden; border:1px solid rgba(255,255,255,0.06); box-shadow:0 24px 60px rgba(0,0,0,0.5); }
        .dc-channel {
          display:flex; align-items:center; gap:9px;
          padding:8px 10px; border-radius:7px; cursor:pointer;
          transition:background 0.15s; color:rgba(255,255,255,0.45);
          font-weight:700; font-size:0.82rem;
        }
        .dc-channel:hover, .dc-channel.dc-active { background:rgba(255,255,255,0.08); color:white; }
        .online-dot {
          width:8px; height:8px; border-radius:50%; background:#23a55a; flex-shrink:0; margin-left:auto;
          animation:onlinePulse 2s ease-in-out infinite;
        }

        /* ── Marquee ── */
        .mq-wrap { overflow:hidden; background:#FF5C1A; padding:11px 0; }
        .mq-track { display:flex; gap:0; animation:marquee 22s linear infinite; white-space:nowrap; }
      `}</style>

      {/* ══════════ HERO ══════════ */}
      <div className="hero-bg">
        <div style={{ position:"absolute", top:-100, right:-80, width:480, height:480, borderRadius:"60% 40% 70% 30%/50% 60% 40% 70%", background:"rgba(88,101,242,0.07)", animation:"float 9s ease-in-out infinite" }} />
        <div style={{ position:"absolute", bottom:-60, left:-60, width:300, height:300, borderRadius:"50%", background:"rgba(238,29,82,0.06)" }} />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,92,26,0.18)", borderRadius:999, padding:"6px 18px", marginBottom:24 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:"#FF5C1A", display:"inline-block", animation:"pulse 1.5s ease-in-out infinite" }} />
            <span style={{ fontWeight:800, fontSize:"0.72rem", color:"#FF5C1A", letterSpacing:"0.15em", textTransform:"uppercase" }}>Join the community</span>
          </div>

          <h1 style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"clamp(2.5rem,7vw,5.2rem)", color:"white", lineHeight:1.05, letterSpacing:"-0.03em", marginBottom:18 }}>
            Follow the<br /><span style={{ color:"#FF5C1A" }}>Adventure 🔥</span>
          </h1>
          <p style={{ fontWeight:700, color:"rgba(255,255,255,0.5)", fontSize:"1.05rem", maxWidth:520, margin:"0 auto 40px", lineHeight:1.7 }}>
            Daily Georgia content across four platforms. Catch us wherever you hang out — and come hang with 1,200+ adventurers on Discord.
          </p>

          {/* Platform pills */}
          <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap", marginBottom:36 }}>
            {[
              { href:"#instagram", icon:<IgIcon size={20}/>, label:"@ApexQuests", stat:"18.4K", statColor:"#E1306C" },
              { href:"#tiktok", icon:<TtIcon size={20}/>, label:"@ApexQuests", stat:"3.1M plays", statColor:"#EE1D52" },
              { href:"#youtube", icon:<YtIcon size={20}/>, label:"ApexQuests", stat:"8.1K subs", statColor:"#FF0000" },
              { href:"#discord", icon:<DcIcon size={20}/>, label:"ApexQuests", stat:"1,200 members", statColor:"#5865F2" },
            ].map(p => (
              <a key={p.href} href={p.href} className="platform-pill">
                {p.icon} {p.label}
                <span style={{ opacity:.4 }}>·</span>
                <span style={{ color:p.statColor }}>{p.stat}</span>
              </a>
            ))}
          </div>

          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {["#ApexQuests","#GeorgiaTravel","#CaucasusAdventure","#VisitGeorgia"].map(t => (
              <span key={t} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.09)", color:"rgba(255,255,255,0.65)", borderRadius:999, padding:"5px 14px", fontWeight:800, fontSize:"0.8rem" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Marquee ── */}
      <div className="mq-wrap">
        <div className="mq-track">
          {Array(20).fill(null).map((_,i) => (
            <span key={i} style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:700, fontSize:"0.82rem", color:"rgba(255,255,255,0.85)", letterSpacing:"0.08em", paddingRight:36 }}>
              {i%4===0?"📸 INSTAGRAM":i%4===1?"🎵 TIKTOK":i%4===2?"▶️ YOUTUBE":"💬 DISCORD"}&nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ══════════ INSTAGRAM ══════════ */}
      <section id="instagram" className="sec" style={{ background:"#FFFCF5" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:20, marginBottom:48 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <IgIcon size={38} />
                <div>
                  <div style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"1.4rem", background:"linear-gradient(45deg,#f09433,#dc2743,#bc1888)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>Instagram</div>
                  <div style={{ fontWeight:700, fontSize:"0.8rem", color:"rgba(26,26,46,0.4)" }}>@ApexQuests · 18.4K followers</div>
                </div>
              </div>
              <h2 className="sec-title">Real moments,<br /><span style={{ background:"linear-gradient(45deg,#f09433,#dc2743,#bc1888)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>real adventurers</span></h2>
            </div>
            <a href="https://instagram.com/apexquests" target="_blank" rel="noopener noreferrer"
              className="follow-btn"
              style={{ background:"linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", color:"white", boxShadow:"0 6px 20px rgba(220,39,67,0.35)" }}>
              <IgIcon size={20}/> Follow on Instagram
            </a>
          </div>

          {/* Masonry */}
          <div className="masonry">
            {posts.map(post => (
              <div key={post.id} className="ig-card">
                <div style={{ padding:"12px 14px 8px", display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:32, height:32, borderRadius:"50%", background:post.avatarColor, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:"0.78rem", color:"white", flexShrink:0, border:"2px solid white", boxShadow:"0 2px 8px rgba(0,0,0,0.12)" }}>{post.avatar}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:800, fontSize:"0.8rem" }}>{post.user} {post.flag}</div>
                    <div style={{ fontWeight:600, fontSize:"0.65rem", color:"rgba(26,26,46,0.4)" }}>{post.time} · via ApexQuests</div>
                  </div>
                  <IgIcon size={16}/>
                </div>
                <div style={{ position:"relative", height: post.tall ? 300 : 220, overflow:"hidden" }}>
                  <Image src={post.image} alt={post.caption} fill style={{ objectFit:"cover" }}/>
                </div>
                <div style={{ padding:"10px 14px 14px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                    <button className={`like-btn${liked.has(post.id)?" liked":""}`} onClick={() => toggleLike(post.id)}>
                      {liked.has(post.id)?"❤️":"🤍"}
                    </button>
                    <span style={{ fontWeight:800, fontSize:"0.75rem", color:"rgba(26,26,46,0.45)" }}>{liked.has(post.id)?post.likes+1:post.likes} likes</span>
                  </div>
                  <p style={{ fontWeight:700, fontSize:"0.8rem", color:"#1a1a2e", lineHeight:1.5, margin:0 }}>
                    <span style={{ fontWeight:900 }}>{post.user}</span> {post.caption}
                  </p>
                  <div style={{ marginTop:7, fontWeight:800, fontSize:"0.7rem", color:"#E1306C" }}>📍 {post.tour}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:"center", marginTop:36, padding:"28px 24px", background:"linear-gradient(135deg,rgba(240,148,51,0.07),rgba(188,24,136,0.07))", borderRadius:18, border:"1px dashed rgba(188,24,136,0.18)" }}>
            <p style={{ fontWeight:700, color:"rgba(26,26,46,0.55)", marginBottom:14, fontSize:"0.92rem" }}>
              🤳 Tag <strong style={{ color:"#dc2743" }}>@ApexQuests</strong> and <strong style={{ color:"#dc2743" }}>#ApexQuests</strong> to be featured here!
            </p>
            <a href="https://instagram.com/apexquests" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, padding:"11px 26px", borderRadius:999, background:"linear-gradient(45deg,#f09433,#dc2743,#bc1888)", color:"white", display:"inline-block", fontSize:"0.9rem", boxShadow:"0 4px 16px rgba(188,24,136,0.3)" }}>
              Open Instagram →
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ TIKTOK ══════════ */}
      <section id="tiktok" className="sec tt-bg">
        <div className="max-w-5xl mx-auto">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:20, marginBottom:48 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <TtIcon size={38}/>
                <div>
                  <div style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"1.4rem", color:"white" }}>TikTok</div>
                  <div style={{ fontWeight:700, fontSize:"0.8rem", color:"rgba(255,255,255,0.3)" }}>@ApexQuests · 3.1M total plays</div>
                </div>
              </div>
              <h2 className="sec-title" style={{ color:"white" }}>Short clips,<br /><span style={{ color:"#EE1D52" }}>big vibes</span></h2>
            </div>
            <a href="https://tiktok.com/@apexquests" target="_blank" rel="noopener noreferrer"
              className="follow-btn"
              style={{ background:"#EE1D52", color:"white", boxShadow:"0 6px 20px rgba(238,29,82,0.4)" }}>
              <TtIcon size={20}/> Follow on TikTok
            </a>
          </div>

          {/* Stats row */}
          <div style={{ display:"flex", gap:36, marginBottom:44, flexWrap:"wrap" }}>
            {[["3.1M","Total plays"],["220K","Most liked"],["48","Videos"]].map(([n,l]) => (
              <div key={l}>
                <div className="tt-stat">{n}</div>
                <div style={{ fontWeight:700, fontSize:"0.8rem", color:"rgba(255,255,255,0.3)", marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Reels */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {reels.map((r,i) => (
              <div key={r.id} className={`reel-card${i===activeReel?" reel-active":""}`} onClick={() => setActiveReel(i)}>
                <Image src={r.thumb} alt={r.caption} fill style={{ objectFit:"cover", filter:"brightness(0.65)" }}/>
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,0.8) 0%,transparent 55%)" }}/>
                <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:42, height:42, borderRadius:"50%", background:"rgba(255,255,255,0.12)", border:"2px solid rgba(255,255,255,0.55)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:"1rem" }}>▶</div>
                {i===activeReel && <div style={{ position:"absolute", top:10, right:10, background:"#EE1D52", borderRadius:999, padding:"2px 8px", fontSize:"0.62rem", fontWeight:800, color:"white" }}>TRENDING</div>}
                <div style={{ position:"absolute", bottom:10, left:10, right:10 }}>
                  <div style={{ fontWeight:700, fontSize:"0.72rem", color:"white", lineHeight:1.4, marginBottom:5 }}>{r.caption}</div>
                  <div style={{ display:"flex", gap:8 }}>
                    <span style={{ fontWeight:800, fontSize:"0.68rem", color:"rgba(255,255,255,0.65)" }}>▶ {r.plays}</span>
                    <span style={{ fontWeight:800, fontSize:"0.68rem", color:"#EE1D52" }}>❤️ {r.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:"center", marginTop:36, padding:"28px 24px", background:"rgba(255,255,255,0.04)", borderRadius:18, border:"1px solid rgba(238,29,82,0.2)" }}>
            <p style={{ fontWeight:700, color:"rgba(255,255,255,0.4)", marginBottom:14, fontSize:"0.92rem" }}>
              🎵 Duet our videos or stitch your own Georgia content — tag <strong style={{ color:"#EE1D52" }}>@ApexQuests</strong>!
            </p>
            <a href="https://tiktok.com/@apexquests" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, padding:"11px 26px", borderRadius:999, background:"#EE1D52", color:"white", display:"inline-block", fontSize:"0.9rem", boxShadow:"0 4px 16px rgba(238,29,82,0.4)" }}>
              Open TikTok →
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ YOUTUBE ══════════ */}
      <section id="youtube" className="sec yt-bg">
        <div className="max-w-5xl mx-auto">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:20, marginBottom:48 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <YtIcon size={38}/>
                <div>
                  <div style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"1.4rem", color:"#1a1a2e" }}>YouTube</div>
                  <div style={{ fontWeight:700, fontSize:"0.8rem", color:"rgba(26,26,46,0.4)" }}>ApexQuests · 8.1K subscribers</div>
                </div>
              </div>
              <h2 className="sec-title">Full-length<br /><span style={{ color:"#FF0000" }}>travel docs</span></h2>
            </div>
            <a href="https://youtube.com/@apexquests" target="_blank" rel="noopener noreferrer"
              className="follow-btn"
              style={{ background:"#FF0000", color:"white", boxShadow:"0 6px 20px rgba(255,0,0,0.35)" }}>
              <YtIcon size={20}/> Subscribe
            </a>
          </div>

          {/* Featured + 3 small */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {/* Big featured */}
            <div className="yt-card" style={{ gridRow:"span 2" }}>
              <div className="yt-thumb" style={{ height:240 }}>
                <Image src={ytVideos[0].thumb} alt={ytVideos[0].title} fill style={{ objectFit:"cover" }}/>
                <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.25)" }}/>
                <div className="yt-play">▶</div>
                <div style={{ position:"absolute", bottom:10, right:10, background:"rgba(0,0,0,0.78)", color:"white", borderRadius:6, padding:"2px 8px", fontSize:"0.7rem", fontWeight:700 }}>{ytVideos[0].duration}</div>
                <div style={{ position:"absolute", top:10, left:10, background:"#FF0000", color:"white", borderRadius:999, padding:"3px 10px", fontSize:"0.65rem", fontWeight:800 }}>FEATURED</div>
              </div>
              <div style={{ padding:"16px 18px 18px" }}>
                <h3 style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:700, fontSize:"0.95rem", marginBottom:8, color:"#1a1a2e", lineHeight:1.3 }}>{ytVideos[0].title}</h3>
                <span style={{ fontWeight:700, fontSize:"0.78rem", color:"rgba(26,26,46,0.4)" }}>▶ {ytVideos[0].views} views</span>
              </div>
            </div>
            {/* 3 small horizontal */}
            {ytVideos.slice(1).map(v => (
              <div key={v.id} className="yt-card" style={{ display:"flex", overflow:"hidden" }}>
                <div className="yt-thumb" style={{ width:130, height:"100%", flexShrink:0 }}>
                  <Image src={v.thumb} alt={v.title} fill style={{ objectFit:"cover" }}/>
                  <div className="yt-play" style={{ width:34, height:34, fontSize:"0.85rem" }}>▶</div>
                  <div style={{ position:"absolute", bottom:5, right:5, background:"rgba(0,0,0,0.78)", color:"white", borderRadius:4, padding:"1px 6px", fontSize:"0.62rem", fontWeight:700 }}>{v.duration}</div>
                </div>
                <div style={{ padding:"14px 16px" }}>
                  <h3 style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:700, fontSize:"0.8rem", marginBottom:8, color:"#1a1a2e", lineHeight:1.4 }}>{v.title}</h3>
                  <span style={{ fontWeight:700, fontSize:"0.72rem", color:"rgba(26,26,46,0.4)" }}>▶ {v.views} views</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:"center", padding:"28px 24px", background:"rgba(255,0,0,0.04)", borderRadius:18, border:"1px solid rgba(255,0,0,0.1)" }}>
            <p style={{ fontWeight:700, color:"rgba(26,26,46,0.5)", marginBottom:14, fontSize:"0.92rem" }}>
              🔔 Subscribe and hit the bell — new Georgia travel docs every week
            </p>
            <a href="https://youtube.com/@apexquests" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, padding:"11px 26px", borderRadius:999, background:"#FF0000", color:"white", display:"inline-block", fontSize:"0.9rem", boxShadow:"0 4px 16px rgba(255,0,0,0.3)" }}>
              View Full Channel →
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ DISCORD ══════════ */}
      <section id="discord" className="sec dc-bg">
        <div className="max-w-5xl mx-auto">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:20, marginBottom:48 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <DcIcon size={38}/>
                <div>
                  <div style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"1.4rem", color:"white" }}>Discord</div>
                  <div style={{ fontWeight:700, fontSize:"0.8rem", color:"rgba(255,255,255,0.3)" }}>ApexQuests · 1,200 members</div>
                </div>
              </div>
              <h2 className="sec-title" style={{ color:"white" }}>The real-time<br /><span style={{ color:"#5865F2" }}>community hub</span></h2>
            </div>
            <a href="https://discord.gg/apexquests" target="_blank" rel="noopener noreferrer"
              className="follow-btn"
              style={{ background:"#5865F2", color:"white", boxShadow:"0 6px 20px rgba(88,101,242,0.45)" }}>
              <DcIcon size={20}/> Join the Server
            </a>
          </div>

          {/* Fake Discord UI */}
          <div className="dc-server">
            <div style={{ display:"flex", minHeight:460 }}>
              {/* Sidebar */}
              <div style={{ width:200, background:"#2b2d31", padding:"16px 8px", borderRight:"1px solid rgba(255,255,255,0.05)", flexShrink:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16, padding:"0 8px 12px", borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ width:36, height:36, borderRadius:12, background:"linear-gradient(135deg,#FF5C1A,#FF6B9D)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem" }}>🏔️</div>
                  <div style={{ fontWeight:900, fontSize:"0.82rem", color:"white" }}>ApexQuests</div>
                </div>
                <div style={{ fontWeight:700, fontSize:"0.65rem", color:"rgba(255,255,255,0.28)", padding:"0 8px 6px", letterSpacing:"0.1em", textTransform:"uppercase" }}>Text Channels</div>
                {discordChannels.map((ch, i) => (
                  <div key={ch.name} className={`dc-channel${i===activeDcChannel?" dc-active":""}`}
                    onMouseEnter={() => setActiveDcChannel(i)}
                    onMouseLeave={() => setActiveDcChannel(0)}
                  >
                    <span style={{ fontSize:"0.85rem" }}>{ch.emoji}</span>
                    <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", flex:1 }}>
                      {ch.name}
                    </span>
                    <div className="online-dot"/>
                  </div>
                ))}
                {/* Online count */}
                <div style={{ margin:"14px 6px 0", padding:"12px", borderRadius:10, background:"rgba(88,101,242,0.12)", border:"1px solid rgba(88,101,242,0.22)" }}>
                  <div style={{ fontWeight:700, fontSize:"0.62rem", color:"rgba(255,255,255,0.28)", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.1em" }}>Online now</div>
                  <div style={{ fontFamily:"'Unbounded',sans-serif", fontWeight:900, fontSize:"1.5rem", color:"#23a55a" }}>{discordChannels[activeDcChannel]?.online ?? 142}</div>
                  <div style={{ fontWeight:600, fontSize:"0.65rem", color:"rgba(255,255,255,0.28)", marginTop:2 }}>in #{discordChannels[activeDcChannel]?.name ?? "general-chat"}</div>
                </div>
              </div>

              {/* Chat */}
              <div style={{ flex:1, background:"#313338", padding:"22px 24px", display:"flex", flexDirection:"column" }}>
                <div style={{ marginBottom:20, paddingBottom:14, borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
                    <span style={{ fontSize:"1rem" }}>{discordChannels[activeDcChannel]?.emoji}</span>
                    <span style={{ fontWeight:900, fontSize:"0.95rem", color:"white" }}>#{discordChannels[activeDcChannel]?.name}</span>
                  </div>
                  <div style={{ fontWeight:600, fontSize:"0.78rem", color:"rgba(255,255,255,0.32)" }}>{discordChannels[activeDcChannel]?.desc}</div>
                </div>
                <div style={{ flex:1, display:"flex", flexDirection:"column", gap:18 }}>
                  {discordMessages.map((m,i) => (
                    <div key={i} style={{ display:"flex", gap:12 }}>
                      <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(255,255,255,0.07)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem", flexShrink:0 }}>{m.emoji}</div>
                      <div>
                        <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:4 }}>
                          <span style={{ fontWeight:800, fontSize:"0.85rem", color:"white" }}>{m.user}</span>
                          <span style={{ fontWeight:800, fontSize:"0.6rem", background:m.roleColor+"22", color:m.roleColor, borderRadius:4, padding:"1px 6px" }}>{m.role}</span>
                          <span style={{ fontWeight:600, fontSize:"0.67rem", color:"rgba(255,255,255,0.22)" }}>{m.time}</span>
                        </div>
                        <div style={{ fontWeight:600, fontSize:"0.85rem", color:"rgba(255,255,255,0.72)", lineHeight:1.5 }}>{m.msg}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Message input hint */}
                <div style={{ marginTop:18, display:"flex", alignItems:"center", gap:12, background:"rgba(255,255,255,0.05)", borderRadius:10, padding:"11px 16px", border:"1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ color:"rgba(255,255,255,0.22)", fontWeight:700, fontSize:"0.88rem", flex:1 }}>Join the server to chat in #{discordChannels[activeDcChannel]?.name}...</span>
                  <a href="https://discord.gg/apexquests" target="_blank" rel="noopener noreferrer"
                    style={{ fontFamily:"'Nunito',sans-serif", fontWeight:800, fontSize:"0.78rem", background:"#5865F2", color:"white", borderRadius:8, padding:"6px 14px", whiteSpace:"nowrap", textDecoration:"none" }}>
                    Join →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Perks */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { icon:"🔥", title:"Exclusive Deals", desc:"Members-only discounts in #deals-and-drops" },
              { icon:"🗺️", title:"Trip Planning", desc:"Advice from 1,200+ Georgia travelers" },
              { icon:"📸", title:"Photo Sharing", desc:"Share your shots and get inspired" },
              { icon:"🎙️", title:"Live Q&As", desc:"Monthly voice chats with our guides" },
            ].map(p => (
              <div key={p.title} style={{ background:"rgba(255,255,255,0.04)", borderRadius:16, padding:"18px 16px", border:"1px solid rgba(88,101,242,0.15)" }}>
                <div style={{ fontSize:"1.7rem", marginBottom:10 }}>{p.icon}</div>
                <div style={{ fontWeight:800, fontSize:"0.85rem", color:"white", marginBottom:6 }}>{p.title}</div>
                <div style={{ fontWeight:600, fontSize:"0.76rem", color:"rgba(255,255,255,0.32)", lineHeight:1.5 }}>{p.desc}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:"center", marginTop:36 }}>
            <a href="https://discord.gg/apexquests" target="_blank" rel="noopener noreferrer"
              className="follow-btn"
              style={{ background:"#5865F2", color:"white", boxShadow:"0 8px 28px rgba(88,101,242,0.45)", fontSize:"1rem", padding:"15px 38px" }}>
              <DcIcon size={22}/> Join 1,200+ adventurers on Discord
            </a>
          </div>
        </div>
      </section>
    </>
  );
}