"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

const team = [
  {
    name: "Giorgi Beridze",
    role: "Founder & Head Guide",
    emoji: "🏔️",
    bg: "#00C9A7",
    bio: "Born in Kazbegi, Giorgi has been hiking the Caucasus since age 8. Certified mountain guide with 15+ years of experience.",
    tours: 1200,
    flag: "🇬🇪",
  },
  {
    name: "Nino Kvaratskhelia",
    role: "Experience Designer",
    emoji: "✨",
    bg: "#FF6B9D",
    bio: "Ex-travel journalist turned adventure curator. Nino finds the experiences that don't exist in any guidebook.",
    tours: 340,
    flag: "🇬🇪",
  },
  {
    name: "Alex Müller",
    role: "Guest Experience Lead",
    emoji: "💬",
    bg: "#FFD23F",
    bio: "From Munich, Alex moved to Tbilisi after one ApexQuests tour. Now he makes sure every guest feels like family.",
    tours: 0,
    flag: "🇩🇪",
  },
  {
    name: "Tamuna Gogoladze",
    role: "Culture & History Guide",
    emoji: "🏛️",
    bg: "#7C3AED",
    bio: "PhD in Georgian history. Tamuna turns every tour into a time travel experience through 4,000 years of culture.",
    tours: 580,
    flag: "🇬🇪",
  },
];

const values = [
  { icon: "🎉", title: "Fun is Non-Negotiable", desc: "We genuinely believe travel should be the most fun you've ever had. If you're not smiling, something's wrong — and we'll fix it." },
  { icon: "🌿", title: "Respect the Land", desc: "Georgia's wilderness is sacred. We travel light, leave nothing behind, and actively support local conservation efforts." },
  { icon: "🤝", title: "Local First", desc: "Every guide is Georgian. Every food stop is local. Every lari you spend goes back into the community, not a corporate pocket." },
  { icon: "💯", title: "Obsessive Quality", desc: "We test every route, vet every vendor, and iterate endlessly. Good enough is never good enough for ApexQuests." },
];

const timeline = [
  { year: "2019", event: "Misha leads his first unofficial tour of Tbilisi for 4 travelers from a hostel. Charges $10. Everyone loves it." },
  { year: "2020", event: "ApexQuests project beings from the ground up." },
  { year: "2021", event: "Started working with other agencies for experience" },
  { year: "2022", event: "Invites guests from the U.S.A for a complementery stay" },
  { year: "2024", event: "Word spreads, and it spread FAST" },
  { year: "2026", event: "ApexQuests made a foundation online" },
];

