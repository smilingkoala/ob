"use client";
import { useState, useEffect, useRef } from "react";

/* ─── OtterBnB Logo ─── */
const Logo = ({ size = 32, showText = true, textSize = "text-lg" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{
      width: size, height: size, background: "#000", borderRadius: 6,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Serif Display', Georgia, serif",
      color: "#fff", fontSize: size * 0.6, fontWeight: 700, letterSpacing: -1
    }}>O</div>
    {showText && <span className={textSize} style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 700, color: "#000" }}>OtterBnB</span>}
  </div>
);

/* ─── Shared Phone Frame ─── */
const PhoneFrame = ({ children, bg = "#fff" }) => (
  <div style={{
    width: 375, height: 812, background: bg,
    borderRadius: 40, border: "8px solid #1a1a1a", position: "relative",
    overflow: "hidden", boxShadow: "0 25px 60px rgba(0,0,0,0.18), 0 8px 20px rgba(0,0,0,0.1)",
    display: "flex", flexDirection: "column", flexShrink: 0
  }}>
    <div style={{
      position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
      width: 150, height: 28, background: "#1a1a1a", borderRadius: "0 0 20px 20px", zIndex: 50
    }} />
    <div style={{
      padding: "8px 24px 0", display: "flex", justifyContent: "space-between",
      alignItems: "center", fontSize: 12, fontWeight: 600, zIndex: 40, minHeight: 44
    }}>
      <span>9:41</span>
      <div style={{ width: 150 }} />
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <svg width="16" height="12" viewBox="0 0 16 12"><rect x="0" y="8" width="3" height="4" rx="0.5" fill="#000"/><rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="#000"/><rect x="9" y="2" width="3" height="10" rx="0.5" fill="#000"/><rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="#000"/></svg>
        <svg width="15" height="12" viewBox="0 0 15 12"><path d="M7.5 3.6C9.3 3.6 10.9 4.3 12.1 5.4L13.5 4C11.9 2.5 9.8 1.6 7.5 1.6S3.1 2.5 1.5 4L2.9 5.4C4.1 4.3 5.7 3.6 7.5 3.6Z" fill="#000"/><path d="M7.5 7.1C8.6 7.1 9.6 7.5 10.3 8.2L11.7 6.8C10.6 5.8 9.1 5.1 7.5 5.1S4.4 5.8 3.3 6.8L4.7 8.2C5.4 7.5 6.4 7.1 7.5 7.1Z" fill="#000"/><circle cx="7.5" cy="10.5" r="1.5" fill="#000"/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0" y="1" width="21" height="10" rx="2" stroke="#000" strokeWidth="1" fill="none"/><rect x="22" y="4" width="2" height="4" rx="0.5" fill="#000"/><rect x="1.5" y="2.5" width="16" height="7" rx="1" fill="#000"/></svg>
      </div>
    </div>
    <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
      {children}
    </div>
  </div>
);

const FeatureIcon = ({ emoji, label, isNew }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 80 }}>
    <div style={{ position: "relative" }}>
      <span style={{ fontSize: 36 }}>{emoji}</span>
      {isNew && <span style={{ position: "absolute", top: -4, right: -12, background: "#FF385C", color: "#fff", fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 4, textTransform: "uppercase" }}>New</span>}
    </div>
    <span style={{ fontSize: 13, fontWeight: 500, color: "#222" }}>{label}</span>
  </div>
);

const HeartBtn = ({ filled = false, dark = false }) => (
  <div style={{ width: 28, height: 28, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: dark ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.85)" }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#FF385C" : "none"} stroke={filled ? "#FF385C" : dark ? "#fff" : "#333"} strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  </div>
);

const SmallCard = ({ title, subtitle, img, rating }) => (
  <div style={{ minWidth: 150, flex: "0 0 150px" }}>
    <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", height: 120 }}>
      <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${img[0]}, ${img[1]})` }} />
      <div style={{ position: "absolute", top: 8, right: 8 }}><HeartBtn dark /></div>
    </div>
    <div style={{ padding: "6px 2px" }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>{title}</div>
      <div style={{ fontSize: 12, color: "#717171" }}>{subtitle} · ★ {rating}</div>
    </div>
  </div>
);

const LargeCard = ({ title, subtitle, price, img, rating, reviews, badge, cancellation }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", height: 260 }}>
      <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${img[0]}, ${img[1]})` }} />
      {badge && <span style={{ position: "absolute", top: 12, left: 12, background: "#fff", fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 20 }}>{badge}</span>}
      <div style={{ position: "absolute", top: 12, right: 12 }}><HeartBtn dark /></div>
      <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5 }}>
        {[0,1,2,3,4].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: 3, background: i === 0 ? "#fff" : "rgba(255,255,255,0.5)" }} />)}
      </div>
    </div>
    <div style={{ padding: "10px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#222" }}>{title}</div>
          {subtitle && <div style={{ fontSize: 13, color: "#717171", marginTop: 2 }}>{subtitle}</div>}
          {cancellation && <div style={{ fontSize: 13, color: "#717171" }}>Free cancellation</div>}
        </div>
        {rating && <div style={{ fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 2 }}>★ {rating} {reviews && <span style={{ color: "#717171" }}>({reviews})</span>}</div>}
      </div>
      {price && <div style={{ marginTop: 4 }}><span style={{ fontSize: 15, fontWeight: 700, textDecoration: "underline" }}>{price}</span><span style={{ fontSize: 13, color: "#717171" }}> for 4 nights</span></div>}
    </div>
  </div>
);

const SocialBadges = () => (
  <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 4 }}>
    <div style={{ width: 28, height: 28, borderRadius: 14, border: "2px solid #222", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
    </div>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: "#1877F2", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>f</span></div>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: "#0A66C2", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: "#fff", fontSize: 12, fontWeight: 800 }}>in</span></div>
    <div style={{ width: 28, height: 28, borderRadius: 14, border: "2px solid #ddd", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="16" height="16" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
    </div>
  </div>
);

const TabBar = ({ active = "home" }) => {
  const tabs = [
    { id: "explore", icon: "🔍", label: "Explore" },
    { id: "home", icon: "🏠", label: "Homes" },
    { id: "trips", icon: "🧳", label: "Trips" },
    { id: "messages", icon: "💬", label: "Messages" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];
  return (
    <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0 20px", borderTop: "1px solid #eee", background: "#fff" }}>
      {tabs.map(t => (
        <div key={t.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, opacity: active === t.id ? 1 : 0.5, cursor: "pointer" }}>
          <span style={{ fontSize: 20 }}>{t.icon}</span>
          <span style={{ fontSize: 10, fontWeight: active === t.id ? 700 : 500, color: active === t.id ? "#000" : "#717171" }}>{t.label}</span>
        </div>
      ))}
    </div>
  );
};

const BackArrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
);

const FilterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round">
    <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>
    <circle cx="8" cy="6" r="2" fill="#222"/><circle cx="14" cy="12" r="2" fill="#222"/><circle cx="8" cy="18" r="2" fill="#222"/>
  </svg>
);

const SearchPill = ({ text, sub }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", borderRadius: 40, padding: "10px 16px", boxShadow: "0 2px 12px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)" }}>
    <BackArrow />
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>{text}</div>
      <div style={{ fontSize: 12, color: "#717171" }}>{sub}</div>
    </div>
    <FilterIcon />
  </div>
);

const Avatar = ({ size = 40, bg = "#e0d5c7", initials = "" }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.38, fontWeight: 600, color: "#6b5e4f", flexShrink: 0 }}>{initials}</div>
);

const ServiceTile = ({ label, count, bg, selected }) => (
  <div style={{ minWidth: 120, flex: "0 0 120px", borderRadius: 12, border: selected ? "2px solid #222" : "1px solid #ddd", overflow: "hidden", background: "#fff" }}>
    <div style={{ height: 90, background: bg }} />
    <div style={{ padding: "8px 10px" }}>
      <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 11, color: "#717171" }}>{count} available</div>
    </div>
  </div>
);

const Divider = () => <div style={{ height: 1, background: "#eee", margin: "16px 0" }} />;

const AmenityRow = ({ icon, text }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
    <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{icon}</span>
    <span style={{ fontSize: 14, color: "#333", lineHeight: 1.45 }}>{text}</span>
  </div>
);


/* ═══════════════════════════════════════════
   LISTING DATA (for OtterBot)
   ═══════════════════════════════════════════ */
const LISTING = {
  title: "Private Suite in Bernal Heights",
  subtitle: "Street-level suite · Bernal Heights, San Francisco",
  host: "Selena",
  rating: 4.96,
  reviews: 142,
  price: "$129",
  priceUnit: "night",
  guests: 3,
  bedrooms: 1,
  beds: 2,
  baths: 1,
  superhost: true,
  nearbyPlaces: [
    "Bernal Hill (360° city views + quick hike)",
    "Barebottle Brewing (local craft brewery)",
    "Martha & Bros Coffee (~9 min walk)",
    "Cortland Ave (cafés, restaurants, small shops)"
  ],
  rules: [
    "Shoes-off home — indoor slippers provided",
    "Strictly no-smoking and no-vaping (inside, near windows, or anywhere on premises)",
    "Violation may result in additional cleaning fees"
  ],
  registration: "2025-010808STR"
};

/* ─── OtterBot Knowledge Base ─── */
const JODIBOT_KB = [
  { keys: ["wifi", "internet", "wi-fi", "work", "remote", "desk"], answer: "Great news! The suite has a dedicated work desk and reliable fast Wi-Fi — perfect for remote work. 💻" },
  { keys: ["kitchen", "cook", "food", "fridge", "refrigerator", "coffee", "microwave", "toaster", "kettle", "breakfast"], answer: "The kitchenette is equipped with a full-size refrigerator, microwave, toaster + panini press, electric kettle with coffee setup, and utensils + dishware. Perfect for breakfast, takeout, and easy meals! ☕" },
  { keys: ["tv", "theater", "movie", "screen", "oled", "watch", "netflix", "headphone"], answer: "You'll love the silent home theater! It features a 77\" LG G4 OLED TV with auto-pairing wireless headphones — perfect for late-night viewing without disturbing anyone. 🎬" },
  { keys: ["check in", "checkin", "check-in", "arrive", "arrival", "access", "key", "code", "lock", "enter", "entrance", "garage"], answer: "Self check-in is easy! You'll receive a garage access code and a private door lock code. The unit is accessed through the garage via a separate street-level entrance. 🔑" },
  { keys: ["check out", "checkout", "check-out", "leave", "departure"], answer: "Checkout is at 11:00 AM. Just make sure everything is tidy and you're all set! 👋" },
  { keys: ["park", "car", "drive", "driving", "parking"], answer: "Street parking is typically easy to find in the neighborhood. If you're arriving with luggage, Selena is happy to move the car so you can unload through the garage when possible. 🚗" },
  { keys: ["laundry", "wash", "dryer", "washer", "clothes"], answer: "There's a washer and dryer located in the garage, shared only with the host. Feel free to use them during your stay! 🧺" },
  { keys: ["neighbor", "area", "nearby", "walk", "restaurant", "cafe", "bar", "brewery", "explore", "hike", "hill", "bernal", "cortland"], answer: "You're in the heart of Bernal Heights! Nearby favorites include Bernal Hill for 360° city views, Barebottle Brewing, Martha & Bros Coffee (~9 min walk), and Cortland Ave with cafés, restaurants, and shops. 🏔️" },
  { keys: ["bed", "sleep", "mattress", "sofa", "linens", "towel", "pillow"], answer: "The suite has a cozy bed plus a sofa bed. Fresh linens and towels are provided, and an extra floor mattress is available on request — just ask Selena! 🛏️" },
  { keys: ["noise", "quiet", "sound", "loud", "footstep"], answer: "It's generally quiet! Since this is a downstairs suite in a classic SF home with original hardwood floors, you may occasionally hear light daytime footsteps from upstairs, but evenings are very peaceful. 🤫" },
  { keys: ["smoke", "smoking", "vape", "vaping"], answer: "This is a strictly no-smoking and no-vaping property — inside the unit, near windows, or anywhere on the premises. Violations may result in additional cleaning fees. 🚭" },
  { keys: ["shoe", "slipper"], answer: "This is a shoes-off home! Indoor slippers are provided for your comfort. 🩴" },
  { keys: ["outdoor", "outside", "patio", "yard", "garden", "turf"], answer: "There's a compact private turf area just outside the unit with table seating — great for morning coffee or getting some fresh air! ☀️" },
  { keys: ["guest", "capacity", "people", "how many", "accommodate", "group"], answer: "The suite accommodates up to 3 guests with a cozy bed, sofa bed, and optional extra floor mattress on request. 👥" },
  { keys: ["price", "cost", "rate", "per night", "how much", "expensive", "cheap"], answer: "The suite is listed at $129/night. Pricing may vary based on dates and length of stay. You can see the exact total on the booking page! 💰" },
  { keys: ["host", "selena", "superhost", "who"], answer: "Your host Selena is a Superhost! She lives upstairs and is very responsive. She's happy to help with anything you need during your stay. ⭐" },
  { keys: ["transit", "bus", "bart", "highway", "101", "transport", "uber", "lyft"], answer: "The location has great access — transit and Highway 101 are both within minutes. It's also easy to grab an Uber/Lyft from here. 🚌" },
];

function getOtterBotAnswer(message) {
  const lower = message.toLowerCase();
  for (const entry of JODIBOT_KB) {
    if (entry.keys.some(k => lower.includes(k))) return entry.answer;
  }
  return null;
}


/* ═══════════════════════════════════════════
   PAGE: HOME / DISCOVERY
   ═══════════════════════════════════════════ */
