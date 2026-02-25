import Link from "next/link";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-root {
          background: #1a1a2e;
          color: #e8e2d5;
          padding: 64px 24px 32px;
          font-family: 'Nunito', sans-serif;
        }
        .footer-logo {
          font-weight: 900;
          font-size: 1.6rem;
          color: #fff;
          letter-spacing: -0.03em;
        }
        .footer-logo span { color: #FF5C1A; }
        .footer-col-title {
          font-weight: 800;
          font-size: 0.8rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #FF5C1A;
          margin-bottom: 14px;
        }
        .footer-link {
          display: block;
          color: rgba(255,255,255,0.6);
          font-size: 0.92rem;
          font-weight: 600;
          margin-bottom: 8px;
          transition: color 0.2s;
        }
        .footer-link:hover { color: #FF5C1A; }
        .footer-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.7);
          font-size: 1rem;
          transition: background 0.2s, transform 0.2s;
          font-weight: 700;
        }
        .footer-social:hover {
          background: #FF5C1A;
          color: white;
          transform: translateY(-3px);
        }
        .footer-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.08);
          margin: 40px 0 20px;
        }
        .footer-tagline {
          display: inline-block;
          background: rgba(255,92,26,0.15);
          color: #FF5C1A;
          font-size: 0.8rem;
          font-weight: 800;
          padding: 6px 14px;
          border-radius: 999px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .newsletter-input {
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          padding: 12px 16px;
          border-radius: 12px 0 0 12px;
          border: none;
          background: rgba(255,255,255,0.1);
          color: white;
          outline: none;
          font-size: 0.9rem;
          width: 200px;
        }
        .newsletter-input::placeholder { color: rgba(255,255,255,0.35); }
        .newsletter-btn {
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          padding: 12px 18px;
          border-radius: 0 12px 12px 0;
          border: none;
          background: #FF5C1A;
          color: white;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background 0.2s;
        }
        .newsletter-btn:hover { background: #ff7a45; }
      `}</style>

      <footer className="footer-root">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-4">
            {/* Brand */}
            <div>
              <div className="footer-logo mb-3">Apex<span>Quests</span></div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: 20, fontWeight: 600 }}>
                Georgia's most fun adventure travel company. We turn trips into stories worth telling.
              </p>
              <div className="flex gap-3">
                <a href="https://instagram.com/apexquests" target="_blank" rel="noopener noreferrer" className="footer-social" title="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" fill="none"/><rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.8" fill="none"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>
                </a>
                <a href="https://discord.gg/apexquests" target="_blank" rel="noopener noreferrer" className="footer-social" title="Discord">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4a19.2 19.2 0 0 0-4.8-1.5l-.2.4c-1.7.3-3.3.8-4.8 1.5A19.7 19.7 0 0 0 4 18c1.5 1.1 3.1 2 4.9 2.5l1-1.4a12 12 0 0 1-1.9-1l.5-.4A13.9 13.9 0 0 0 20 19.1l.5.4a12 12 0 0 1-1.9 1l1 1.4c1.8-.5 3.4-1.4 4.9-2.5a19.7 19.7 0 0 0-4.2-11.2Zm-9.5 9c-1.1 0-2.1-1.1-2.1-2.4s1-2.4 2.1-2.4 2.1 1.1 2.1 2.4-1 2.4-2.1 2.4Zm7.5 0c-1.1 0-2.1-1.1-2.1-2.4s1-2.4 2.1-2.4 2.1 1.1 2.1 2.4-1 2.4-2.1 2.4Z"/></svg>
                </a>
                <a href="https://tiktok.com/@apexquests" target="_blank" rel="noopener noreferrer" className="footer-social" title="TikTok">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 8.5a6.4 6.4 0 0 1-3.7-1.2v5.6a7.1 7.1 0 1 1-5.1-6.8v3.6a3.5 3.5 0 1 0 2.4 3.3V2h3.1c.3 2.2 1.8 4 3.3 4.2v2.3z"/></svg>
                </a>
                <a href="https://youtube.com/@apexquests" target="_blank" rel="noopener noreferrer" className="footer-social" title="YouTube">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9C22 15.1 22 12 22 12s0-3.1-.4-4.8zM10 15V9l5.3 3L10 15z"/></svg>
                </a>
              </div>
            </div>

            {/* Explore */}
            <div>
              <div className="footer-col-title">Explore</div>
              <Link href="/" className="footer-link">Home</Link>
              <Link href="/activities" className="footer-link">All Activities</Link>
              <Link href="/socials" className="footer-link">Community</Link>
              <Link href="/about" className="footer-link">Our Story</Link>
            </div>

            {/* Activities */}
            <div>
              <div className="footer-col-title">What We Offer</div>
              <Link href="/activities" className="footer-link">Group Tours</Link>
              <Link href="/activities" className="footer-link">Private Tours</Link>
              <Link href="/activities" className="footer-link">Transfers</Link>
              <Link href="/activities" className="footer-link">Activity Tickets</Link>
            </div>

            {/* Newsletter */}
            <div>
              <div className="footer-col-title">Stay in the Loop</div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", marginBottom: 14, fontWeight: 600, lineHeight: 1.5 }}>
                Get exclusive deals and new quest drops.
              </p>
              <div className="flex">
                <input className="newsletter-input" type="email" placeholder="your@email.com" />
                <button className="newsletter-btn">→</button>
              </div>
            </div>
          </div>

          <hr className="footer-divider" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8rem", fontWeight: 600 }}>
              © 2026 ApexQuests · Tbilisi, Georgia 🇬🇪
            </p>
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8rem", fontWeight: 600 }}>
              Made with ❤️ for adventurers
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}