export default function AboutPage() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "", sent: false });

  const handleSend = () => {
    if (formState.name && formState.email && formState.message) {
      setFormState((p) => ({ ...p, sent: true }));
    }
  };

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-12px) rotate(2deg); }
        }
        .about-hero {
          background: #FFFCF5;
          padding: 80px 24px 60px;
          position: relative;
          overflow: hidden;
        }
        .team-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.07);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
        }
        .team-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 50px rgba(0,0,0,0.13);
        }
        .value-card {
          background: white;
          border-radius: 20px;
          padding: 28px 24px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .value-card:hover {
          transform: translateY(-6px) rotate(-0.5deg);
        }
        .timeline-dot {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #FF5C1A;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Unbounded', sans-serif;
          font-weight: 900;
          font-size: 0.75rem;
          color: white;
          flex-shrink: 0;
          box-shadow: 0 4px 14px rgba(255,92,26,0.35);
        }
        .contact-input {
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          padding: 14px 16px;
          border-radius: 14px;
          border: 2px solid rgba(26,26,46,0.1);
          background: white;
          color: #1a1a2e;
          font-size: 0.95rem;
          outline: none;
          width: 100%;
          transition: border-color 0.2s;
        }
        .contact-input:focus {
          border-color: #FF5C1A;
        }
        .contact-textarea {
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          padding: 14px 16px;
          border-radius: 14px;
          border: 2px solid rgba(26,26,46,0.1);
          background: white;
          color: #1a1a2e;
          font-size: 0.95rem;
          outline: none;
          width: 100%;
          resize: vertical;
          min-height: 120px;
          transition: border-color 0.2s;
        }
        .contact-textarea:focus {
          border-color: #FF5C1A;
        }
        .send-btn {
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
          width: 100%;
        }
        .send-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(255,92,26,0.5);
        }
        .wavy-divider {
          width: 100%;
          height: 60px;
          overflow: hidden;
          line-height: 0;
        }
      `}</style>

      {/* Hero */}
      <div className="about-hero">
        <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "60% 40% 70% 30% / 50% 60% 40% 70%", background: "rgba(0,201,167,0.08)" }} />
        <div style={{ position: "absolute", bottom: 20, left: -60, width: 250, height: 250, borderRadius: "50%", background: "rgba(255,210,63,0.12)" }} />

        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span style={{ fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FF5C1A", display: "block", marginBottom: 12 }}>Our story</span>
            <h1 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 20 }}>
              We're just people<br />
              <span style={{ color: "#FF5C1A" }}>obsessed with</span><br />
              Georgia 🇬🇪
            </h1>
            <p style={{ fontWeight: 700, fontSize: "1.05rem", color: "rgba(26,26,46,0.6)", lineHeight: 1.7, marginBottom: 28 }}>
              ApexQuests started in 2019 as a guy with hiking boots and a dream. Today we're a team of passionate locals and global adventurers united by one belief: Georgia is the best-kept secret on the planet, and we're here to share it.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/activities" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "0.95rem", padding: "14px 28px", borderRadius: 999, background: "#FF5C1A", color: "white", display: "inline-block", boxShadow: "0 4px 16px rgba(255,92,26,0.35)" }}>
                Our Activities 🚀
              </Link>
              <a href="#contact" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "0.95rem", padding: "14px 28px", borderRadius: 999, background: "white", color: "#1a1a2e", display: "inline-block", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", border: "2px solid rgba(26,26,46,0.08)" }}>
                Say Hi 👋
              </a>
            </div>
          </div>

          {/* Images */}
          <div style={{ position: "relative", height: 420 }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: "78%", height: 300, borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.15)", animation: "float 5s ease-in-out infinite", border: "4px solid white" }}>
              <Image src="https://images.unsplash.com/photo-1559055469-c8e50bafb5e7?auto=format&fit=crop&w=700&q=80" alt="Team in mountains" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", bottom: 0, left: 0, width: "55%", height: 220, borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.15)", border: "4px solid white" }}>
              <Image src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=500&q=80" alt="Tbilisi" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", bottom: 30, right: 0, background: "#FFD23F", borderRadius: 20, padding: "14px 18px", boxShadow: "0 8px 24px rgba(255,210,63,0.4)", zIndex: 10 }}>
              <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "1.5rem", color: "#1a1a2e" }}>2019</div>
              <div style={{ fontWeight: 700, fontSize: "0.72rem", color: "rgba(26,26,46,0.6)", marginTop: 2 }}>founded in Tbilisi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <section style={{ padding: "80px 24px", background: "#f8f6f0" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FF5C1A", display: "block", marginBottom: 10 }}>What we stand for</span>
            <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.1 }}>
              Our values,<br /><span style={{ color: "#FF5C1A" }}>no fluff</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <div style={{ fontSize: "2.2rem", marginBottom: 14 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 10, lineHeight: 1.3 }}>{v.title}</h3>
                <p style={{ fontWeight: 600, fontSize: "0.83rem", color: "rgba(26,26,46,0.55)", lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "80px 24px", background: "#FFFCF5" }}>
        <div className="max-w-3xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FF5C1A", display: "block", marginBottom: 10 }}>How we got here</span>
            <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.1 }}>
              The quest so far 📅
            </h2>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 23, top: 24, bottom: 24, width: 2, background: "rgba(255,92,26,0.15)" }} />
            {timeline.map((t, i) => (
              <div key={t.year} style={{ display: "flex", gap: 20, marginBottom: 36, position: "relative", zIndex: 1 }}>
                <div className="timeline-dot" style={{ animationDelay: `${i * 0.2}s` }}>{t.year.slice(2)}</div>
                <div style={{ background: "white", borderRadius: 18, padding: "18px 22px", flex: 1, boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
                  <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: "#FF5C1A", marginBottom: 6 }}>{t.year}</div>
                  <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "rgba(26,26,46,0.75)", margin: 0, lineHeight: 1.6 }}>{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "80px 24px", background: "#f8f6f0" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FF5C1A", display: "block", marginBottom: 10 }}>The crew</span>
            <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.1 }}>
              Meet your guides 👋
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div style={{ height: 160, background: member.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem", position: "relative" }}>
                  {member.emoji}
                  <div style={{ position: "absolute", top: 12, right: 12, fontSize: "1.4rem" }}>{member.flag}</div>
                </div>
                <div style={{ padding: "20px 18px 22px" }}>
                  <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 4 }}>{member.name}</h3>
                  <div style={{ fontWeight: 800, fontSize: "0.75rem", color: "#FF5C1A", marginBottom: 12, letterSpacing: "0.03em" }}>{member.role}</div>
                  <p style={{ fontWeight: 600, fontSize: "0.8rem", color: "rgba(26,26,46,0.6)", lineHeight: 1.6, margin: 0 }}>{member.bio}</p>
                  {member.tours > 0 && (
                    <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,92,26,0.08)", borderRadius: 999, padding: "5px 12px" }}>
                      <span style={{ fontSize: "0.75rem" }}>🏆</span>
                      <span style={{ fontWeight: 800, fontSize: "0.72rem", color: "#FF5C1A" }}>{member.tours}+ tours led</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "80px 24px 96px", background: "#FFFCF5" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span style={{ fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#FF5C1A", display: "block", marginBottom: 12 }}>Get in touch</span>
            <h2 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.1, marginBottom: 16 }}>
              Let's plan your<br /><span style={{ color: "#FF5C1A" }}>adventure 🗺️</span>
            </h2>
            <p style={{ fontWeight: 700, color: "rgba(26,26,46,0.55)", lineHeight: 1.7, marginBottom: 32, fontSize: "0.95rem" }}>
              Got questions? Want a custom itinerary? Just want to say hi? We reply fast — usually within 2 hours during our working hours.
            </p>

            {[
              { icon: "📍", label: "Find us", value: "Rustaveli Ave 12, Tbilisi" },
              { icon: "📞", label: "Call / WhatsApp", value: "+995 551 000 000" },
              { icon: "✉️", label: "Email", value: "hello@apexquests.com" },
              { icon: "⏰", label: "Office hours", value: "Mon–Sun 09:00 – 20:00" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, background: "rgba(255,92,26,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.78rem", color: "rgba(26,26,46,0.4)", textTransform: "uppercase", letterSpacing: "0.12em" }}>{item.label}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", marginTop: 2 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{ background: "white", borderRadius: 24, padding: "36px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
            {formState.sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>🎉</div>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: "1.4rem", marginBottom: 10 }}>Message sent!</h3>
                <p style={{ fontWeight: 700, color: "rgba(26,26,46,0.55)", lineHeight: 1.6 }}>
                  We'll be in touch within 2 hours. Get ready for your next quest!
                </p>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: 24 }}>Send us a message</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label style={{ fontWeight: 800, fontSize: "0.78rem", color: "rgba(26,26,46,0.5)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Your Name</label>
                    <input
                      className="contact-input"
                      placeholder="Alex the Adventurer"
                      value={formState.name}
                      onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label style={{ fontWeight: 800, fontSize: "0.78rem", color: "rgba(26,26,46,0.5)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Email</label>
                    <input
                      className="contact-input"
                      type="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label style={{ fontWeight: 800, fontSize: "0.78rem", color: "rgba(26,26,46,0.5)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Your Quest Idea</label>
                    <textarea
                      className="contact-textarea"
                      placeholder="Tell us your dream adventure, dates, group size... anything works!"
                      value={formState.message}
                      onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                    />
                  </div>
                  <button className="send-btn" onClick={handleSend}>
                    Send Message 🚀
                  </button>
                  <p style={{ textAlign: "center", fontWeight: 600, fontSize: "0.78rem", color: "rgba(26,26,46,0.4)", marginTop: 4 }}>
                    We reply within 2 hours · No spam ever
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}