const HomePage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}><Logo size={36} /></div>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "16px 0 8px", lineHeight: 1.3 }}>Plan one-of-a-kind trips<br/>all in one app</p>
    </div>
    <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "16px 20px 0", flex: 1, marginTop: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#f5f5f5", borderRadius: 40, padding: "12px 20px", marginBottom: 20 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span style={{ fontSize: 14, color: "#717171" }}>Start your search</span>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 24 }}>
        <FeatureIcon emoji="🏡" label="Homes" />
        <FeatureIcon emoji="🎈" label="Experiences" isNew />
        <FeatureIcon emoji="🛎️" label="Services" isNew />
      </div>
      <div style={{ height: 2, background: "#000", width: 50, margin: "-16px auto 20px", borderRadius: 1 }} />
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#222" }}>Recently viewed homes</span><span style={{ fontSize: 16 }}>›</span>
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }}>
          <SmallCard title="Roma Norte" subtitle="2 beds" rating="4.93" img={["#8fb996","#4a7c59"]} />
          <SmallCard title="Mexico City" subtitle="5 beds" rating="4.93" img={["#c97b63","#e8a87c"]} />
          <SmallCard title="Coyoacán" subtitle="6 beds" rating="4.95" img={["#5b7bb4","#3a5a8c"]} />
        </div>
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#222" }}>Stay in San Francisco</span><span style={{ fontSize: 16 }}>›</span>
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 16 }}>
          {[{ t: "Suite in Bernal Heights", p: "$129/night · ★ 4.96", c: ["#5a7a94","#3a5a74"] }, { t: "Flat in Mission District", p: "$189/night · ★ 4.88", c: ["#c4456d","#e06b8a"] }].map((l,i) => (
            <div key={i} style={{ minWidth: 200, flex: "0 0 200px" }}>
              <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", height: 160 }}>
                <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${l.c[0]}, ${l.c[1]})` }} />
                <span style={{ position: "absolute", top: 8, left: 8, background: "#fff", fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 4 }}>Guest favourite</span>
                <div style={{ position: "absolute", top: 8, right: 8 }}><HeartBtn dark /></div>
              </div>
              <div style={{ padding: "6px 0" }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{l.t}</div>
                <div style={{ fontSize: 12, color: "#717171" }}>{l.p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <TabBar active="home" />
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: HOMES SEARCH
   ═══════════════════════════════════════════ */
const HomesSearchPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>🏡</span>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "8px 0", lineHeight: 1.3 }}>Book great homes<br/>around the world</p>
    </div>
    <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "16px 20px", flex: 1, marginTop: 12 }}>
      <SearchPill text="Homes in San Francisco" sub="Anytime · 2 guests" />
      <div style={{ marginTop: 20 }}>
        <LargeCard title="Private Suite in Bernal Heights" subtitle="Silent home theater · Kitchenette" price="$129" img={["#5a7a94","#3a5a74"]} rating="4.96" reviews="142" badge="Guest favourite" cancellation />
        <LargeCard title="Flat in Mission District" subtitle="Sunny 1BR near Valencia St" price="$189" img={["#b08968","#7f6548"]} rating="4.88" reviews="57" badge="Superhost" cancellation />
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: EXPERIENCES
   ═══════════════════════════════════════════ */
const ExperiencesPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>🎈</span>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "8px 0", lineHeight: 1.3 }}>Find unforgettable<br/>experiences led by locals</p>
    </div>
    <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "16px 20px", flex: 1, marginTop: 12 }}>
      <SearchPill text="Experiences in Paris" sub="Anytime · 3 guests" />
      <div style={{ display: "flex", gap: 8, margin: "16px 0" }}>
        {["Type ▾", "Duration ▾"].map(f => <span key={f} style={{ fontSize: 13, padding: "6px 14px", borderRadius: 20, border: "1px solid #ddd", background: "#fff", color: "#222" }}>{f}</span>)}
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, borderRadius: 16, overflow: "hidden", height: 240, position: "relative" }}>
          <div style={{ background: "linear-gradient(135deg, #8b6b4a, #c4a67a)" }} />
          <div style={{ background: "linear-gradient(135deg, #2d5a3d, #4a8c6a)" }} />
          <div style={{ background: "linear-gradient(135deg, #c99b6d, #e8c89e)" }} />
          <div style={{ background: "linear-gradient(135deg, #1a3a4a, #2d6b8a)" }} />
          <span style={{ position: "absolute", top: 10, left: 10, background: "#FF385C", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 4 }}>Original</span>
          <div style={{ position: "absolute", top: 10, right: 10 }}><HeartBtn dark /></div>
        </div>
        <div style={{ padding: "10px 0" }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Make pastries with The French Bastards</div>
          <div style={{ fontSize: 13, color: "#717171" }}>Cooking class · 2 hours</div>
          <div style={{ fontSize: 13, color: "#717171" }}>From $173 CAD / guest · ★ 5.0 · 36 reviews</div>
        </div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: SERVICES
   ═══════════════════════════════════════════ */
const ServicesPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>🛎️</span>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "8px 0", lineHeight: 1.3 }}>Add incredible services<br/>to make your stay special</p>
    </div>
    <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "16px 20px", flex: 1, marginTop: 12 }}>
      <SearchPill text="Services in Los Angeles" sub="Anytime · Chefs" />
      <div style={{ margin: "20px 0" }}>
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Services in Los Angeles</div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
          <ServiceTile label="Chefs" count="32" bg="linear-gradient(135deg, #d4a574, #e8c8a0)" selected />
          <ServiceTile label="Photography" count="71" bg="linear-gradient(135deg, #7a5c8a, #b08cc4)" />
          <ServiceTile label="Prepared meals" count="12" bg="linear-gradient(135deg, #6b8a4e, #94b874)" />
        </div>
      </div>
      <div>
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>Chefs</div>
        <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", height: 260 }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #b8956a, #d4b896)" }} />
          <span style={{ position: "absolute", top: 12, left: 12, background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 4 }}>Popular</span>
          <div style={{ position: "absolute", top: 12, right: 12 }}><HeartBtn dark /></div>
        </div>
        <div style={{ padding: "10px 0" }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>California fusion cuisine by Collin</div>
          <div style={{ fontSize: 13, color: "#717171" }}>From $81 CAD / guest</div>
        </div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: HOST MESSAGING
   ═══════════════════════════════════════════ */
const MessagingPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>💬</span>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "8px 0", lineHeight: 1.3 }}>Easily message your<br/>host and group</p>
    </div>
    <div style={{ background: "#1a1a1a", borderRadius: "24px 24px 0 0", overflow: "hidden", flex: 1, marginTop: 12 }}>
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: 12, padding: "16px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <BackArrow />
          <div style={{ flex: 1, textAlign: "center" }}>
            <Avatar size={36} bg="#c9b8a3" initials="B" />
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>Ariana</div>
            <div style={{ fontSize: 11, color: "#717171" }}>May 20, 11:00 a.m. · Make prints at the world's oldest...</div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, padding: "4px 12px", border: "1px solid #ddd", borderRadius: 20 }}>Details</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 11, color: "#717171", marginBottom: 4 }}>Ariana · Host  9:20 a.m.</div>
          <div style={{ background: "#f5f5f5", borderRadius: "16px 16px 16px 4px", padding: "12px 16px", maxWidth: "85%", fontSize: 14, lineHeight: 1.4 }}>Excited to see you tomorrow! Here's a sneak peek of what to expect!</div>
          <div style={{ width: 200, height: 160, borderRadius: 12, background: "linear-gradient(135deg, #5a4a3a, #8a7a6a)", marginTop: 8, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ width: 48, height: 48, borderRadius: 24, background: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 0, height: 0, borderTop: "10px solid transparent", borderBottom: "10px solid transparent", borderLeft: "16px solid #fff", marginLeft: 3 }} />
            </div>
            <span style={{ position: "absolute", bottom: 8, left: 8, background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 11, padding: "2px 6px", borderRadius: 4 }}>0:30</span>
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 6 }}><span style={{ fontSize: 18 }}>❤️</span><span style={{ fontSize: 18 }}>👍</span></div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
            <div>
              <div style={{ fontSize: 11, color: "#717171", textAlign: "right", marginBottom: 4 }}>9:41 a.m.</div>
              <div style={{ background: "#222", color: "#fff", borderRadius: "16px 16px 4px 16px", padding: "10px 16px", fontSize: 14 }}>Looking forward to it!</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: TRIPS
   ═══════════════════════════════════════════ */
const TripsPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>🧳</span>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "8px 0", lineHeight: 1.3 }}>Get a day-by-day view<br/>of your trip</p>
    </div>
    <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "16px 20px", flex: 1, marginTop: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "'DM Serif Display', Georgia, serif" }}>Trips</div>
          <div style={{ fontSize: 14, color: "#717171" }}>San Francisco</div>
        </div>
      </div>
      <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginTop: 16 }}>
        <div style={{ position: "relative", height: 180 }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #7a9ab0, #4a6a7e)" }} />
          <span style={{ position: "absolute", top: 12, left: 12, background: "#fff", fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 20 }}>Today</span>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>Suite in Bernal Heights</div>
          <div style={{ fontSize: 13, color: "#717171", marginTop: 4 }}>Jun 12 – 16 · Hosted by Selena</div>
          <div style={{ borderTop: "1px solid #eee", marginTop: 12, paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 13, color: "#717171" }}>Bernal Heights,<br/>San Francisco, CA</div>
            <span style={{ fontSize: 13, fontWeight: 600, padding: "8px 16px", border: "1px solid #222", borderRadius: 8 }}>Get directions</span>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 24 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
          <div style={{ textAlign: "center", minWidth: 36 }}>
            <div style={{ fontSize: 12, color: "#717171" }}>Thu</div>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#FF385C", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, margin: "2px auto 0" }}>12</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>🔑</span>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Self check-in via code</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div style={{ minWidth: 36 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>🏔️</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Hike Bernal Hill</div>
              <div style={{ fontSize: 12, color: "#717171" }}>360° city views · ~30 min</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: HOST SELECTION
   ═══════════════════════════════════════════ */
const HostPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "12px 20px 0", textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>📋</span>
      <p style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#222", margin: "8px 0", lineHeight: 1.3 }}>Want to host?<br/>OtterBnB makes that simple too.</p>
    </div>
    <div style={{ background: "#1a1a1a", borderRadius: "24px 24px 0 0", overflow: "hidden", flex: 1, marginTop: 12 }}>
      <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", marginTop: 12, padding: "24px 20px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, border: "1px solid #ccc", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, fontFamily: "'DM Serif Display', Georgia, serif" }}>What would you like to host?</div>
        {[{ label: "Home", emoji: "🏡", selected: true }, { label: "Experience", emoji: "🎈" }, { label: "Service", emoji: "🛎️" }].map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", border: item.selected ? "2px solid #222" : "1px solid #ddd", borderRadius: 16, padding: "24px 20px", marginBottom: 12, cursor: "pointer" }}>
            <span style={{ fontSize: 18, fontWeight: 600 }}>{item.label}</span>
            <span style={{ fontSize: 40 }}>{item.emoji}</span>
          </div>
        ))}
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: USER PROFILE
   ═══════════════════════════════════════════ */
const ProfilePage = () => (
  <PhoneFrame bg="#f7f7f7">
    <div style={{ padding: "44px 20px 0", background: "#fff", textAlign: "center", paddingBottom: 20 }}>
      <div style={{ width: 72, height: 72, borderRadius: 36, background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", border: "3px solid #FF385C" }}>
        <span style={{ fontSize: 32 }}>👤</span>
      </div>
      <div style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: "#222", marginTop: 10 }}>Taylor S.</div>
      <div style={{ fontSize: 13, color: "#717171", marginTop: 2 }}>San Francisco</div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}><SocialBadges /></div>
      {/* Inline stats */}
      <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 14 }}>
        {[{ label: "Trips", val: 12 }, { label: "Reviews", val: 28 }, { label: "Years", val: 3 }].map(s => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FF385C" }}>{s.val}</div>
            <div style={{ fontSize: 10, color: "#717171" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ flex: 1, padding: "12px 14px 14px" }}>
      {/* About card */}
      <div style={{ background: "#fff", borderRadius: 14, padding: "16px", marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#222", marginBottom: 6 }}>About me</div>
        <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, margin: 0 }}>Love hiking and discovering hidden coffee shops. Just came back from a trip to Japan and Thailand.</p>
      </div>

      {/* Background card */}
      <div style={{ background: "#fff", borderRadius: 14, padding: "16px", marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#222", marginBottom: 8 }}>Background</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}><span style={{ fontSize: 14 }}>🎓</span><span style={{ fontSize: 13, color: "#444" }}>Stanford University · BITS Pilani</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 14 }}>💼</span><span style={{ fontSize: 13, color: "#444" }}>Product Manager @ Google · Analyst @ McKinsey</span></div>
      </div>

      {/* Circles card */}
      <div style={{ background: "#fff", borderRadius: 14, padding: "16px", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><span style={{ fontSize: 16 }}>🦦</span><span style={{ fontSize: 14, fontWeight: 700 }}>My Circles</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0, borderRadius: 12, overflow: "hidden", border: "1px solid #eee" }}>
          {[
            { name: "Stanford", color: "#8C1515", type: "Alumni Network", emoji: "🎓" },
            { name: "BITS Pilani", color: "#1a5276", type: "Alumni Network", emoji: "🎓" },
            { name: "Google", color: "#4285F4", type: "Professional Network", emoji: "G", isText: true },
            { name: "McKinsey", color: "#003d6b", type: "Professional Network", emoji: "M", isText: true },
          ].map((c, i, arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#fff", borderBottom: i < arr.length - 1 ? "1px solid #f0f0f0" : "none" }}>
              <div style={{ width: 34, height: 34, borderRadius: 17, background: c.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {c.isText
                  ? <span style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>{c.emoji}</span>
                  : <span style={{ fontSize: 15 }}>{c.emoji}</span>
                }
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{c.name}</div>
                <div style={{ fontSize: 10, color: "#717171" }}>{c.type}</div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#fff", background: "#4ade80", padding: "3px 8px", borderRadius: 10 }}>Verified</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interests card */}
      <div style={{ background: "#fff", borderRadius: 14, padding: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><span style={{ fontSize: 14 }}>💛</span><span style={{ fontSize: 14, fontWeight: 700 }}>Interests</span></div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["Travel Vlogs", "Planet Earth", "The Office", "Yoga", "Board Games"].map(tag => <span key={tag} style={{ fontSize: 12, padding: "5px 12px", borderRadius: 16, background: "#f7f7f7", color: "#444" }}>{tag}</span>)}
        </div>
      </div>
    </div>
    <TabBar active="profile" />
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: DETAILED LISTING (BERNAL HEIGHTS)
   ═══════════════════════════════════════════ */
const ListingDetailPage = () => (
  <PhoneFrame bg="#fff">
    {/* Hero */}
    <div style={{ position: "relative", height: 240 }}>
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #5a7a94, #3a5a74)" }} />
      <div style={{ position: "absolute", top: 44, left: 16 }}>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}><BackArrow /></div>
      </div>
      <div style={{ position: "absolute", top: 44, right: 16, display: "flex", gap: 8 }}>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
        </div>
        <HeartBtn />
      </div>
      <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5 }}>
        {[0,1,2,3,4].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: 3, background: i === 0 ? "#fff" : "rgba(255,255,255,0.5)" }} />)}
      </div>
      <div style={{ position: "absolute", bottom: 20, left: 20, display: "flex", gap: 6 }}>
        <span style={{ fontSize: 28, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>🎬</span>
        <span style={{ fontSize: 28, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>🏠</span>
      </div>
    </div>

    <div style={{ padding: "16px 20px" }}>
      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'DM Serif Display', Georgia, serif", lineHeight: 1.3 }}>{LISTING.title}</div>
      <div style={{ fontSize: 14, color: "#717171", marginTop: 4 }}>{LISTING.subtitle}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>★ {LISTING.rating}</span>
        <span style={{ fontSize: 13, color: "#717171" }}>· {LISTING.reviews} reviews</span>
        <span style={{ fontSize: 12, background: "#f0e6d6", padding: "2px 8px", borderRadius: 4, fontWeight: 600, color: "#8a6d3b" }}>⭐ Superhost</span>
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 14, padding: "12px 0", borderTop: "1px solid #eee", borderBottom: "1px solid #eee" }}>
        {[{ v: "3 guests", i: "👥" }, { v: "1 bedroom", i: "🛏️" }, { v: "2 beds", i: "🛋️" }, { v: "1 bath", i: "🚿" }].map((s, i) => (
          <div key={i} style={{ textAlign: "center", flex: 1 }}>
            <span style={{ fontSize: 18 }}>{s.i}</span>
            <div style={{ fontSize: 12, color: "#444", marginTop: 2 }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderBottom: "1px solid #eee" }}>
        <Avatar size={44} bg="#7a9ab0" initials="J" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Hosted by Selena</div>
          <div style={{ fontSize: 12, color: "#717171" }}>Superhost · 4 years hosting</div>
        </div>
        <div style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #222", fontSize: 12, fontWeight: 600 }}>Message</div>
      </div>

      <div style={{ padding: "14px 0" }}>
        <AmenityRow icon="🔑" text="Self check-in via garage code + private door code" />
        <AmenityRow icon="🎬" text='77" LG G4 OLED silent home theater with wireless headphones' />
        <AmenityRow icon="💻" text="Dedicated work desk + reliable fast Wi-Fi" />
        <AmenityRow icon="🌿" text="Private outdoor turf area with table seating" />
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, fontFamily: "'DM Serif Display', Georgia, serif" }}>About this space</div>
        <p style={{ fontSize: 14, color: "#444", lineHeight: 1.6, margin: 0 }}>Enjoy a private, street-level downstairs suite with its own entrance and a silent home theater setup (headphones provided), ideal for late-night movie sessions. 🎬</p>
        <p style={{ fontSize: 14, color: "#444", lineHeight: 1.6, margin: "8px 0 0" }}>The suite includes a cozy bed + sofa bed, dedicated work desk, reliable Wi-Fi, and a well-equipped kitchenette. Walk to Cortland Ave cafés, bars, and restaurants, explore Bernal Hill views, and access transit or Highway 101 within minutes.</p>
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Sleeping & Living</div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1, background: "#ffffff", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <span style={{ fontSize: 28 }}>🛏️</span>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Bedroom</div>
            <div style={{ fontSize: 12, color: "#717171" }}>1 queen bed</div>
          </div>
          <div style={{ flex: 1, background: "#ffffff", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <span style={{ fontSize: 28 }}>🛋️</span>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Living area</div>
            <div style={{ fontSize: 12, color: "#717171" }}>1 sofa bed</div>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Kitchenette</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["Full-size fridge", "Microwave", "Toaster", "Panini press", "Electric kettle", "Coffee setup", "Utensils"].map(item => (
            <span key={item} style={{ fontSize: 12, padding: "5px 10px", borderRadius: 8, background: "#f5f5f5" }}>{item}</span>
          ))}
        </div>
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Silent Home Theater</div>
        <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 36 }}>🎬</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>77" LG G4 OLED TV</div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>Auto-pairing wireless headphones for late-night viewing without disturbing upstairs</div>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Neighborhood</div>
        <p style={{ fontSize: 14, color: "#444", lineHeight: 1.5, margin: "0 0 10px" }}>Located in the heart of Bernal Heights — walkable, scenic hills, and great cafés. SF is known for its hills — consider it built-in daily cardio! 🏔️</p>
        {LISTING.nearbyPlaces.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 14 }}>{["🏔️", "🍺", "☕", "🛍️"][i]}</span>
            <span style={{ fontSize: 13, color: "#444" }}>{p}</span>
          </div>
        ))}
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Access & Parking</div>
        <AmenityRow icon="🔑" text="Unit accessed through garage. You'll receive a garage access code and a private door lock code for easy self check-in." />
        <AmenityRow icon="🚗" text="Street parking is typically easy. Host can move car for luggage unloading through garage." />
        <AmenityRow icon="🧺" text="Washer & dryer in garage, shared with host only." />
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Noise & Characteristics</div>
        <p style={{ fontSize: 14, color: "#444", lineHeight: 1.5, margin: 0 }}>This is a downstairs suite in a classic SF home. Host lives upstairs. Generally quiet — occasional light daytime footsteps from original hardwood floors. Garage has exposed framing typical of older SF homes.</p>
      </div>

      <Divider />

      <div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>House Rules</div>
        {LISTING.rules.map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 14 }}>{["🩴", "🚭", "⚠️"][i]}</span>
            <span style={{ fontSize: 13, color: "#444", lineHeight: 1.4 }}>{r}</span>
          </div>
        ))}
      </div>

      <Divider />

      <div style={{ fontSize: 12, color: "#999" }}>Registration: {LISTING.registration}</div>

      <div style={{ background: "linear-gradient(135deg, #FF385C, #e31c5f)", color: "#fff", textAlign: "center", padding: "14px 0", borderRadius: 12, marginTop: 16, fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
        Reserve · $129/night
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: GUEST CHAT WITH JODIBOT
   ═══════════════════════════════════════════ */
const GuestChatPage = () => {
  const [messages, setMessages] = useState([
    { id: 2, from: "guest", text: "Hi! Does the place have a TV?", time: "2:15 PM" },
    { id: 3, from: "bot", text: "You'll love the silent home theater! 77\" LG G4 OLED TV with wireless headphones — perfect for late-night viewing. 🎬", time: "2:15 PM" },
    { id: 4, from: "guest", text: "Nice! What about parking?", time: "2:16 PM" },
    { id: 5, from: "bot", text: "Street parking is easy. Selena can help with luggage unloading through the garage. 🚗", time: "2:16 PM" },
    { id: 6, from: "guest", text: "Can we bring our small dog?", time: "2:22 PM" },
    { id: 7, from: "bot", text: "I don't have info on that — flagged for Selena! She'll reply shortly. 🐾", time: "2:22 PM", escalated: true },
    { id: 8, from: "host", text: "Hi! Unfortunately I can't accommodate pets right now due to allergies. Hope that's okay!", time: "3:45 PM" },
    { id: 9, from: "guest", text: "No worries! Any good coffee spots nearby?", time: "3:47 PM" },
    { id: 10, from: "bot", text: "Try Martha & Bros Coffee (~9 min walk), Pinhole Coffee on Cortland, or Barebottle Brewing. 🏔️", time: "3:47 PM" },
    { id: 11, from: "host", text: "Martha & Bros is my fav! Their cortado is amazing ☕", time: "4:02 PM" },
    { id: 12, from: "guest", text: "Perfect, thank you both! 🙌", time: "4:05 PM" },
    { id: 13, from: "host", text: "Can't wait to host you! Access codes coming the day before. Safe travels! 😊", time: "4:10 PM" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), from: "guest", text: input.trim(), time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) };
    setMessages(prev => [...prev, userMsg]);
    const query = input.trim();
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const botAnswer = getOtterBotAnswer(query);
      setMessages(prev => [...prev, {
        id: Date.now() + 1, from: "bot",
        text: botAnswer || "I don't have info on that — flagged for Selena! She'll reply soon. 📩",
        time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
        escalated: !botAnswer
      }]);
      setTyping(false);
    }, 1200);
  };

  const tCircles = [
    { n: "Stanford", c: "#8C1515", shared: false },
    { n: "BITS Pilani", c: "#1a5276", shared: false },
    { n: "Google", c: "#4285F4", shared: true },
    { n: "McKinsey", c: "#003d6b", shared: false },
  ];
  const sCircles = [
    { n: "Amazon", c: "#FF9900", shared: false },
    { n: "Google", c: "#4285F4", shared: true },
    { n: "MIT", c: "#A31F34", shared: false },
  ];

  const CDot = ({ letter, color, size = 18 }) => (
    <div style={{ width: size, height: size, borderRadius: size/2, background: color, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: size * 0.42, fontWeight: 800, color: "#fff" }}>{letter}</span>
    </div>
  );

  return (
    <PhoneFrame bg="#fff">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "44px 12px 8px", borderBottom: "1px solid #eee", background: "#fff", zIndex: 10, flexShrink: 0 }}>
        <BackArrow />
        <Avatar size={36} bg="#7a9ab0" initials="S" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Selena <span style={{ fontWeight: 400, color: "#717171", fontSize: 12 }}>· Host</span></div>
          <div style={{ fontSize: 11, color: "#717171" }}>Private Suite · Bernal Heights</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, background: "#f0faf5", padding: "3px 8px", borderRadius: 10 }}>
          <div style={{ width: 6, height: 6, borderRadius: 3, background: "#00C853" }} />
          <span style={{ fontSize: 9, fontWeight: 700, color: "#00C853" }}>Bot Active</span>
        </div>
      </div>

      {/* Trust Card with Logo Dots */}
      <div style={{ margin: "8px 12px", padding: "12px 14px", background: "#fff", borderRadius: 14, border: "1px solid #eee", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#222" }}>🔗 Trust Connection</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: "#FF385C" }}>1 shared circle</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#555", marginBottom: 6 }}>Taylor</div>
            {tCircles.map(x => (
              <div key={x.n} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <CDot letter={x.n[0]} color={x.c} />
                <span style={{ fontSize: 10, color: x.shared ? "#4285F4" : "#444", fontWeight: x.shared ? 700 : 400 }}>{x.n}</span>
                {x.shared && <span style={{ fontSize: 8, color: "#4285F4" }}>●</span>}
              </div>
            ))}
          </div>
          <div style={{ width: 1, background: "#f0f0f0" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#555", marginBottom: 6 }}>Selena</div>
            {sCircles.map(x => (
              <div key={x.n} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <CDot letter={x.n[0]} color={x.c} />
                <span style={{ fontSize: 10, color: x.shared ? "#4285F4" : "#444", fontWeight: x.shared ? 700 : 400 }}>{x.n}</span>
                {x.shared && <span style={{ fontSize: 8, color: "#4285F4" }}>●</span>}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 10, padding: "6px 0", borderTop: "1px solid #f0f0f0" }}>
          <CDot letter="G" color="#4285F4" size={16} />
          <span style={{ fontSize: 10, fontWeight: 700, color: "#4285F4" }}>Google</span>
          <span style={{ fontSize: 9, color: "#22c55e", fontWeight: 700 }}>✓ verified match</span>
        </div>
      </div>

      {/* Trust messaging + OtterBot banner */}
      <div style={{ flexShrink: 0, margin: "0 12px 4px" }}>
        <div style={{ background: "#f7f7f7", borderRadius: 12, padding: "10px 12px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#222", textAlign: "center", marginBottom: 8 }}>Connect with verified professionals you trust</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6 }}>
            {[
              { icon: "🛡️", label: "Verified identities" },
              { icon: "🦦", label: "OtterBot moderated" },
              { icon: "🔒", label: "End-to-end encrypted" },
            ].map(b => (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 8px", background: "#fff", borderRadius: 8, border: "1px solid #eee" }}>
                <span style={{ fontSize: 10 }}>{b.icon}</span>
                <span style={{ fontSize: 9, color: "#555", fontWeight: 600 }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 12px 12px", background: "#fafafa" }}>
        {messages.map(m => {
          if (m.from === "guest") return (
            <div key={m.id} style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
              <div>
                <div style={{ background: "#222", color: "#fff", borderRadius: "16px 16px 4px 16px", padding: "10px 14px", maxWidth: 220, fontSize: 13, lineHeight: 1.45 }}>{m.text}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4, marginTop: 2 }}>
                  <span style={{ fontSize: 9, color: "#aaa" }}>{m.time}</span>
                  <span style={{ fontSize: 8, fontWeight: 700, padding: "1px 5px", borderRadius: 3, background: "#f0f0f0", color: "#666" }}>Taylor</span>
                </div>
              </div>
            </div>
          );
          if (m.from === "bot") return (
            <div key={m.id} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 8 }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, flexShrink: 0, background: "#8B4513", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, marginTop: 2 }}><span>🦦</span></div>
              <div style={{ maxWidth: 230 }}>
                <div style={{ background: m.escalated ? "#fff8f0" : "#f0f0f0", borderRadius: "4px 16px 16px 16px", padding: "10px 12px", fontSize: 12, lineHeight: 1.5, border: m.escalated ? "1px solid #ffd6a0" : "1px solid #e0e0e0" }}>{m.text}</div>
                <div style={{ marginTop: 2 }}><span style={{ fontSize: 8, fontWeight: 700, padding: "1px 5px", borderRadius: 3, background: m.escalated ? "#fff3e0" : "#f0f0f0", color: m.escalated ? "#e65100" : "#222" }}>{m.escalated ? "⚡ Escalated to Selena" : "🦦 OtterBot"}</span></div>
              </div>
            </div>
          );
          if (m.from === "host") return (
            <div key={m.id} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 8 }}>
              <Avatar size={24} bg="#7a9ab0" initials="S" />
              <div style={{ maxWidth: 230 }}>
                <div style={{ background: "#e3f2fd", borderRadius: "4px 16px 16px 16px", padding: "10px 12px", fontSize: 12, lineHeight: 1.5, border: "1px solid #bbdefb" }}>{m.text}</div>
                <div style={{ marginTop: 2 }}><span style={{ fontSize: 8, fontWeight: 700, padding: "1px 5px", borderRadius: 3, background: "#e3f2fd", color: "#1565c0" }}>Selena · Host</span></div>
              </div>
            </div>
          );
          return null;
        })}

        {typing && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: 12, flexShrink: 0, background: "#8B4513", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}><span>🦦</span></div>
            <div style={{ background: "#f0f0f0", borderRadius: "4px 16px 16px 16px", padding: "12px 16px", border: "1px solid #e0e0e0", display: "flex", gap: 4 }}>
              {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: 3, background: "#bbb", animation: `bounce 1.2s infinite ${i * 0.2}s` }} />)}
            </div>
          </div>
        )}

        {!typing && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, margin: "4px 0" }}>
            {["Is it noisy?", "WiFi speed?", "Outdoor space?", "Laundry?", "How much/night?"].map(q => (
              <button key={q} onClick={() => setInput(q)} style={{ fontSize: 10, padding: "4px 10px", borderRadius: 14, border: "1px solid #ddd", background: "#fff", color: "#444", cursor: "pointer" }}>{q}</button>
            ))}
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px 28px", borderTop: "1px solid #eee", background: "#fff" }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Ask about the listing..."
          style={{ flex: 1, height: 38, borderRadius: 20, border: "1px solid #ddd", padding: "0 14px", fontSize: 13, outline: "none", background: "#f9f9f9" }}
        />
        <div onClick={handleSend} style={{
          width: 38, height: 38, borderRadius: 19, flexShrink: 0,
          background: input.trim() ? "#222" : "#e0e0e0",
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
        </div>
      </div>

      <style>{`@keyframes bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }`}</style>
    </PhoneFrame>
  );
};


/* ═══════════════════════════════════════════
   PAGE: AI TRAVEL CHAT
   ═══════════════════════════════════════════ */
const AIChatPage = () => {
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const placeholderText = "My budget is $2000 plus air tickets. I love beaches. Surprise me!";

  const handleSend = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setStarted(true);
    setMsgs(prev => [...prev, { from: "user", text: msg, time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs(prev => [...prev, {
        from: "ai",
        cards: [
          { title: "Beachfront Villa in Tulum", price: "$142/night", guests: "Sleeps 5", feat: "Private pool", rating: "4.94", grad: ["#0891b2", "#06b6d4"] },
          { title: "Ocean View Condo in Puerto Vallarta", price: "$98/night", guests: "Sleeps 4", feat: "Beach access", rating: "4.91", grad: ["#f97316", "#fb923c"] },
          { title: "Tropical Bungalow in Bali", price: "$67/night", guests: "Sleeps 4", feat: "Rice paddy views", rating: "4.97", grad: ["#16a34a", "#4ade80"] },
        ],
        intro: "Great taste! 🌴 For a family of 4 with ~$2,000 budget (plus flights), here are my top picks:",
        outro: "Want me to filter by dates, or show full listings?",
        time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      }]);
      setTyping(false);
    }, 2200);
  };

  if (!started) {
    return (
      <PhoneFrame bg="#fff">
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 20px" }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", paddingTop: 30 }}>
            <div style={{ marginBottom: 20, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: 52 }}>🦦</span>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#222", marginTop: 4 }}>OtterBot</div>
            </div>
            <div style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 26, fontWeight: 700, color: "#222", lineHeight: 1.3, marginBottom: 8 }}>Where to next?</div>
            <p style={{ fontSize: 14, color: "#888", lineHeight: 1.5, maxWidth: 280 }}>Tell me your dream trip — budget, vibe, group size — and I'll find the perfect stays for you.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 24 }}>
              {[{ e: "🏖️", l: "Beach getaway" }, { e: "🏔️", l: "Mountain cabin" }, { e: "🏙️", l: "City break" }, { e: "🍷", l: "Wine country" }].map((c, i) => (
                <div key={i} onClick={() => handleSend(`I'm looking for a ${c.l.toLowerCase()} trip!`)} style={{
                  display: "flex", alignItems: "center", gap: 6, padding: "10px 16px", borderRadius: 24,
                  background: "#fff", border: "1px solid #e8e2da", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
                }}>
                  <span style={{ fontSize: 16 }}>{c.e}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#444" }}>{c.l}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, width: "100%", textAlign: "left" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#bbb", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 10 }}>Recent searches</div>
              {[{ q: "Family trip to Costa Rica, 5 nights", icon: "🌴" }, { q: "Romantic Paris weekend under $1500", icon: "🗼" }].map((s, i) => (
                <div key={i} onClick={() => handleSend(s.q)} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "12px 0",
                  borderBottom: "1px solid #f0ebe4", cursor: "pointer"
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "#f7f7f7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{s.icon}</div>
                  <span style={{ fontSize: 13, color: "#444", flex: 1 }}>{s.q}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: "12px 0 28px" }}>
            <div style={{ position: "relative" }}>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder={placeholderText} rows={3}
                style={{ width: "100%", borderRadius: 20, border: "1px solid #ebebeb", padding: "14px 50px 14px 16px", fontSize: 14, outline: "none", background: "#fff", resize: "none", lineHeight: 1.5, fontFamily: "inherit", color: "#222", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
              />
              <div onClick={() => handleSend()} style={{
                position: "absolute", bottom: 10, right: 10, width: 36, height: 36, borderRadius: 18,
                background: input.trim() ? "linear-gradient(135deg, #FF385C, #e31c5f)" : "#e8e2da",
                display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame bg="#fff">
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "44px 14px 10px", borderBottom: "1px solid #eee", background: "#fff" }}>
        <div onClick={() => { setStarted(false); setMsgs([]); }} style={{ cursor: "pointer" }}><BackArrow /></div>
        <div style={{ width: 32, height: 32, borderRadius: 16, background: "conic-gradient(from 0deg, #222, #666, #222)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 15, filter: "brightness(0)" }}>🦦</span></div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>OtterBnB Travel AI</div>
          <div style={{ fontSize: 11, color: "#222", fontWeight: 600 }}>● Online</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px", background: "#fafafa" }}>
        {msgs.map((m, i) => {
          if (m.from === "user") return (
            <div key={i} style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
              <div><div style={{ background: "#222", color: "#fff", borderRadius: "18px 18px 4px 18px", padding: "12px 16px", maxWidth: 240, fontSize: 14, lineHeight: 1.5 }}>{m.text}</div>
              <div style={{ fontSize: 10, color: "#aaa", textAlign: "right", marginTop: 3 }}>{m.time}</div></div>
            </div>
          );
          if (m.from === "ai") return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 26, height: 26, borderRadius: 13, flexShrink: 0, background: "#8B4513", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, marginTop: 2 }}><span>🦦</span></div>
              <div style={{ maxWidth: 270 }}>
                <div style={{ background: "#fff", borderRadius: "4px 18px 18px 18px", padding: "12px 14px", fontSize: 13, lineHeight: 1.5, border: "1px solid #e8e2da", marginBottom: 8 }}>{m.intro}</div>
                {m.cards && m.cards.map((c, j) => (
                  <div key={j} style={{ borderRadius: 14, overflow: "hidden", marginBottom: 8, border: "1px solid #e8e2da", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                    <div style={{ height: 90, background: `linear-gradient(135deg, ${c.grad[0]}, ${c.grad[1]})`, position: "relative", display: "flex", alignItems: "flex-end", padding: 10 }}>
                      <span style={{ background: "rgba(0,0,0,0.4)", color: "#fff", fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 6 }}>★ {c.rating}</span>
                      <div style={{ position: "absolute", top: 8, right: 8 }}><HeartBtn dark /></div>
                    </div>
                    <div style={{ padding: "10px 12px" }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#222" }}>{c.title}</div>
                      <div style={{ fontSize: 12, color: "#717171", marginTop: 2 }}>{c.guests} · {c.feat}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#FF385C", marginTop: 4 }}>{c.price}</div>
                    </div>
                  </div>
                ))}
                <div style={{ background: "#fff", borderRadius: "4px 18px 18px 18px", padding: "10px 14px", fontSize: 13, border: "1px solid #e8e2da" }}>{m.outro}</div>
                <div style={{ fontSize: 10, color: "#aaa", marginTop: 3 }}>{m.time} · 🦦 OtterBnB AI</div>
              </div>
            </div>
          );
          return null;
        })}
        {typing && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: "#8B4513", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}><span>🦦</span></div>
            <div style={{ background: "#fff", borderRadius: "4px 16px 16px 16px", padding: "14px 18px", border: "1px solid #e8e2da", display: "flex", gap: 5 }}>
              {[0,1,2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: "#ccc", animation: `bounce 1.2s infinite ${i * 0.2}s` }} />)}
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px 28px", borderTop: "1px solid #eee", background: "#fff" }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Ask anything about your trip..." style={{ flex: 1, height: 40, borderRadius: 20, border: "1px solid #ddd", padding: "0 14px", fontSize: 14, outline: "none", background: "#f9f9f9" }} />
        <div onClick={() => handleSend()} style={{ width: 40, height: 40, borderRadius: 20, background: input.trim() ? "linear-gradient(135deg, #FF385C, #e31c5f)" : "#e0e0e0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
        </div>
      </div>
      <style>{`@keyframes bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }`}</style>
    </PhoneFrame>
  );
};


/* ═══════════════════════════════════════════
   PAGE: SWIPE LISTINGS (TINDER-STYLE)
   ═══════════════════════════════════════════ */
const SwipeListingsPage = () => {
  const swipeListings = [
    { id: 1, title: "Cliffside Villa in Santorini", loc: "Oia, Greece", price: "$320", rating: "4.98", reviews: 234, beds: 3, baths: 2, guests: 6, feat: "Infinity pool · Caldera views", tag: "Superhost", host: "Elena", hostYears: 8,
      grad: "linear-gradient(160deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)", emoji: "🏛️",
      desc: "Wake up to the most spectacular sunrise over the Aegean Sea. This stunning villa features whitewashed walls, private infinity pool overlooking the caldera, and a sun-drenched terrace perfect for evening cocktails. Walking distance to Oia's famous blue-domed churches and charming shops.",
      amenities: ["Pool", "WiFi", "Kitchen", "A/C", "Parking", "Washer", "Ocean view", "BBQ"],
      rules: ["No smoking", "No pets", "Check-in after 3 PM", "Check-out by 11 AM", "Max 6 guests"] },
    { id: 2, title: "Treehouse Retreat in Ubud", loc: "Bali, Indonesia", price: "$89", rating: "4.95", reviews: 412, beds: 1, baths: 1, guests: 2, feat: "Jungle canopy · Rice terraces", tag: "Guest favourite", host: "Wayan", hostYears: 5,
      grad: "linear-gradient(160deg, #064e3b 0%, #059669 50%, #34d399 100%)", emoji: "🌿",
      desc: "Nestled high in the treetops of Ubud's sacred monkey forest, this eco-luxury treehouse offers a once-in-a-lifetime stay. Fall asleep to the sounds of the jungle, wake up to birdsong, and enjoy your morning coffee overlooking terraced rice paddies stretching to the horizon.",
      amenities: ["WiFi", "Breakfast", "Fan", "Yoga deck", "Nature trail", "Outdoor shower"],
      rules: ["No smoking", "Eco-friendly products only", "Check-in after 2 PM", "Quiet hours 10 PM"] },
    { id: 3, title: "Beachfront Bungalow", loc: "Tulum, Mexico", price: "$175", rating: "4.93", reviews: 178, beds: 2, baths: 1, guests: 4, feat: "Private beach · Rooftop deck", tag: "Rare find", host: "Carlos", hostYears: 3,
      grad: "linear-gradient(160deg, #0e7490 0%, #06b6d4 40%, #fde68a 100%)", emoji: "🏖️",
      desc: "Step directly from your door onto powder-white sand. This bohemian-chic bungalow blends rustic charm with modern comfort. Spend your days snorkeling in crystal-clear cenotes, exploring Mayan ruins, and your evenings watching the sunset from your private rooftop.",
      amenities: ["Beach access", "WiFi", "Kitchen", "Bikes", "Hammocks", "Rooftop", "Snorkel gear"],
      rules: ["No parties", "No smoking indoors", "Check-in after 3 PM", "Max 4 guests"] },
    { id: 4, title: "Alpine A-Frame Cabin", loc: "Chamonix, France", price: "$210", rating: "4.97", reviews: 89, beds: 2, baths: 1, guests: 4, feat: "Mountain views · Hot tub", tag: "Superhost", host: "Pierre", hostYears: 6,
      grad: "linear-gradient(160deg, #4c1d95 0%, #7c3aed 40%, #e2e8f0 100%)", emoji: "🏔️",
      desc: "A picture-perfect A-frame nestled at the foot of Mont Blanc. Cozy up by the wood-burning fireplace after a day on the slopes, or soak in the outdoor hot tub under a blanket of stars. The cabin features floor-to-ceiling windows framing the most dramatic alpine panorama.",
      amenities: ["Hot tub", "WiFi", "Fireplace", "Kitchen", "Ski storage", "Heated floors", "Mountain view"],
      rules: ["Remove shoes indoors", "No smoking", "Check-in 4–8 PM", "Firewood provided"] },
    { id: 5, title: "Desert Dome Under Stars", loc: "Joshua Tree, CA", price: "$155", rating: "4.96", reviews: 321, beds: 1, baths: 1, guests: 2, feat: "Stargazing · Fire pit", tag: "Unique stay", host: "Maya", hostYears: 4,
      grad: "linear-gradient(160deg, #1e1b4b 0%, #4c1d95 40%, #d97706 100%)", emoji: "🏜️",
      desc: "Sleep under a canopy of stars in this geodesic dome surrounded by Joshua trees. Spend sunset hours by the fire pit, wake to golden desert light, and disconnect from the world in this truly unique desert escape.",
      amenities: ["Fire pit", "WiFi", "Kitchenette", "Stargazing telescope", "Outdoor shower", "Hammock"],
      rules: ["No loud music", "Leave no trace", "Check-in by 6 PM", "Max 2 guests"] },
    { id: 6, title: "Lakeside Log Cabin", loc: "Lake Tahoe, CA", price: "$245", rating: "4.94", reviews: 156, beds: 3, baths: 2, guests: 6, feat: "Private dock · Kayaks included", tag: "Guest favourite", host: "Sarah", hostYears: 7,
      grad: "linear-gradient(160deg, #0c4a6e 0%, #0284c7 50%, #365314 100%)", emoji: "🛶",
      desc: "Your own lakeside paradise. This classic log cabin sits right on the water with a private dock and two kayaks. Spend mornings paddling on mirror-still water, afternoons hiking nearby trails, and evenings gathered around the outdoor fire pit.",
      amenities: ["Dock", "Kayaks", "WiFi", "Fireplace", "Kitchen", "BBQ", "Lake view", "Hot tub"],
      rules: ["Life jackets required on dock", "No smoking", "Check-in after 4 PM", "Quiet after 10 PM"] },
  ];

  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState(0);
  const [tab, setTab] = useState("details");
  const dragRef = useRef({ startX: null, dragX: 0 });
  const [dragX, setDragX] = useState(0);
  const [swiping, setSwiping] = useState(null);
  const cardRef = useRef(null);

  const card = swipeListings[current % swipeListings.length];
  const nextCard = swipeListings[(current + 1) % swipeListings.length];
  const tabs = ["details", "perks", "host"];

  const handleSwipe = (dir) => {
    setSwiping(dir);
    if (dir === "right") setLiked(l => l + 1);
    setTimeout(() => { setCurrent(i => i + 1); setSwiping(null); setDragX(0); dragRef.current = { startX: null, dragX: 0 }; setTab("details"); }, 300);
  };

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const onStart = (x) => { dragRef.current.startX = x; };
    const onMove = (x) => {
      if (dragRef.current.startX === null) return;
      const dx = x - dragRef.current.startX;
      dragRef.current.dragX = dx;
      setDragX(dx);
    };
    const onEnd = () => {
      const dx = dragRef.current.dragX;
      if (dx > 80) handleSwipe("right");
      else if (dx < -80) handleSwipe("left");
      else setDragX(0);
      dragRef.current = { startX: null, dragX: 0 };
    };
    const touchStart = (e) => { e.preventDefault(); e.stopPropagation(); onStart(e.touches[0].clientX); };
    const touchMove = (e) => { e.preventDefault(); e.stopPropagation(); onMove(e.touches[0].clientX); };
    const touchEnd = (e) => { e.preventDefault(); e.stopPropagation(); onEnd(); };
    const mouseDown = (e) => { e.preventDefault(); onStart(e.clientX); };
    const mouseMove = (e) => { e.preventDefault(); onMove(e.clientX); };
    const mouseUp = (e) => { onEnd(); };
    const mouseLeave = () => { if (dragRef.current.startX !== null) { setDragX(0); dragRef.current = { startX: null, dragX: 0 }; } };
    el.addEventListener("touchstart", touchStart, { passive: false });
    el.addEventListener("touchmove", touchMove, { passive: false });
    el.addEventListener("touchend", touchEnd, { passive: false });
    el.addEventListener("mousedown", mouseDown);
    el.addEventListener("mousemove", mouseMove);
    el.addEventListener("mouseup", mouseUp);
    el.addEventListener("mouseleave", mouseLeave);
    return () => {
      el.removeEventListener("touchstart", touchStart);
      el.removeEventListener("touchmove", touchMove);
      el.removeEventListener("touchend", touchEnd);
      el.removeEventListener("mousedown", mouseDown);
      el.removeEventListener("mousemove", mouseMove);
      el.removeEventListener("mouseup", mouseUp);
      el.removeEventListener("mouseleave", mouseLeave);
    };
  });

  const getCardStyle = () => {
    if (swiping === "left") return { transform: "translateX(-120%) rotate(-15deg)", opacity: 0, transition: "all 0.3s" };
    if (swiping === "right") return { transform: "translateX(120%) rotate(15deg)", opacity: 0, transition: "all 0.3s" };
    return { transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`, transition: "none" };
  };

  return (
    <PhoneFrame bg="#f7f7f7">
      <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 680 }}>
      {/* Header */}
      <div style={{ padding: "44px 16px 6px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff" }}>
        <Logo size={28} />
        <span style={{ fontSize: 12, color: "#717171" }}>❤️ {liked}</span>
      </div>

      {/* Swipeable card */}
      <div style={{ height: 225, padding: "6px 14px", position: "relative", flexShrink: 0 }}>
        <div style={{ position: "absolute", top: 10, left: 18, right: 18, bottom: 2, borderRadius: 16, background: nextCard.grad, opacity: 0.35, transform: "scale(0.95)" }} />
        <div
          ref={cardRef}
          style={{ position: "absolute", top: 6, left: 14, right: 14, bottom: 0, cursor: "grab", touchAction: "none", userSelect: "none", WebkitUserSelect: "none", ...getCardStyle() }}
        >
          <div style={{ height: "100%", borderRadius: 16, overflow: "hidden", position: "relative", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
            <div style={{ position: "absolute", inset: 0, background: card.grad }} />
            <span style={{ position: "absolute", top: "18%", left: "50%", transform: "translateX(-50%)", fontSize: 50 }}>{card.emoji}</span>
            {dragX > 30 && <div style={{ position: "absolute", top: 18, left: 14, border: "3px solid #22c55e", borderRadius: 8, padding: "2px 8px", transform: "rotate(-12deg)", zIndex: 10 }}><span style={{ fontSize: 16, fontWeight: 900, color: "#22c55e" }}>LIKE</span></div>}
            {dragX < -30 && <div style={{ position: "absolute", top: 18, right: 14, border: "3px solid #ef4444", borderRadius: 8, padding: "2px 8px", transform: "rotate(12deg)", zIndex: 10 }}><span style={{ fontSize: 16, fontWeight: 900, color: "#ef4444" }}>NOPE</span></div>}
            <div style={{ position: "absolute", top: 10, left: 10 }}><span style={{ background: "rgba(255,255,255,0.9)", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 12 }}>{card.tag}</span></div>
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.8))", padding: "24px 14px 12px" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", fontFamily: "'DM Serif Display', Georgia, serif" }}>{card.title}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{card.loc} · ★ {card.rating}</span>
                <span style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>{card.price}<span style={{ fontSize: 10, fontWeight: 400 }}>/nt</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* iOS segmented control */}
      <div style={{ margin: "8px 14px 0", background: "#ebebeb", borderRadius: 10, padding: 3, display: "flex" }}>
        {tabs.map(t => (
          <div key={t} onClick={() => setTab(t)} style={{
            flex: 1, textAlign: "center", padding: "8px 0", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
            background: tab === t ? "#fff" : "transparent", color: tab === t ? "#222" : "#888",
            boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            textTransform: "capitalize", transition: "all 0.2s"
          }}>{t}</div>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px 14px" }}>
        {tab === "details" && (
          <div style={{ background: "#fff", borderRadius: 14, padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#FF385C" }}>{card.price}<span style={{ fontSize: 12, fontWeight: 400, color: "#888" }}> /night</span></div>
              <div style={{ background: "#f7f7f7", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600 }}>★ {card.rating}</div>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              {[`${card.beds} beds`, `${card.baths} bath`, `${card.guests} guests`].map(s => (
                <span key={s} style={{ fontSize: 11, padding: "6px 10px", borderRadius: 8, background: "#f7f7f7", color: "#444" }}>{s}</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: "#FF385C", fontWeight: 600, marginBottom: 10 }}>{card.feat}</div>
            <p style={{ fontSize: 12, color: "#555", lineHeight: 1.65, margin: 0 }}>{card.desc}</p>
          </div>
        )}
        {tab === "perks" && (
          <div>
            <div style={{ background: "#fff", borderRadius: 14, padding: "16px", marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>What's included</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {card.amenities.map(a => (
                  <div key={a} style={{ padding: "10px", borderRadius: 10, background: "#f7f7f7", fontSize: 12, color: "#444", display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: "#22c55e" }}>✓</span> {a}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 14, padding: "16px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>House rules</div>
              {card.rules.map((r, i) => (
                <div key={i} style={{ fontSize: 12, color: "#555", padding: "6px 0", display: "flex", gap: 8 }}>
                  <span>•</span><span>{r}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === "host" && (
          <div style={{ background: "#fff", borderRadius: 14, padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 26 }}>🧑</span></div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{card.host}</div>
                <div style={{ fontSize: 11, color: "#717171" }}>{card.tag}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              {[{ label: "Years", val: card.hostYears }, { label: "Rating", val: card.rating }, { label: "Reviews", val: card.reviews }].map(s => (
                <div key={s.label} style={{ flex: 1, textAlign: "center", padding: "10px 0", background: "#f7f7f7", borderRadius: 10 }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#222" }}>{s.val}</div>
                  <div style={{ fontSize: 9, color: "#717171", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: "12px", background: "#f7f7f7", borderRadius: 12 }}>
              <p style={{ fontSize: 11, fontStyle: "italic", color: "#555", lineHeight: 1.6, margin: 0 }}>"Hosting is my passion. I go the extra mile — fresh flowers, handwritten welcome notes, and curated neighborhood guides for every guest."</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom buttons - black Like */}
      <div style={{ display: "flex", gap: 10, padding: "8px 14px 28px", background: "#f7f7f7" }}>
        <div onClick={() => handleSwipe("left")} style={{ flex: 1, padding: "12px", borderRadius: 24, background: "#fff", textAlign: "center", cursor: "pointer", fontWeight: 700, fontSize: 14, color: "#444" }}>✕ Pass</div>
        <div onClick={() => handleSwipe("right")} style={{ flex: 1, padding: "12px", borderRadius: 24, background: "#222", textAlign: "center", cursor: "pointer", fontWeight: 700, fontSize: 14, color: "#fff" }}>♥ Like</div>
      </div>
      </div>
    </PhoneFrame>
  );
};


/* ═══════════════════════════════════════════
   PAGE: MAP VIEW
   ═══════════════════════════════════════════ */
const MapViewPage = () => {
  const [selectedPin, setSelectedPin] = useState(null);
  const pins = [
    { id: 1, x: 25, y: 32, price: "$3,430", title: "Presidio Heights Victorian", rating: "4.95", beds: 2, grad: ["#8fb996","#4a7c59"] },
    { id: 2, x: 55, y: 22, price: "$2,380", title: "North Beach Flat", rating: "4.88", beds: 1, grad: ["#0891b2","#22d3ee"] },
    { id: 3, x: 62, y: 27, price: "$3,150", title: "Nob Hill Apartment", rating: "4.92", beds: 2, grad: ["#7c3aed","#a78bfa"] },
    { id: 4, x: 45, y: 35, price: "$2,385", title: "Pacific Heights Suite", rating: "4.90", beds: 1, grad: ["#ea580c","#fb923c"] },
    { id: 5, x: 35, y: 40, price: "$3,280", title: "Western Addition Loft", rating: "4.87", beds: 2, grad: ["#1e40af","#3b82f6"] },
    { id: 6, x: 58, y: 38, price: "$3,350", title: "Private Suite in Stunning Vegan Penthouse", rating: "5.0", beds: 1, grad: ["#c4456d","#e06b8a"], featured: true },
    { id: 7, x: 28, y: 48, price: "$2,790", title: "Sunset District Home", rating: "4.84", beds: 3, grad: ["#166534","#22c55e"] },
    { id: 8, x: 50, y: 58, price: "$1,815", title: "Bernal Heights Cottage", rating: "4.93", beds: 1, grad: ["#b08968","#d4b896"] },
    { id: 9, x: 22, y: 65, price: "$2,300", title: "Daly City Studio", rating: "4.81", beds: 1, grad: ["#475569","#94a3b8"] },
    { id: 10, x: 48, y: 45, price: "$2,950", title: "Castro Modern Flat", rating: "4.96", beds: 2, grad: ["#b45309","#f59e0b"] },
  ];

  return (
    <PhoneFrame bg="#fff">
      <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 720 }}>
      {/* Header pill */}
      <div style={{ padding: "44px 16px 10px", background: "#fff", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <BackArrow />
          <div style={{ flex: 1, textAlign: "center", background: "#fff", borderRadius: 24, padding: "8px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#222" }}>San Francisco</div>
            <div style={{ fontSize: 11, color: "#717171" }}>Apr 1 – 30 · 1 guest</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: 18, border: "1px solid #ddd", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <FilterIcon />
          </div>
        </div>
      </div>

      {/* Map area */}
      <div style={{ flex: 1, position: "relative", background: "#f0ece3", overflow: "hidden" }}>
        {/* SF Map SVG */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 375 520">
          {/* Water - Bay to the east and north */}
          <path d="M280 0 L375 0 L375 520 L320 520 L300 480 L280 400 L260 320 L270 250 L290 180 L310 100 L300 50 Z" fill="#c5dbe8" opacity="0.5" />
          <path d="M0 0 L375 0 L375 50 L310 70 L250 60 L200 40 L150 30 L100 25 L50 15 L0 0 Z" fill="#c5dbe8" opacity="0.4" />
          {/* Ocean to the west */}
          <path d="M0 0 L0 520 L30 520 L20 400 L15 300 L10 200 L5 100 L0 0 Z" fill="#c5dbe8" opacity="0.3" />

          {/* Parks - Golden Gate Park */}
          <rect x="15" y="180" width="160" height="28" rx="4" fill="#c8dbb8" opacity="0.7" />
          {/* Presidio */}
          <path d="M15 60 L120 55 L140 80 L130 120 L80 130 L30 120 L15 90 Z" rx="8" fill="#c8dbb8" opacity="0.6" />
          {/* Twin Peaks area */}
          <circle cx="140" cy="280" r="20" fill="#c8dbb8" opacity="0.5" />
          {/* Glen Park */}
          <circle cx="180" cy="350" r="15" fill="#c8dbb8" opacity="0.4" />
          {/* Bernal Hill */}
          <circle cx="220" cy="380" r="12" fill="#c8dbb8" opacity="0.4" />

          {/* Major streets grid */}
          {/* Horizontal */}
          {[90, 140, 180, 220, 260, 300, 350, 400, 450].map(y => (
            <line key={`h${y}`} x1="20" y1={y} x2="280" y2={y} stroke="#ddd4c4" strokeWidth="1.5" opacity="0.6" />
          ))}
          {/* Vertical */}
          {[50, 90, 130, 170, 210, 250].map(x => (
            <line key={`v${x}`} x1={x} y1="60" x2={x} y2="480" stroke="#ddd4c4" strokeWidth="1.5" opacity="0.6" />
          ))}
          {/* Market Street - diagonal */}
          <line x1="270" y1="130" x2="100" y2="350" stroke="#d0c4b0" strokeWidth="3" opacity="0.5" />
          {/* Van Ness */}
          <line x1="150" y1="60" x2="150" y2="480" stroke="#d0c4b0" strokeWidth="2.5" opacity="0.5" />
          {/* 19th Ave */}
          <line x1="60" y1="60" x2="60" y2="480" stroke="#d0c4b0" strokeWidth="2.5" opacity="0.5" />

          {/* Labels */}
          <text x="90" y="198" fontSize="7" fill="#a09888" fontWeight="600" opacity="0.6" fontFamily="sans-serif">GOLDEN GATE PARK</text>
          <text x="50" y="85" fontSize="7" fill="#a09888" fontWeight="600" opacity="0.5" fontFamily="sans-serif">PRESIDIO OF</text>
          <text x="50" y="94" fontSize="7" fill="#a09888" fontWeight="600" opacity="0.5" fontFamily="sans-serif">SAN FRANCISCO</text>
          <text x="230" y="115" fontSize="7" fill="#a09888" fontWeight="600" opacity="0.5" fontFamily="sans-serif">FISHERMAN'S</text>
          <text x="230" y="124" fontSize="7" fill="#a09888" fontWeight="600" opacity="0.5" fontFamily="sans-serif">WHARF</text>
          <text x="200" y="220" fontSize="16" fill="#FF385C" fontWeight="700" opacity="0.35" fontFamily="sans-serif">Francisco</text>
          <text x="130" y="460" fontSize="8" fill="#a09888" fontWeight="500" opacity="0.5" fontFamily="sans-serif">Daly City</text>
          <text x="240" y="490" fontSize="8" fill="#a09888" fontWeight="500" opacity="0.5" fontFamily="sans-serif">Brisbane</text>
          <text x="180" y="420" fontSize="7" fill="#a09888" fontWeight="500" opacity="0.4" fontFamily="sans-serif">San Bruno</text>
          <text x="178" y="430" fontSize="7" fill="#a09888" fontWeight="500" opacity="0.4" fontFamily="sans-serif">Mountain</text>
          <text x="178" y="440" fontSize="7" fill="#a09888" fontWeight="500" opacity="0.4" fontFamily="sans-serif">State Park</text>
        </svg>

        {/* Price pins */}
        {pins.map(pin => (
          <div key={pin.id} onClick={() => setSelectedPin(selectedPin === pin.id ? null : pin.id)}
            style={{
              position: "absolute", left: `${pin.x}%`, top: `${pin.y}%`, transform: "translate(-50%, -50%)",
              zIndex: selectedPin === pin.id ? 20 : pin.featured ? 15 : 10, cursor: "pointer"
            }}>
            {pin.featured ? (
              <div style={{
                width: 40, height: 40, borderRadius: 20,
                background: selectedPin === pin.id ? "#222" : "#e8a838",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                border: "2px solid #fff"
              }}>
                <span style={{ fontSize: 18 }}>🏠</span>
              </div>
            ) : (
              <div style={{
                background: selectedPin === pin.id ? "#222" : "#fff",
                color: selectedPin === pin.id ? "#fff" : "#222",
                padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)", whiteSpace: "nowrap",
                border: "1px solid rgba(0,0,0,0.08)",
                transition: "all 0.15s"
              }}>{pin.price}</div>
            )}
          </div>
        ))}

        {/* Bottom sheet handle */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 28, background: "#fff", borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 -2px 10px rgba(0,0,0,0.05)" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "#ddd" }} />
        </div>

        {/* Selected pin card */}
        {selectedPin && (() => {
          const p = pins.find(x => x.id === selectedPin);
          return (
            <div style={{
              position: "absolute", bottom: 36, left: 12, right: 12,
              background: "#fff", borderRadius: 16, padding: 0, overflow: "hidden",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)", zIndex: 30
            }}>
              <div style={{ display: "flex" }}>
                <div style={{ width: 100, height: 100, background: `linear-gradient(135deg, ${p.grad[0]}, ${p.grad[1]})`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 32 }}>🏠</span>
                </div>
                <div style={{ padding: "10px 14px", flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#222", lineHeight: 1.3 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "#717171", marginTop: 2 }}>★ {p.rating} · {p.beds} bed{p.beds > 1 ? "s" : ""}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#FF385C", marginTop: 4 }}>{p.price}<span style={{ fontWeight: 400, fontSize: 12, color: "#888" }}> /month</span></div>
                  {p.featured && <div style={{ fontSize: 10, color: "#e8a838", fontWeight: 700, marginTop: 2 }}>🏆 Guest favorite · Top 5%</div>}
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Bottom tabs */}
      <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0 20px", borderTop: "1px solid #eee", background: "#fff" }}>
        {[{ i: "🔍", l: "search", a: true }, { i: "⭐", l: "favorites" }, { i: "➕", l: "post" }, { i: "👤", l: "account" }, { i: "💬", l: "feedback" }].map((t, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, opacity: t.a ? 1 : 0.5 }}>
            <span style={{ fontSize: 18 }}>{t.i}</span>
            <span style={{ fontSize: 10, fontWeight: t.a ? 700 : 500, color: t.a ? "#000" : "#717171" }}>{t.l}</span>
          </div>
        ))}
      </div>
      </div>
    </PhoneFrame>
  );
};


/* ═══════════════════════════════════════════
   PAGE: MARKETPLACE
   ═══════════════════════════════════════════ */
const MarketplacePage = () => {
  const [tab, setTab] = useState("browse");
  const items = [
    { id: 1, title: "Mid-Century Sofa", price: "$270", seller: "Maria K.", rating: "915", dist: "500m", time: "30 min ago", desc: "Beautiful cream fabric sofa in excellent condition. Selling due to move.", grad: ["#e8c89e", "#d4a06a"], emoji: "🛋️", tag: "Popular" },
    { id: 2, title: "Rosewood Coffee Table", price: "$60", seller: "Joy L.", rating: "221", dist: "500m", time: "1 hr ago", desc: "Rosewood + tile inlay. Smoke and pet free home. Great condition.", grad: ["#b08040", "#d4a060"], emoji: "🪵", tag: "Popular" },
    { id: 3, title: "Ceramic Plant Pot Set", price: "$35", seller: "Alex R.", rating: "89", dist: "1.2km", time: "2 hrs ago", desc: "Set of 3 handmade ceramic pots. Various sizes, neutral tones.", grad: ["#7aa870", "#a8d4a0"], emoji: "🪴", tag: null },
    { id: 4, title: "Vintage Record Player", price: "$120", seller: "Sam T.", rating: "342", dist: "800m", time: "45 min ago", desc: "Working vintage turntable. Great sound quality. Includes speakers.", grad: ["#6a4a3a", "#8a6a5a"], emoji: "🎵", tag: "Hot" },
    { id: 5, title: "Standing Desk", price: "$180", seller: "Chris W.", rating: "156", dist: "2km", time: "3 hrs ago", desc: "Electric sit-stand desk. 120cm wide. Barely used for 6 months.", grad: ["#4a5a7a", "#6a8aaa"], emoji: "💻", tag: null },
    { id: 6, title: "Hanging Pothos Plant", price: "$7", seller: "Nina P.", rating: "67", dist: "300m", time: "15 min ago", desc: "Healthy trailing pothos in macrame hanger. Low maintenance!", grad: ["#2d5a3d", "#4a8c6a"], emoji: "🌿", tag: "Just posted" },
  ];

  return (
    <PhoneFrame bg="#fff">
      {/* Header */}
      <div style={{ padding: "44px 16px 0", background: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Logo size={28} />
          <span style={{ fontSize: 15, fontWeight: 700, color: "#222" }}>Marketplace</span>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, background: "#f7f7f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #eee" }}>
          {["browse", "post"].map(t => (
            <div key={t} onClick={() => setTab(t)} style={{
              flex: 1, textAlign: "center", padding: "10px 0", cursor: "pointer",
              borderBottom: tab === t ? "2px solid #222" : "2px solid transparent",
              fontWeight: tab === t ? 700 : 500, fontSize: 14,
              color: tab === t ? "#222" : "#888"
            }}>{t === "browse" ? "🛍️ Browse" : "📸 Post"}</div>
          ))}
        </div>
      </div>

      {tab === "browse" ? (
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px", background: "#fafafa" }}>
          {/* Search */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff", borderRadius: 12, padding: "10px 14px", marginBottom: 14, border: "1px solid #eee" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span style={{ fontSize: 14, color: "#aaa" }}>Search marketplace...</span>
          </div>

          {/* Categories */}
          <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 14, paddingBottom: 2 }}>
            {[{ e: "🛋️", l: "Furniture" }, { e: "🌿", l: "Home & Garden" }, { e: "💻", l: "Electronics" }, { e: "👕", l: "Clothing" }].map((c, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 4, padding: "6px 12px",
                borderRadius: 20, background: i === 0 ? "#222" : "#fff",
                color: i === 0 ? "#fff" : "#444", fontSize: 12, fontWeight: 600,
                border: i === 0 ? "none" : "1px solid #ddd", whiteSpace: "nowrap"
              }}>
                <span>{c.e}</span> {c.l}
              </div>
            ))}
          </div>

          {/* Items grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {items.map(item => (
              <div key={item.id} style={{ borderRadius: 14, overflow: "hidden", background: "#fff", border: "1px solid #eee", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ height: 120, background: `linear-gradient(135deg, ${item.grad[0]}, ${item.grad[1]})`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 36 }}>{item.emoji}</span>
                  {item.tag && <span style={{ position: "absolute", top: 6, left: 6, background: item.tag === "Hot" ? "#FF385C" : item.tag === "Just posted" ? "#4ecdc4" : "rgba(0,0,0,0.6)", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 4 }}>{item.tag}</span>}
                  <div style={{ position: "absolute", top: 6, right: 6, width: 24, height: 24, borderRadius: 12, background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  </div>
                </div>
                <div style={{ padding: "8px 10px" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#222", lineHeight: 1.3 }}>{item.title}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: "#222" }}>{item.price}</span>
                    <span style={{ fontSize: 11, color: "#FF385C", fontWeight: 600, padding: "2px 8px", background: "#fff0f3", borderRadius: 4 }}>Chat</span>
                  </div>
                  <div style={{ fontSize: 10, color: "#aaa", marginTop: 3 }}>{item.dist} · {item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Post tab */
        <div style={{ flex: 1, overflowY: "auto", padding: "16px", background: "#fafafa" }}>
          {/* AI posting banner */}
          <div style={{ background: "linear-gradient(135deg, #f0e6ff, #e8f0ff)", borderRadius: 14, padding: "14px 16px", marginBottom: 16, border: "1px solid #d8d0f0", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ background: "#7c3aed", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 7px", borderRadius: 6 }}>✨ beta</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#4a3a7a" }}>Easy Posting with AI</span>
            <div style={{ marginLeft: "auto", width: 40, height: 22, borderRadius: 11, background: "#7c3aed", position: "relative" }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: "#fff", position: "absolute", top: 2, right: 2 }} />
            </div>
          </div>

          {/* Photo upload */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Photos</div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ width: 70, height: 70, borderRadius: 10, border: "2px dashed #ccc", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                <span style={{ fontSize: 10, color: "#999", marginTop: 2 }}>0/10</span>
              </div>
              {[["#d4a574", "🛋️"], ["#7aa870", "🪴"], ["#6a4a3a", "📐"]].map(([bg, e], i) => (
                <div key={i} style={{ width: 70, height: 70, borderRadius: 10, background: bg, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 24 }}>{e}</span>
                  {i === 0 && <span style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#222", color: "#fff", fontSize: 9, textAlign: "center", padding: "2px 0", borderRadius: "0 0 10px 10px" }}>Cover</span>}
                  <div style={{ position: "absolute", top: -4, right: -4, width: 18, height: 18, borderRadius: 9, background: "#666", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>×</div>
                </div>
              ))}
            </div>
          </div>

          {/* Title */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Title</div>
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #ddd", padding: "12px 14px", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 14 }}>✨</span>
              <div style={{ flex: 1, height: 14, background: "linear-gradient(90deg, #d8d0f0, #e8e0ff 60%, transparent)", borderRadius: 4 }} />
            </div>
          </div>

          {/* Categories */}
          <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
            {["Furniture", "Home & Garden", "Electronics"].map((c, i) => (
              <span key={c} style={{ fontSize: 12, padding: "6px 14px", borderRadius: 20, background: i === 0 ? "#222" : "#fff", color: i === 0 ? "#fff" : "#444", fontWeight: 600, border: i === 0 ? "none" : "1px solid #ddd" }}>{c}</span>
            ))}
          </div>

          {/* Description */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Description</div>
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #ddd", padding: "12px 14px", minHeight: 80 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 14 }}>✨</span>
                <div style={{ flex: 1, height: 12, background: "linear-gradient(90deg, #d8d0f0, #e8e0ff 70%, transparent)", borderRadius: 4 }} />
              </div>
              <div style={{ height: 12, background: "linear-gradient(90deg, #d8d0f0, #e8e0ff 90%, transparent)", borderRadius: 4, marginBottom: 6 }} />
              <div style={{ height: 12, background: "linear-gradient(90deg, #d8d0f0, #e8e0ff 50%, transparent)", borderRadius: 4, width: "60%" }} />
            </div>
          </div>

          {/* Price */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Price</div>
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #ddd", padding: "12px 14px", display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: "#222", marginRight: 4 }}>$</span>
              <span style={{ fontSize: 14, color: "#aaa" }}>Enter price</span>
            </div>
          </div>

          {/* Meet location */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Where to meet</div>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>Approximate location</div>
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #ddd", padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, color: "#222" }}>Downtown Coffee Shop</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </div>

          {/* Submit */}
          <div style={{ background: "linear-gradient(135deg, #FF385C, #e31c5f)", color: "#fff", textAlign: "center", padding: "14px 0", borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
            Post Listing
          </div>
        </div>
      )}
    </PhoneFrame>
  );
};


/* ═══════════════════════════════════════════
   PAGE: TRUSTED NETWORK
   ═══════════════════════════════════════════ */
const TrustedNetworkPage = () => (
  <PhoneFrame bg="#f7f7f7">
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "44px 18px 20px", background: "#f7f7f7" }}>
      <span style={{ fontSize: 44 }}>🦦</span>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#1e293b", lineHeight: 1.15, fontFamily: "'DM Serif Display', Georgia, serif", textAlign: "center", marginTop: 8 }}>Choose Your Circle</div>
      <div style={{ fontSize: 12, color: "#717171", marginTop: 6, textAlign: "center", lineHeight: 1.5 }}>Toggle each layer on or off.</div>

      <div style={{ width: "100%", marginTop: 24, display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { title: "Your Network", desc: "Colleagues at your company. Alumni networks.", color: "#FF385C", otters: 1, on: true },
          { title: "Adjacent Networks", desc: "Other similar companies. Other similar alumni networks.", color: "#222", otters: 2, on: true },
          { title: "Public", desc: "All verified OtterBnB users. Maximum reach for your listing.", color: "#222", otters: 4, on: false },
        ].map((t, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "16px", display: "flex", gap: 12, alignItems: "center", borderLeft: `3px solid ${t.color}`, opacity: t.on ? 1 : 0.6 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", flexShrink: 0, width: 44, gap: 2 }}>
              {Array.from({ length: t.otters }).map((_, j) => (
                <span key={j} style={{ fontSize: t.otters <= 2 ? 18 : 14 }}>🦦</span>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{t.title}</div>
              <div style={{ fontSize: 11, color: "#717171", lineHeight: 1.4, marginTop: 2 }}>{t.desc}</div>
            </div>
            {/* Toggle */}
            <div style={{ width: 42, height: 24, borderRadius: 12, background: t.on ? t.color : "#ddd", position: "relative", flexShrink: 0 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: "#fff", position: "absolute", top: 2, left: t.on ? 20 : 2, boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Reach summary */}
      <div style={{ marginTop: 16, width: "100%", background: "#fafafa", borderRadius: 12, padding: "14px 16px", border: "1px solid #eee" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#1e293b" }}>Your listing reaches</div>
            <div style={{ fontSize: 10, color: "#717171", marginTop: 2 }}>Your Network + Adjacent Networks</div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: "#FF385C" }}>~52K</div>
        </div>
        <div style={{ marginTop: 10, height: 6, borderRadius: 3, background: "#eee", overflow: "hidden", display: "flex" }}>
          <div style={{ width: "4%", height: "100%", background: "#FF385C", borderRadius: 3 }} />
          <div style={{ width: "10%", height: "100%", background: "#222", borderRadius: "0 3px 3px 0" }} />
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 6, height: 6, borderRadius: 3, background: "#FF385C" }} /><span style={{ fontSize: 9, color: "#717171" }}>Network</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 6, height: 6, borderRadius: 3, background: "#222" }} /><span style={{ fontSize: 9, color: "#717171" }}>Adjacent</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 6, height: 6, borderRadius: 3, background: "#ddd" }} /><span style={{ fontSize: 9, color: "#717171" }}>Public (off)</span></div>
        </div>
      </div>

      <div style={{ marginTop: 12, fontSize: 11, color: "#717171" }}>🦦 You control who sees your listing — always.</div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: PRIVATE & SECURE
   ═══════════════════════════════════════════ */
const PrivateSecurePage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minHeight: 680, padding: "44px 24px 20px", background: "linear-gradient(180deg, #ffffff 0%, #f7f7f7 50%, #ebebeb 100%)" }}>
      {/* Hero text */}
      <div style={{ textAlign: "center", marginTop: 30, marginBottom: 30 }}>
        <div style={{ fontSize: 40, fontWeight: 800, color: "#1e293b", lineHeight: 1.15, fontFamily: "'DM Serif Display', Georgia, serif" }}>100%</div>
        <div style={{ fontSize: 36, fontWeight: 800, color: "#1e293b", lineHeight: 1.15, fontFamily: "'DM Serif Display', Georgia, serif" }}>Verified &</div>
        <div style={{ fontSize: 36, fontWeight: 800, color: "#1e293b", lineHeight: 1.15, fontFamily: "'DM Serif Display', Georgia, serif" }}>Private</div>
      </div>

      {/* Card 1 - Trust verification */}
      <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px", width: "100%", maxWidth: 310, marginBottom: 16, textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", borderLeft: "3px solid #FF385C" }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#1e293b", lineHeight: 1.4 }}>Every user is verified</div>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#1e293b", lineHeight: 1.4 }}>through their workplace.</div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 8, lineHeight: 1.5 }}>LinkedIn, Google, or company email — your identity is confirmed, your privacy protected.</div>
      </div>

      {/* Card 2 - Email privacy */}
      <div style={{ background: "#fff", borderRadius: 20, padding: "28px 24px", width: "100%", maxWidth: 310, marginBottom: 16, textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", borderLeft: "3px solid #222" }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#1e293b", lineHeight: 1.4 }}>Your email stays private.</div>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#1e293b", lineHeight: 1.4 }}>Only the domain is used.</div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 8, lineHeight: 1.5 }}>We verify you work at Google, not who you are at Google. Trust without exposure.</div>
      </div>

      {/* Card 3 - OtterBot trust */}
      <div style={{ background: "#fff", borderRadius: 20, padding: "24px 24px", width: "100%", maxWidth: 310, textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", borderLeft: "3px solid #FF385C" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#1e293b", lineHeight: 1.4 }}>OtterBot protects every interaction</div>
        <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>AI-powered trust scoring • Fraud detection • Smart screening</div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: CIRCLE MESSAGING
   ═══════════════════════════════════════════ */
const CircleMessagingPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ display: "flex", flexDirection: "column", minHeight: 680 }}>
      {/* Hero section */}
      <div style={{ textAlign: "center", padding: "44px 24px 24px" }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: "#1e293b", lineHeight: 1.15, fontFamily: "'DM Serif Display', Georgia, serif" }}>Message Your</div>
        <div style={{ fontSize: 34, fontWeight: 800, color: "#1e293b", lineHeight: 1.15, fontFamily: "'DM Serif Display', Georgia, serif" }}>Circle</div>
        <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 8 }}>Connect with verified professionals you trust</div>
      </div>

      {/* Phone mockup */}
      <div style={{ margin: "0 auto", width: 290, background: "#fff", borderRadius: 28, border: "6px solid #1a1a1a", overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}>
        {/* Mini status bar */}
        <div style={{ padding: "8px 16px 6px", display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 600 }}>
          <span>9:41</span>
          <span style={{ fontSize: 10 }}>●●●●</span>
        </div>
        {/* Chat header */}
        <div style={{ padding: "4px 14px 10px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>‹</span>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Private Chat</span>
        </div>
        {/* Messages */}
        <div style={{ padding: "12px 12px 8px", display: "flex", flexDirection: "column", gap: 10 }}>
          {/* Google employee message */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
              <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            </div>
            <div style={{ background: "#3b82f6", borderRadius: "4px 14px 14px 14px", padding: "10px 12px", maxWidth: 190, fontSize: 12, lineHeight: 1.45, color: "#fff", fontWeight: 500 }}>
              Hi! I saw your listing in Bernal Heights. I work at Google — happy to share my verification. Is it available Jun 12-16?
            </div>
          </div>

          {/* User reply */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 6 }}>
            <div style={{ background: "#3b82f6", borderRadius: "14px 14px 4px 14px", padding: "10px 12px", maxWidth: 180, fontSize: 12, lineHeight: 1.45, color: "#fff", fontWeight: 500 }}>
              Yes! I'd love to host. Let me confirm dates and get everything set up 🦦
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#232F3E", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#FF9900", fontSize: 10, fontWeight: 800 }}>a</span>
            </div>
          </div>

          {/* Google employee follow up */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
              <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            </div>
            <div style={{ background: "#3b82f6", borderRadius: "4px 14px 14px 14px", padding: "10px 12px", maxWidth: 190, fontSize: 12, lineHeight: 1.45, color: "#fff", fontWeight: 500 }}>
              That's great! Can OtterBot send me the check-in details and WiFi info?
            </div>
          </div>

          {/* User reply with payment badge */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-end", gap: 6 }}>
            <div>
              <div style={{ background: "#3b82f6", borderRadius: "14px 14px 4px 14px", padding: "10px 12px", maxWidth: 180, fontSize: 12, lineHeight: 1.45, color: "#fff", fontWeight: 500 }}>
                Of course! OtterBot will handle everything 🦦✨
              </div>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#232F3E", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#FF9900", fontSize: 9, fontWeight: 800 }}>a</span>
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div style={{ padding: "8px 12px 12px", borderTop: "1px solid #eee", display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 16, color: "#aaa" }}>📎</span>
          <div style={{ flex: 1, fontSize: 12, color: "#ccc" }}>Send a message</div>
        </div>
        {/* Home indicator */}
        <div style={{ display: "flex", justifyContent: "center", paddingBottom: 8 }}>
          <div style={{ width: 100, height: 4, borderRadius: 2, background: "#ddd" }} />
        </div>
      </div>

      {/* Trust badges */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20, flexWrap: "wrap", padding: "0 20px" }}>
        {["🔒 End-to-end encrypted", "✅ Verified identities", "🦦 OtterBot moderated"].map((b, i) => (
          <div key={i} style={{ background: "#fff", border: "1px solid #ebebeb", borderRadius: 20, padding: "6px 14px", fontSize: 11, fontWeight: 600, color: "#475569", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>{b}</div>
        ))}
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: GUEST FAVORITES
   ═══════════════════════════════════════════ */
const GuestFavoritesPage = () => (
  <PhoneFrame bg="#fff">
    <div style={{ padding: "44px 20px 20px" }}>
      {/* Back + search header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <BackArrow />
        <span style={{ fontSize: 18 }}>🔍</span>
      </div>

      {/* Big rating */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 64, fontWeight: 800, color: "#1e293b", lineHeight: 1 }}>5.0</div>
        <div style={{ fontSize: 28, marginTop: 4 }}>🏆</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#1e293b", marginTop: 4, fontFamily: "'DM Serif Display', Georgia, serif" }}>Guest favorite</div>
        <div style={{ fontSize: 13, color: "#717171", marginTop: 6, lineHeight: 1.5, maxWidth: 280, margin: "6px auto 0" }}>This home is in the <b>top 5%</b> of eligible listings based on ratings, reviews, and reliability</div>
      </div>

      {/* Rating breakdown */}
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #eee", borderBottom: "1px solid #eee", padding: "16px 0" }}>
        {[
          { label: "Overall rating", value: null, isChart: true },
          { label: "Cleanliness", value: "5.0", icon: "✨" },
          { label: "Accuracy", value: "5.0", icon: "✓" },
          { label: "Check-in", value: "5.0", icon: "🔑" },
        ].map((r, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", borderRight: i < 3 ? "1px solid #eee" : "none", padding: "0 6px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#1e293b" }}>{r.label}</div>
            {r.isChart ? (
              <div style={{ marginTop: 6 }}>
                {[5, 4, 3, 2, 1].map(n => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 3, marginBottom: 2 }}>
                    <span style={{ fontSize: 8, color: "#717171", width: 8 }}>{n}</span>
                    <div style={{ flex: 1, height: 3, background: "#eee", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ width: n === 5 ? "95%" : n === 4 ? "4%" : "1%", height: "100%", background: "#1e293b", borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b", marginTop: 4 }}>{r.value}</div>
                <div style={{ fontSize: 16, marginTop: 2 }}>{r.icon}</div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Additional ratings */}
      <div style={{ display: "flex", justifyContent: "space-around", padding: "16px 0", borderBottom: "1px solid #eee" }}>
        {[
          { label: "Communication", value: "5.0", icon: "💬" },
          { label: "Location", value: "5.0", icon: "📍" },
          { label: "Value", value: "5.0", icon: "🏷️" },
        ].map((r, i) => (
          <div key={i} style={{ textAlign: "center", flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#1e293b" }}>{r.label}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b", marginTop: 4 }}>{r.value}</div>
            <div style={{ fontSize: 16, marginTop: 2 }}>{r.icon}</div>
          </div>
        ))}
      </div>

      {/* Review count + CTA */}
      <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#1e293b" }}>333 reviews</div>
          <div style={{ fontSize: 12, color: "#717171", marginTop: 2 }}>How reviews work</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#1e293b", border: "1px solid #ddd", borderRadius: 20, padding: "8px 16px" }}>Most relevant ▾</div>
      </div>

      {/* Preview review */}
      <div style={{ marginTop: 16, padding: "16px", background: "#fafafa", borderRadius: 14, border: "1px solid #eee" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: "#c7d2fe", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: "#4338ca" }}>I</span>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>Isabella</div>
            <div style={{ fontSize: 11, color: "#717171" }}>5 years on OtterBnB</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: "#f59e0b" }}>★★★★★</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#1e293b" }}>October 2025</span>
          <span style={{ fontSize: 11, color: "#717171" }}>· Stayed over a week</span>
        </div>
        <div style={{ fontSize: 13, color: "#444", lineHeight: 1.5 }}>I am SO grateful that I got to stay at Selena's. Not only does she have an absolutely beautiful and comfortable home, but she is inexplicably hospitable and kind...</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#1e293b", marginTop: 8 }}>Read more →</div>
      </div>

      {/* Superhost badge */}
      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#fff", borderRadius: 14, border: "1px solid #eee" }}>
        <div style={{ width: 48, height: 48, borderRadius: 24, background: "#FF385C", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 22 }}>🦦</span>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>Stay with Selena</div>
          <div style={{ fontSize: 12, color: "#717171" }}>Superhost · 13 years hosting</div>
        </div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: REVIEWS LIST
   ═══════════════════════════════════════════ */
const ReviewsListPage = () => {
  const reviews = [
    { name: "Isabella", loc: "5 years on OtterBnB", date: "October 2025", stay: "Stayed over a week", initial: "I", bg: "#c7d2fe", fg: "#4338ca",
      text: "I am SO grateful that I got to stay at Selena's. Not only does she have an absolutely beautiful and comfortable home, but she is inexplicably hospitable and kind. I stayed at Selena's while making a long term move to the city and my move/transition was made much easier by having a comfortable and warm place to stay with Selena. Words cannot describe how much I would recommend staying here to anyone I know. Thank you Selena for an amazing month!! Ciao!!!!" },
    { name: "Sriram", loc: "Ann Arbor, Michigan", date: "January 2026", stay: "Stayed over a week", initial: "S", bg: "#fed7aa", fg: "#c2410c",
      text: "Rarely you meet people who can change your life positively. Selena is one such rare gem. Her warmth, friendship, wit, kindness and compassion are not possible to put down in words. Selena's beautiful and elegant apartment is in the heart of the mission and close to the BART, Valencia street shopping district (tartine bakery, dandelion chocolates and several amazing restaurants and shops) and the vibrant mission district. Selena cooked amazing meals for me everyday. This has not been a trip for me. It's like I was visiting family I had known for years." },
    { name: "Robert", loc: "San Jose, California", date: "May 2025", stay: "Stayed over a week", initial: "R", bg: "#bbf7d0", fg: "#15803d",
      text: "Selena is Ms Hospitality, she served up delicious and healthy breakfasts and coffee daily. Her place is nice and well-equipped with everything you might need including a rooftop with great views. Mission is an interesting area, it has many restaurants and bars and some of the cheapest eats in SF. Easy access to public transportation like BART and muni." },
    { name: "James", loc: "11 years on OtterBnB", date: "April 2025", stay: "Stayed over a week", initial: "J", bg: "#bfdbfe", fg: "#1d4ed8",
      text: "Simply the best choice in San Francisco. Every morning Selena made me fresh coffee and delicious breakfast with all kinds of fresh fruits. During the weekend, she and her friend took me out for bike riding showing me beautiful city park and Pacific ocean. It was like staying at my best friend's house. Bed and room is super clean and comfortable!" },
    { name: "Daryl", loc: "Columbus, Ohio", date: "December 2025", stay: "Stayed about a week", initial: "D", bg: "#fde68a", fg: "#a16207",
      text: "Selena is a great and friendly host. She cooks breakfast and more!" },
    { name: "Michelle", loc: "Saint Paul, Minnesota", date: "May 2025", stay: "Stayed a few nights", initial: "M", bg: "#fbcfe8", fg: "#be185d",
      text: "Selena has a beautiful place in an urban setting. The condo was absolutely beautiful and spotless. Location is perfect for public transportation. Selena made us delicious breakfasts and coffee each morning. Wonderful and interesting conversationalist. We would love to stay again." },
  ];

  return (
    <PhoneFrame bg="#fff">
      <div style={{ padding: "44px 20px 20px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <BackArrow />
          <span style={{ fontSize: 18 }}>🔍</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#1e293b" }}>333 reviews</div>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 13, color: "#f59e0b" }}>★</span>
            <span style={{ fontSize: 15, fontWeight: 800, color: "#1e293b" }}>5.0</span>
          </div>
        </div>

        {/* Reviews list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {reviews.map((r, i) => (
            <div key={i} style={{ padding: "16px 0", borderBottom: i < reviews.length - 1 ? "1px solid #f0f0f0" : "none" }}>
              {/* Reviewer */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 40, height: 40, borderRadius: 20, background: r.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: r.fg }}>{r.initial}</span>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: "#717171" }}>{r.loc}</div>
                </div>
              </div>
              {/* Rating + date */}
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "#f59e0b" }}>★★★★★</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#1e293b" }}>{r.date}</span>
                <span style={{ fontSize: 11, color: "#717171" }}>· {r.stay}</span>
              </div>
              {/* Review text */}
              <div style={{ fontSize: 13, color: "#444", lineHeight: 1.55 }}>{r.text}</div>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
};


/* ═══════════════════════════════════════════
   PAGE: LOGIN / SIGN UP
   ═══════════════════════════════════════════ */
const LoginPage = () => (
  <PhoneFrame bg="#f7f7f7">
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f7f7", padding: "44px 0 0" }}>
      {/* Top section with logo */}
      <div style={{ padding: "40px 30px 0", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🦦</span>
          <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 28, fontWeight: 700, color: "#222" }}>OtterBnB</span>
        </div>
      </div>

      {/* Middle tagline */}
      <div style={{ textAlign: "center", padding: "0 30px" }}>
        <div style={{ fontSize: 14, color: "#717171", fontStyle: "italic" }}>Stay with people you trust</div>
        <div style={{ fontSize: 13, color: "#444", marginTop: 12 }}>You logged in last time with Facebook</div>
      </div>

      {/* Bottom buttons */}
      <div style={{ padding: "0 20px 40px" }}>
        <div style={{ fontSize: 13, color: "#717171", textAlign: "center", marginBottom: 8 }}>By continuing, you agree to our <span style={{ textDecoration: "underline", color: "#444" }}>Terms</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { label: "Continue with email", icon: "✉️" },
            { label: "Continue with LinkedIn", icon: "in", isText: true, color: "#0077B5" },
            { label: "Continue with Google", icon: "G", isText: true, color: "#4285F4" },
            { label: "Continue with Facebook", icon: "f", isText: true, color: "#1877F2" },
            { label: "Continue with phone number", icon: "📱" },
          ].map((btn, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              padding: "16px 20px", borderRadius: 30, background: "#fff",
              cursor: "pointer", position: "relative", border: "1px solid #ebebeb"
            }}>
              <span style={{ position: "absolute", left: 20 }}>
                {btn.isText
                  ? <span style={{ fontSize: 16, fontWeight: 800, color: btn.color }}>{btn.icon}</span>
                  : <span style={{ fontSize: 16 }}>{btn.icon}</span>
                }
              </span>
              <span style={{ fontSize: 15, fontWeight: 600, color: "#1e293b" }}>{btn.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </PhoneFrame>
);


/* ═══════════════════════════════════════════
   PAGE: ONBOARDING (D2 — Gray + Left Borders)
   ═══════════════════════════════════════════ */
const OnboardingPage = () => (
  <PhoneFrame bg="#f7f7f7">
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f7f7", padding: "44px 0 0" }}>
      <div style={{ padding: "16px 24px 0", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 22 }}>🦦</span>
        <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 18, color: "#222" }}>OtterBnB</span>
      </div>

      <div style={{ padding: "0 24px" }}>
        <div style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 36, fontWeight: 700, color: "#222", lineHeight: 1.15 }}>
          Welcome to<br/>the good side<br/>of travel.
        </div>
      </div>

      <div style={{ padding: "0 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { title: "Swipe Homes", desc: "Flip through stays like stories. Heart what you love.", accent: "#FF385C" },
          { title: "OtterBot", desc: "Like a friend who's been everywhere. Ask anything.", accent: "#222" },
          { title: "Circles", desc: "Connect with verified professionals you trust and others. Colleagues, adjacent networks, or the whole community.", accent: "#FF385C" },
          { title: "AI Search", desc: "It watches, it learns, it nails it. Your perfect stay, faster.", accent: "#222" },
        ].map((t, i) => (
          <div key={i} style={{ padding: "16px 14px", borderRadius: 14, background: "#fff", borderLeft: `3px solid ${t.accent}` }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#222", marginBottom: 4 }}>{t.title}</div>
            <div style={{ fontSize: 11, color: "#717171", lineHeight: 1.5 }}>{t.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: "0 20px 36px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 14 }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ width: i === 0 ? 24 : 8, height: 8, borderRadius: 4, background: i === 0 ? "#FF385C" : "#ddd" }} />
          ))}
        </div>
        <div style={{ padding: "16px", borderRadius: 30, background: "#222", textAlign: "center", cursor: "pointer" }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Let's go 🦦</span>
        </div>
      </div>
    </div>
  </PhoneFrame>
);



/* ═══════════════════════════════════════════
   LAUNCH WEBSITE
   ═══════════════════════════════════════════ */

const ScaledPhone = ({ children }) => (
  <div style={{ width: 280, height: 607, overflow: "hidden", borderRadius: 30, flexShrink: 0, position: "relative" }}>
    <div className="ob-scaled-phone-inner" style={{ transform: "scale(0.747)", transformOrigin: "top left", width: 375, height: 812, overflow: "hidden" }}>
      {children}
    </div>
  </div>
);

const showcasePages = [
  { name: "Sign Up / Log In", icon: "🔐", key: "login" },
  { name: "Onboarding", icon: "👋", key: "onboarding" },
  { name: "Profile", icon: "👤", key: "profile" },
  { name: "OtterBot", icon: "🦦", key: "otterbot" },
  { name: "Swipe Listings", icon: "🏡", key: "swipe" },
  { name: "Guest Chat", icon: "🤖", key: "guest" },
  { name: "Home", icon: "🏠", key: "home" },
  { name: "Trusted Network", icon: "🌐", key: "trust" },
  { name: "Circle Messaging", icon: "💬", key: "circle" },
  { name: "Homes Search", icon: "🔍", key: "search" },
  { name: "Listing Detail", icon: "🏡", key: "listing" },
  { name: "Guest Favorites", icon: "🏆", key: "favorites" },
  { name: "Reviews", icon: "⭐", key: "reviews" },
  { name: "Services", icon: "🛎️", key: "services" },
  { name: "Experiences", icon: "🎈", key: "experiences" },
  { name: "Trips", icon: "🧳", key: "trips" },
  { name: "Private & Secure", icon: "🛡️", key: "private" },
  { name: "Become Host", icon: "📋", key: "becomehost" },
  { name: "Host Messaging", icon: "💬", key: "hostmsg" },
  { name: "Map View", icon: "🗺️", key: "map" },
  { name: "Marketplace", icon: "🛍️", key: "marketplace" },
];

const showcaseInfo = {
  login: {
    title: "Sign Up / Log In",
    desc: "Clean, welcoming entry point. Sign up with Google, LinkedIn, or email — your identity is verified through trusted professional networks from day one.",
    features: [
      { icon: "🔐", title: "Secure Auth", desc: "Google, LinkedIn, or email sign-in" },
      { icon: "🛡️", title: "Verified from Day 1", desc: "Identity confirmed through your workplace" },
      { icon: "🦦", title: "Meet OtterBnB", desc: "Branded experience from first touch" },
    ],
  },
  onboarding: {
    title: "Onboarding",
    desc: "A delightful welcome experience. Swipe through features, connect your networks, and set up your profile in under a minute.",
    features: [
      { icon: "🏡", title: "Swipe Homes", desc: "Discover listings with a swipe" },
      { icon: "🦦", title: "Meet OtterBot", desc: "Your AI travel companion" },
      { icon: "🔗", title: "Connect Circles", desc: "Verify your professional networks" },
    ],
  },
  profile: {
    title: "Your Profile",
    desc: "Showcase your verified networks, education, and interests. Build trust before you even message a host.",
    features: [
      { icon: "🛡️", title: "Verified Badges", desc: "Google, LinkedIn, ID verification" },
      { icon: "🔗", title: "Circle Display", desc: "Show your trusted networks" },
      { icon: "⭐", title: "Reviews & Stats", desc: "Trips, reviews, and hosting history" },
    ],
  },
  otterbot: {
    title: "OtterBot AI",
    desc: "Your personal travel assistant. Ask anything about destinations, get recommendations, and plan trips — all powered by AI.",
    features: [
      { icon: "💬", title: "Natural Chat", desc: "Conversational AI that understands context" },
      { icon: "🗺️", title: "Trip Planning", desc: "Get personalized recommendations" },
      { icon: "⚡", title: "Instant Answers", desc: "No waiting for host responses" },
    ],
  },
  swipe: {
    title: "Swipe Listings",
    desc: "Swipe right on homes you love, left on ones you don't. See trust connections, amenities, and host details at a glance.",
    features: [
      { icon: "👆", title: "Swipe Interface", desc: "Fun, fast way to browse listings" },
      { icon: "📋", title: "Tabbed Details", desc: "Details, perks, and host info" },
      { icon: "🔗", title: "Trust Signals", desc: "See shared networks on every card" },
    ],
  },
  guest: {
    title: "Guest Chat + OtterBot",
    desc: "OtterBot answers listing questions instantly. When it can't, it escalates to the host. See your shared circles right in the chat.",
    features: [
      { icon: "🦦", title: "Auto-Answers", desc: "Bot handles common questions" },
      { icon: "⚡", title: "Smart Escalation", desc: "Seamless handoff to host" },
      { icon: "🔗", title: "Trust Card", desc: "Shared network badges in-chat" },
    ],
  },
  home: {
    title: "Home",
    desc: "Your personalized home feed. See recently viewed homes, explore trending stays in your area, and discover Homes, Experiences, and Services.",
    features: [
      { icon: "🏡", title: "Homes", desc: "Browse stays from your network" },
      { icon: "🎈", title: "Experiences", desc: "Activities led by locals" },
      { icon: "🛎️", title: "Services", desc: "Add-ons to make your stay special" },
    ],
  },
  trust: {
    title: "Trusted Network",
    desc: "See all your verified professional and alumni networks. Choose exactly who sees your listing — your circles, your rules.",
    features: [
      { icon: "🎓", title: "Alumni Networks", desc: "Stanford, MIT, BITS Pilani & more" },
      { icon: "💼", title: "Professional", desc: "Google, Amazon, McKinsey & more" },
      { icon: "✓", title: "Verification", desc: "Every circle is independently verified" },
    ],
  },
  circle: {
    title: "Circle Messaging",
    desc: "Message hosts and guests with full context. See shared circles, verified badges, and trust scores right in your conversation.",
    features: [
      { icon: "🔒", title: "E2E Encrypted", desc: "Every message is private and secure" },
      { icon: "🦦", title: "Bot Moderated", desc: "OtterBot keeps conversations safe" },
      { icon: "🔗", title: "Network Context", desc: "Shared connections shown inline" },
    ],
  },
  search: {
    title: "Homes Search",
    desc: "Search by location, dates, price, and network. Filter results to show only listings from your trusted circles.",
    features: [
      { icon: "📍", title: "Location Search", desc: "Find homes in any city worldwide" },
      { icon: "🔗", title: "Network Filter", desc: "Show only circle-connected hosts" },
      { icon: "🗺️", title: "Map View", desc: "See listings on an interactive map" },
    ],
  },
  listing: {
    title: "Listing Detail",
    desc: "Full listing page with photos, amenities, host info, and reviews. See your trust connection to the host before you book.",
    features: [
      { icon: "📸", title: "Photo Gallery", desc: "Swipeable high-res photos" },
      { icon: "🏠", title: "Full Amenities", desc: "Everything you need to know" },
      { icon: "🔗", title: "Host Trust Score", desc: "See shared network connections" },
    ],
  },
  favorites: {
    title: "Guest Favorites",
    desc: "Your saved and liked listings in one place. Organize favorites by trip or destination and share with travel companions.",
    features: [
      { icon: "❤️", title: "Saved Listings", desc: "All your liked homes" },
      { icon: "📂", title: "Collections", desc: "Organize by trip or city" },
      { icon: "📤", title: "Share Lists", desc: "Plan trips with friends" },
    ],
  },
  reviews: {
    title: "Reviews",
    desc: "Read verified reviews from guests in your network. Trust scores weighted by how closely connected the reviewer is to you.",
    features: [
      { icon: "⭐", title: "Verified Reviews", desc: "Only from confirmed guests" },
      { icon: "🔗", title: "Network Weighted", desc: "Closer connections rank higher" },
      { icon: "📊", title: "Detailed Ratings", desc: "Cleanliness, location, value & more" },
    ],
  },
  services: {
    title: "Services",
    desc: "Add incredible services to your stay — private chefs, photographers, prepared meals, and more. All from verified providers.",
    features: [
      { icon: "👨‍🍳", title: "Private Chefs", desc: "In-home dining experiences" },
      { icon: "📸", title: "Photography", desc: "Capture your trip memories" },
      { icon: "🍱", title: "Prepared Meals", desc: "Fresh meals delivered" },
    ],
  },
  experiences: {
    title: "Experiences",
    desc: "Find unforgettable experiences led by locals. Cooking classes, guided tours, workshops, and unique activities in every city.",
    features: [
      { icon: "🎨", title: "Unique Activities", desc: "Curated by local experts" },
      { icon: "⏱️", title: "Flexible Duration", desc: "From 1 hour to full-day" },
      { icon: "⭐", title: "Top Rated", desc: "Only the best experiences" },
    ],
  },
  trips: {
    title: "Trips",
    desc: "Manage all your upcoming, active, and past trips. Access check-in details, host contacts, and OtterBot assistance.",
    features: [
      { icon: "📅", title: "Trip Timeline", desc: "Past, current, and upcoming stays" },
      { icon: "🔑", title: "Check-in Info", desc: "Access codes and directions" },
      { icon: "💬", title: "Quick Contact", desc: "Message hosts instantly" },
    ],
  },
  private: {
    title: "Private & Secure",
    desc: "100% verified and private. Every user confirmed through their workplace. Your email stays private — only the domain is used.",
    features: [
      { icon: "🛡️", title: "Workplace Verified", desc: "LinkedIn, Google, or company email" },
      { icon: "🔒", title: "Email Private", desc: "Only the domain is used for matching" },
      { icon: "🦦", title: "AI Protection", desc: "OtterBot monitors every interaction" },
    ],
  },
  becomehost: {
    title: "Become a Host",
    desc: "List your space in minutes. Set your price, upload photos, and choose which networks can see your listing.",
    features: [
      { icon: "📸", title: "Easy Listing", desc: "Upload photos and describe your space" },
      { icon: "💰", title: "Smart Pricing", desc: "AI-suggested rates for your area" },
      { icon: "🎯", title: "Network Targeting", desc: "Choose who sees your listing" },
    ],
  },
  hostmsg: {
    title: "Host Messaging",
    desc: "Manage guest conversations with OtterBot assistance. Auto-respond to common questions and focus on the personal touches.",
    features: [
      { icon: "🦦", title: "Bot Assists", desc: "OtterBot drafts replies for you" },
      { icon: "💬", title: "Quick Replies", desc: "One-tap common responses" },
      { icon: "📊", title: "Guest Insights", desc: "See guest circles and trust score" },
    ],
  },
  map: {
    title: "Map View",
    desc: "See all listings on an interactive map. Filter by network, price, and amenities. Zoom into neighborhoods you love.",
    features: [
      { icon: "📍", title: "Pin Clusters", desc: "Browse dense listing areas" },
      { icon: "🔗", title: "Network Overlay", desc: "Highlight circle-connected hosts" },
      { icon: "💰", title: "Price Markers", desc: "See prices right on the map" },
    ],
  },
  marketplace: {
    title: "Marketplace",
    desc: "Three interconnected marketplaces — Homes, Services, and Experiences — all sharing a unified trust layer.",
    features: [
      { icon: "🏡", title: "Homes", desc: "Verified stays worldwide" },
      { icon: "🛎️", title: "Services", desc: "Add-ons from trusted providers" },
      { icon: "🎈", title: "Experiences", desc: "Local activities and tours" },
    ],
  },
};

const ShowcaseScreen = ({ pageKey }) => {
  const map = {
    login: <LoginPage />,
    onboarding: <OnboardingPage />,
    profile: <ProfilePage />,
    otterbot: <AIChatPage />,
    swipe: <SwipeListingsPage />,
    guest: <GuestChatPage />,
    home: <HomePage />,
    trust: <TrustedNetworkPage />,
    circle: <CircleMessagingPage />,
    search: <HomesSearchPage />,
    listing: <ListingDetailPage />,
    favorites: <GuestFavoritesPage />,
    reviews: <ReviewsListPage />,
    services: <ServicesPage />,
    experiences: <ExperiencesPage />,
    trips: <TripsPage />,
    private: <PrivateSecurePage />,
    becomehost: <HostPage />,
    hostmsg: <MessagingPage />,
    map: <MapViewPage />,
    marketplace: <MarketplacePage />,
  };
  return map[pageKey] || null;
};

export default function OtterBnBLaunch() {
  const [signupEmail, setSignupEmail] = useState("");
  const [signupDone, setSignupDone] = useState(false);
  const [wantHost, setWantHost] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", color: "#1a1a1a" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 0; height: 0; }
        input::placeholder { color: rgba(255,255,255,0.3); }

        /* Tablet (iPad) */
        @media (max-width: 1024px) {
          .ob-hero { padding: 100px 32px 60px !important; }
          .ob-hero-inner { gap: 40px !important; }
          .ob-hero-inner h1 { font-size: 48px !important; }
          .ob-signup { padding: 80px 24px !important; }
          .ob-signup h2 { font-size: 36px !important; }
          .ob-signup-left { padding: 32px 28px !important; }
          .ob-signup-right { padding: 32px 28px !important; }
          .ob-showcase h2 { font-size: 36px !important; }
          .ob-how { padding: 80px 24px !important; }
          .ob-how h2 { font-size: 36px !important; }
          .ob-footer { padding: 48px 24px 32px !important; }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .ob-nav { padding: 12px 16px !important; }
          .ob-nav-links a:not(.ob-nav-cta) { display: none !important; }
          .ob-hero { padding: 90px 20px 40px !important; min-height: auto !important; }
          .ob-hero-inner { flex-direction: column !important; gap: 24px !important; text-align: center !important; }
          .ob-hero-inner h1 { font-size: 32px !important; }
          .ob-hero-inner p { font-size: 14px !important; margin: 0 auto 20px !important; }
          .ob-hero-phone { display: none !important; }
          .ob-hero-pills { justify-content: center !important; }
          .ob-hero-pills > div { padding: 6px 12px !important; font-size: 11px !important; }
          .ob-signup { padding: 48px 16px !important; }
          .ob-signup h2 { font-size: 26px !important; }
          .ob-signup p { font-size: 14px !important; }
          .ob-signup-card { flex-direction: column !important; }
          .ob-signup-left { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.06) !important; padding: 24px 20px !important; }
          .ob-signup-right { padding: 24px 20px !important; }
          .ob-signup-right input { height: 44px !important; font-size: 14px !important; }
          .ob-signup-right button { height: 44px !important; font-size: 14px !important; }
          .ob-showcase { padding: 40px 0 48px !important; }
          .ob-showcase h2 { font-size: 24px !important; padding: 0 16px !important; }
          .ob-showcase p { padding: 0 16px !important; font-size: 13px !important; }
          .ob-train { gap: 12px !important; }
          .ob-train .ob-train-item { transform: scale(0.7); margin: 0 -24px; }
          .ob-how { padding: 48px 16px !important; }
          .ob-how h2 { font-size: 26px !important; }
          .ob-how-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          .ob-footer { padding: 32px 16px 24px !important; }
          .ob-footer-top { flex-direction: column !important; gap: 16px !important; text-align: center !important; }
          .ob-footer-bottom { flex-direction: column !important; gap: 10px !important; text-align: center !important; }
        }

        /* Small mobile */
        @media (max-width: 380px) {
          .ob-hero-inner h1 { font-size: 28px !important; }
          .ob-signup h2 { font-size: 22px !important; }
          .ob-train .ob-train-item { transform: scale(0.6); margin: 0 -32px; }
        }
      `}</style>

      {/* ═══ NAV ═══ */}
      <nav className="ob-nav" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "16px 48px", display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0,0,0,0.04)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, borderLeft: "3px solid #FF385C", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🦦</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div><span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 20, color: "#1a1a1a" }}>Otter</span><span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 20, color: "#FF385C", fontStyle: "italic" }}>BnB</span></div>
            <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 8, fontStyle: "italic", color: "#1a1a1a", marginTop: -2 }}>great stays</span>
          </div>
        </div>
        <div className="ob-nav-links" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <a href="#features" style={{ textDecoration: "none", fontSize: 14, fontWeight: 500, color: "#717171" }}>Features</a>
          <a href="#how" style={{ textDecoration: "none", fontSize: 14, fontWeight: 500, color: "#717171" }}>How It Works</a>
          <a href="#signup" className="ob-nav-cta" style={{ textDecoration: "none", padding: "10px 24px", background: "#222", color: "#fff", borderRadius: 24, fontSize: 13, fontWeight: 600 }}>Get Early Access</a>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="ob-hero" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "120px 48px 80px", background: "#FFF8F6", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", bottom: -200, right: -200, width: 600, height: 600, background: "radial-gradient(circle, rgba(255,56,92,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div className="ob-hero-inner" style={{ maxWidth: 1200, width: "100%", display: "flex", alignItems: "center", gap: 80, position: "relative", zIndex: 2 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", background: "#fff", borderRadius: 24, fontSize: 13, fontWeight: 600, color: "#FF385C", border: "1px solid rgba(255,56,92,0.15)", marginBottom: 28 }}>
              <div style={{ width: 8, height: 8, background: "#FF385C", borderRadius: "50%" }} />
              Launching 2026
            </div>
            <h1 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 64, lineHeight: 1.08, color: "#1a1a1a", marginBottom: 24 }}>
              Welcome to the<br /><em style={{ color: "#FF385C", fontStyle: "italic" }}>good side</em><br />of travel.
            </h1>
            <p style={{ fontSize: 18, color: "#717171", lineHeight: 1.7, maxWidth: 480, marginBottom: 40 }}>
              OtterBnB connects you with hosts and guests through verified professional networks. Stay with people you already trust — or people trusted by people you trust.
            </p>
            <div className="ob-hero-pills" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { icon: "🦦", label: "OtterBot AI assistant" },
                { icon: "🛡️", label: "Verified identities" },
                { icon: "🔗", label: "Network-only hosting" },
                { icon: "🔒", label: "End-to-end encrypted" },
                { icon: "⭐", label: "Reviews based trust" },
                { icon: "👆", label: "Swipe through homes" },
              ].map(p => (
                <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#fff", borderRadius: 20, fontSize: 13, fontWeight: 500, color: "#444", border: "1px solid #eee" }}>
                  <span style={{ fontSize: 15 }}>{p.icon}</span> {p.label}
                </div>
              ))}
            </div>
          </div>
          <div className="ob-hero-phone" style={{ flexShrink: 0, position: "relative" }}>
            <ScaledPhone><HomePage /></ScaledPhone>
            <div style={{ position: "absolute", bottom: 60, left: -50, background: "#fff", borderRadius: 16, padding: "10px 16px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
              🦦 OtterBot is active
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SIGNUP — S2 Split Layout ═══ */}
      <section id="signup" className="ob-signup" style={{ padding: "120px 48px", background: "#1a1a1a", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 20% 50%, rgba(255,56,92,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(66,133,244,0.06) 0%, transparent 50%)" }} />
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 48, color: "#fff", marginBottom: 16 }}>Join the <em style={{ color: "#FF385C", fontStyle: "italic" }}>trusted</em> travel network</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.55)", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>Whether you're looking for your next stay or ready to share your space — do it with people you know and trust.</p>
          </div>

          <div className="ob-signup-card" style={{ display: "flex", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, overflow: "hidden", backdropFilter: "blur(10px)" }}>
            {/* Left — Benefits */}
            <div className="ob-signup-left" style={{ flex: 1, padding: "48px 40px", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
              <h3 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 28, color: "#fff", marginBottom: 10 }}>The good side of travel</h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, marginBottom: 32 }}>Travel and host with people from your verified professional circles.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon: "🏡", text: "Swipe through verified homes" },
                  { icon: "🦦", text: "OtterBot answers questions 24/7" },
                  { icon: "🔗", text: "See shared connections with every host" },
                  { icon: "🛡️", text: "Every user verified through their workplace" },
                  { icon: "⭐", text: "Network-weighted reviews you can trust" },
                  { icon: "🔒", text: "End-to-end encrypted messaging" },
                ].map(f => (
                  <div key={f.text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 18 }}>{f.icon}</span>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.65)" }}>{f.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <div className="ob-signup-right" style={{ flex: 1, padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 }}>Get early access</div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 28, lineHeight: 1.5 }}>Be first to experience OtterBnB when we launch.</p>

              {!signupDone ? (
                <>
                  <input value={signupEmail} onChange={e => setSignupEmail(e.target.value)} placeholder="you@company.com" style={{ width: "100%", height: 52, borderRadius: 14, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.06)", padding: "0 18px", fontSize: 15, color: "#fff", outline: "none", fontFamily: "inherit", marginBottom: 14 }} />

                  <label onClick={() => setWantHost(!wantHost)} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "14px 16px", borderRadius: 14, background: wantHost ? "rgba(255,56,92,0.06)" : "rgba(255,255,255,0.02)", border: wantHost ? "1px solid rgba(255,56,92,0.2)" : "1px solid rgba(255,255,255,0.08)", transition: "all 0.2s", marginBottom: 18 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, border: wantHost ? "none" : "2px solid rgba(255,255,255,0.2)", background: wantHost ? "#FF385C" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", flexShrink: 0 }}>
                      {wantHost && <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>✓</span>}
                    </div>
                    <div>
                      <span style={{ fontSize: 14, color: "#fff", fontWeight: 600 }}>I'd also like to host</span>
                      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", display: "block", marginTop: 2 }}>Host to just your alumni and work circles, or open it to everyone — you decide</span>
                    </div>
                  </label>

                  <button onClick={() => signupEmail.includes("@") && setSignupDone(true)} style={{ width: "100%", height: 52, borderRadius: 14, border: "none", background: "#FF385C", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Join the Waitlist</button>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 14, textAlign: "center" }}>No spam. We'll notify you when we launch.</p>
                </>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 20px", background: "rgba(34,197,94,0.1)", borderRadius: 14, border: "1px solid rgba(34,197,94,0.2)", fontSize: 15, color: "#22c55e", fontWeight: 600 }}>🎉 You're on the list! We'll be in touch soon.</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ APP SHOWCASE — Continuous Train ═══ */}
      <section id="features" className="ob-showcase" style={{ background: "#f7f7f7" }}>
        <div style={{ textAlign: "center", padding: "80px 48px 40px" }}>
          <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 48, color: "#1a1a1a", marginBottom: 14 }}>Built for trust, designed for delight</h2>
          <p style={{ fontSize: 17, color: "#717171", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>Every feature was crafted to make travel feel safe, personal, and effortless.</p>
        </div>

        {/* Continuous scrolling train — all screens duplicated for seamless loop */}
        <div style={{ overflow: "hidden", paddingBottom: 80 }}>
        <div style={{ position: "relative", cursor: "pointer" }}
          onMouseEnter={() => { const t = document.querySelector('.ob-train'); if (t) t.style.animationPlayState = 'paused'; }}
          onMouseLeave={() => { const t = document.querySelector('.ob-train'); if (t) t.style.animationPlayState = 'running'; }}
          onTouchStart={() => { const t = document.querySelector('.ob-train'); if (t) t.style.animationPlayState = 'paused'; }}
          onTouchEnd={() => { setTimeout(() => { const t = document.querySelector('.ob-train'); if (t) t.style.animationPlayState = 'running'; }, 2000); }}
        >
          {/* Fade edges */}
          <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 120, background: "linear-gradient(to right, #f7f7f7, transparent)", zIndex: 10, pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 120, background: "linear-gradient(to left, #f7f7f7, transparent)", zIndex: 10, pointerEvents: "none" }} />

          <div className="ob-train" style={{
            display: "flex",
            gap: 24,
            alignItems: "flex-start",
            animation: `trainScroll ${showcasePages.length * 2.5}s linear infinite`,
            width: "max-content",
          }}>
            {/* Render all screens twice for seamless loop */}
            {[...showcasePages, ...showcasePages].map((p, i) => (
              <div key={`${p.key}-${i}`} className="ob-train-item" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, flexShrink: 0 }}>
                <ScaledPhone>
                  <ShowcaseScreen pageKey={p.key} />
                </ScaledPhone>
                <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: "#f7f7f7", borderRadius: 16 }}>
                  <span style={{ fontSize: 14 }}>{p.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#222" }}>{p.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>

        <style>{`
          @keyframes trainScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ═══ AI FEATURES PANEL ═══ */}
      <section className="ob-ai-section" style={{ padding: "100px 48px", background: "#fff" }}>
        <div className="ob-ai-panel" style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "flex-start", gap: 60 }}>
          {/* Left — Static Guest Chat phone (no auto-scroll) */}
          <div className="ob-ai-left" style={{ flexShrink: 0 }}>
            <ScaledPhone>
              <PhoneFrame bg="#fff">
                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "44px 12px 8px", borderBottom: "1px solid #eee", background: "#fff", flexShrink: 0 }}>
                  <BackArrow />
                  <Avatar size={36} bg="#7a9ab0" initials="S" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>Selena <span style={{ fontWeight: 400, color: "#717171", fontSize: 12 }}>· Host</span></div>
                    <div style={{ fontSize: 11, color: "#717171" }}>Private Suite · Bernal Heights</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 3, background: "#f0faf5", padding: "3px 8px", borderRadius: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: 3, background: "#00C853" }} />
                    <span style={{ fontSize: 9, fontWeight: 700, color: "#00C853" }}>Bot Active</span>
                  </div>
                </div>
                {/* Trust Card */}
                <div style={{ margin: "8px 12px", padding: "12px 14px", background: "#fff", borderRadius: 14, border: "1px solid #eee", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", flexShrink: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#222" }}>🔗 Trust Connection</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#FF385C" }}>1 shared circle</span>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#555", marginBottom: 6 }}>Taylor</div>
                      {[{n:"Stanford",c:"#8C1515"},{n:"Google",c:"#4285F4",s:true},{n:"McKinsey",c:"#003d6b"}].map(x=>(
                        <div key={x.n} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                          <div style={{width:18,height:18,borderRadius:9,background:x.c,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:8,fontWeight:800,color:"#fff"}}>{x.n[0]}</span></div>
                          <span style={{fontSize:10,color:x.s?"#4285F4":"#444",fontWeight:x.s?700:400}}>{x.n}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{width:1,background:"#f0f0f0"}}/>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#555", marginBottom: 6 }}>Selena</div>
                      {[{n:"Amazon",c:"#FF9900"},{n:"Google",c:"#4285F4",s:true},{n:"MIT",c:"#A31F34"}].map(x=>(
                        <div key={x.n} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                          <div style={{width:18,height:18,borderRadius:9,background:x.c,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:8,fontWeight:800,color:"#fff"}}>{x.n[0]}</span></div>
                          <span style={{fontSize:10,color:x.s?"#4285F4":"#444",fontWeight:x.s?700:400}}>{x.n}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,marginTop:10,padding:"6px 0",borderTop:"1px solid #f0f0f0"}}>
                    <div style={{width:16,height:16,borderRadius:8,background:"#4285F4",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:7,fontWeight:800,color:"#fff"}}>G</span></div>
                    <span style={{fontSize:10,fontWeight:700,color:"#4285F4"}}>Google</span>
                    <span style={{fontSize:9,color:"#22c55e",fontWeight:700}}>✓ verified match</span>
                  </div>
                </div>
                {/* Static messages */}
                <div style={{ flex: 1, padding: "8px 12px", background: "#fafafa" }}>
                  <div style={{display:"flex",justifyContent:"flex-end",marginBottom:8}}><div><div style={{background:"#222",color:"#fff",borderRadius:"16px 16px 4px 16px",padding:"10px 14px",maxWidth:220,fontSize:13,lineHeight:1.45}}>Hi! Does the place have a TV?</div><div style={{display:"flex",justifyContent:"flex-end",gap:4,marginTop:2}}><span style={{fontSize:9,color:"#aaa"}}>2:15 PM</span><span style={{fontSize:8,fontWeight:700,padding:"1px 5px",borderRadius:3,background:"#f0f0f0",color:"#666"}}>Taylor</span></div></div></div>
                  <div style={{display:"flex",alignItems:"flex-start",gap:6,marginBottom:8}}><Avatar size={24} bg="#8B4513" initials="🦦"/><div><div style={{background:"#fff",border:"1px solid #e8e2da",borderRadius:"4px 16px 16px 16px",padding:"10px 14px",maxWidth:240,fontSize:13,lineHeight:1.45,color:"#333"}}>77" LG OLED TV with wireless headphones — perfect for late-night viewing! 🎬</div><span style={{fontSize:9,color:"#8B4513",fontWeight:600}}>🦦 OtterBot</span></div></div>
                  <div style={{display:"flex",justifyContent:"flex-end",marginBottom:8}}><div><div style={{background:"#222",color:"#fff",borderRadius:"16px 16px 4px 16px",padding:"10px 14px",maxWidth:220,fontSize:13,lineHeight:1.45}}>Can we bring our dog?</div></div></div>
                  <div style={{display:"flex",alignItems:"flex-start",gap:6,marginBottom:8}}><Avatar size={24} bg="#8B4513" initials="🦦"/><div><div style={{background:"#FFF8E1",border:"1px solid #FFE082",borderRadius:"4px 16px 16px 16px",padding:"10px 14px",maxWidth:240,fontSize:13,lineHeight:1.45,color:"#333"}}>Flagged for Selena! 🐾<div style={{marginTop:4}}><span style={{fontSize:10,fontWeight:700,color:"#e65100",background:"#FFF3E0",padding:"2px 6px",borderRadius:4}}>⚡ Escalated to host</span></div></div></div></div>
                  <div style={{display:"flex",alignItems:"flex-start",gap:6,marginBottom:8}}><Avatar size={24} bg="#7a9ab0" initials="S"/><div><div style={{background:"#E3F2FD",border:"1px solid #BBDEFB",borderRadius:"4px 16px 16px 16px",padding:"10px 14px",maxWidth:240,fontSize:13,lineHeight:1.45,color:"#333"}}>Sorry, no pets due to allergies!</div><span style={{fontSize:9,color:"#1976D2",fontWeight:600}}>Selena · Host</span></div></div>
                </div>
                {/* Input */}
                <div style={{padding:"8px 12px 16px",background:"#fff",borderTop:"1px solid #eee",display:"flex",gap:8,flexShrink:0}}>
                  <div style={{flex:1,height:36,borderRadius:18,border:"1px solid #ddd",background:"#f9f9f9"}}/>
                  <div style={{width:36,height:36,borderRadius:18,background:"#222",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontSize:16}}>↑</span></div>
                </div>
              </PhoneFrame>
            </ScaledPhone>
          </div>

          {/* Right — Content */}
          <div className="ob-ai-right" style={{ flex: 1, paddingTop: 20 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", background: "#FFF0ED", borderRadius: 16, fontSize: 11, fontWeight: 600, color: "#FF385C", marginBottom: 20 }}>🦦 AI-Powered</div>
            <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 36, color: "#1a1a1a", marginBottom: 12, lineHeight: 1.15 }}>
              Meet <em style={{ color: "#FF385C", fontStyle: "italic" }}>OtterBot</em> — your AI travel companion
            </h2>
            <p style={{ fontSize: 14, color: "#717171", lineHeight: 1.7, marginBottom: 28 }}>OtterBot answers guest questions instantly from listing details. When it can't, it seamlessly escalates to the host. Trust badges show shared circles right in the chat.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { icon: "⚡", title: "Instant answers, 24/7", desc: "OtterBot responds to guest questions in seconds using listing data — parking, check-in, amenities, nearby spots. No waiting for the host.", color: "#FF385C" },
                { icon: "🔗", title: "Trust cards in every chat", desc: "See shared circles between you and the host. Google in common? Stanford alumni? It's right there before you even ask.", color: "#4285F4" },
                { icon: "🤝", title: "Smart escalation to host", desc: "When OtterBot doesn't know the answer — like pet policies — it flags the host automatically. Seamless handoff, no awkward gaps.", color: "#222" },
                { icon: "🛡️", title: "Verified + encrypted", desc: "Every message is end-to-end encrypted. Every user is verified through their professional network. OtterBot moderates every conversation.", color: "#22c55e" },
              ].map((f, i) => (
                <div key={f.title} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "18px 0", borderBottom: i < 3 ? "1px solid #f0f0f0" : "none" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: `${f.color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{f.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", marginBottom: 3 }}>{f.title}</div>
                    <div style={{ fontSize: 12, color: "#717171", lineHeight: 1.6 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 1024px) {
            .ob-ai-section { padding: 80px 24px !important; }
            .ob-ai-panel { gap: 40px !important; }
          }
          @media (max-width: 768px) {
            .ob-ai-section { padding: 48px 16px !important; }
            .ob-ai-panel { flex-direction: column !important; align-items: center !important; gap: 32px !important; }
            .ob-ai-right { padding-top: 0 !important; }
            .ob-ai-right h2 { font-size: 26px !important; }
          }
          @media (max-width: 380px) {
            .ob-ai-section { padding: 32px 12px !important; }
            .ob-ai-right h2 { font-size: 22px !important; }
          }
        `}</style>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how" className="ob-how" style={{ padding: "100px 48px", background: "#FFF8F6" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 44, color: "#1a1a1a" }}>How OtterBnB works</h2>
          </div>
          <div className="ob-how-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {[
              { num: 1, icon: "🔗", title: "Verify your network", desc: "Connect your alumni and professional networks. We verify your identity through trusted institutions." },
              { num: 2, icon: "🏡", title: "Browse or list", desc: "Swipe through homes from people in your circles, or list your space and choose which networks can see it." },
              { num: 3, icon: "🦦", title: "Book with confidence", desc: "Chat with OtterBot for instant answers, connect with hosts you trust, and enjoy a stay backed by verified networks." },
            ].map(s => (
              <div key={s.num} style={{ textAlign: "center", padding: "32px 24px", background: "#fff", borderRadius: 20 }}>
                <div style={{ width: 40, height: 40, borderRadius: 20, background: "#222", color: "#fff", fontSize: 16, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>{s.num}</div>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h4 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 20, color: "#1a1a1a", marginBottom: 8 }}>{s.title}</h4>
                <p style={{ fontSize: 13, color: "#717171", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="ob-footer" style={{ background: "#1a1a1a", padding: "60px 48px 40px", color: "rgba(255,255,255,0.5)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="ob-footer-top" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, borderLeft: "3px solid #FF385C", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🦦</div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div><span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 18, color: "#fff" }}>Otter</span><span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 18, color: "#FF385C", fontStyle: "italic" }}>BnB</span></div>
                  <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 7, fontStyle: "italic", color: "rgba(255,255,255,0.5)", marginTop: -2 }}>great stays</span>
                </div>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 340, color: "rgba(255,255,255,0.4)" }}>The trusted travel network. Stay with people you know — or people trusted by people you know.</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>Coming 2026</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>San Francisco, CA</div>
            </div>
          </div>
          <div className="ob-footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 12 }}>© 2026 OtterBnB, Inc. All rights reserved.</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>contact@otterbnb.com</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
