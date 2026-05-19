import { useState } from "react";

// ── CONSTANTS ──────────────────────────────────────────────────────────────────
const LAND_ACQUISITION_LOW  = 1_000_000;   // ₦1M/plot
const LAND_ACQUISITION_HIGH = 2_000_000;   // ₦2M/plot
const ACRES = 100;
// 1 acre ≈ 6 plots of 600sqm
const PLOTS_PER_ACRE = 6;

const landUse = [
  { zone: "Jungle Experience Zone", acres: 20, color: "#2D6A4F", bg: "rgba(45,106,79,0.15)", icon: "🌿",
    desc: "The beating heart. Quad biking, paintball, treasure hunts, zipline, geodesic dome glamping, artificial beach, amphitheatre. Open to public events, retreats, tourism." },
  { zone: "Commercial Zone", acres: 15, color: "#B5835A", bg: "rgba(181,131,90,0.12)", icon: "🏢",
    desc: "Hotel lots, retail shops, restaurants, co-working spaces, event halls. Sold as commercial plots or developed by UVEST as anchor tenants." },
  { zone: "Residential Zone", acres: 55, color: "#4A90A4", bg: "rgba(74,144,164,0.12)", icon: "🏡",
    desc: "Private homes, weekend getaways, and investment builds. Buyers can develop independently or through UVEST's build-and-manage service." },
  { zone: "Infrastructure & Green Buffer", acres: 10, color: "#6B7280", bg: "rgba(107,114,128,0.1)", icon: "🛣️",
    desc: "Internal roads, drainage, utilities, fencing, security post, landscaping buffer zones between zones." },
];

// ── PRODUCT 1: DOME TENT ───────────────────────────────────────────────────────
const domeTentModel = {
  totalTents: 50,
  uvest: 10,
  investorOwned: 40,
  sellPriceLow: 25_000_000,
  sellPriceHigh: 40_000_000,
  nightlyRateLow: 80_000,
  nightlyRateHigh: 150_000,
  occupancyRate: 0.65, // conservative 65%
  nightsPerYear: 365,
  mgmtFee: 0.30, // UVEST takes 30% management fee
};

function tentCalc(price, nightly) {
  const annualRevenue = nightly * domeTentModel.occupancyRate * domeTentModel.nightsPerYear;
  const uvest = annualRevenue * domeTentModel.mgmtFee;
  const investor = annualRevenue * (1 - domeTentModel.mgmtFee);
  const roi = (investor / price) * 100;
  const payback = price / investor;
  return { annualRevenue, uvest, investor, roi, payback };
}

// ── PRODUCT 2: LAND PLOTS ──────────────────────────────────────────────────────
// Residential: 55 acres → usable ~70% after roads = ~38.5 acres → 231 plots of 600sqm
// Commercial: 15 acres → usable ~60% = 9 acres → 54 plots of 1000sqm
const plotData = {
  residential: { plots: 231, priceLow: 10_000_000, priceHigh: 20_000_000, size: "600 sqm" },
  commercial:  { plots: 54,  priceLow: 20_000_000, priceHigh: 50_000_000, size: "1,000 sqm" },
  domeSale:    { plots: 40,  priceLow: 25_000_000, priceHigh: 40_000_000, size: "Per tent unit" },
};

// ── REVENUE SCENARIOS ─────────────────────────────────────────────────────────
const scenarios = {
  conservative: {
    label: "Conservative", color: "#B5835A",
    resSold: 80, resPrice: 10_000_000,
    comSold: 10, comPrice: 20_000_000,
    domeSold: 20, domePrice: 25_000_000,
    eventTickets: 250, ticketPrice: 15_000,
    glamping: 30, glampingNightly: 80_000,
    aerial: 30, aerialPrice: 45_000,
  },
  base: {
    label: "Base Case", color: "#2D6A4F",
    resSold: 150, resPrice: 15_000_000,
    comSold: 25, comPrice: 35_000_000,
    domeSold: 35, domePrice: 32_000_000,
    eventTickets: 500, ticketPrice: 18_000,
    glamping: 60, glampingNightly: 100_000,
    aerial: 60, aerialPrice: 50_000,
  },
  optimistic: {
    label: "Optimistic", color: "#1A3C34",
    resSold: 220, resPrice: 20_000_000,
    comSold: 45, comPrice: 50_000_000,
    domeSold: 40, domePrice: 40_000_000,
    eventTickets: 800, ticketPrice: 20_000,
    glamping: 100, glampingNightly: 150_000,
    aerial: 100, aerialPrice: 60_000,
  },
};

function calcScenario(s) {
  const land = s.resSold * s.resPrice + s.comSold * s.comPrice + s.domeSold * s.domePrice;
  const tourism = s.eventTickets * s.ticketPrice + s.glamping * s.glampingNightly * 30 + s.aerial * s.aerialPrice;
  const tentMgmt = domeTentModel.mgmtFee * s.glamping * s.glampingNightly * 365 * domeTentModel.occupancyRate;
  return { land, tourism, tentMgmt, total: land + tourism + tentMgmt };
}

// ── REALTOR PITCH SLIDES ──────────────────────────────────────────────────────
const slides = [
  {
    id: 1, type: "cover",
    title: "The Jungle City",
    sub: "Nigeria's First Eco-Adventure Real Estate City",
    body: "100 acres. Two investment products. One destination that sells itself.",
    tag: "REALTOR PITCH DECK — CONFIDENTIAL",
  },
  {
    id: 2, type: "problem",
    title: "The Market Gap",
    points: [
      "Every developer in Lagos sells the same thing: a plot, a flyer, a WhatsApp message, and a prayer.",
      "Nigeria's tourism market is growing at 11% annually — but nobody is combining tourism with land sales.",
      "Buyers want more than a plot. They want a reason to buy. A story. A community. A lifestyle.",
      "The Jungle City is the answer nobody has built yet.",
    ],
  },
  {
    id: 3, type: "vision",
    title: "The Vision",
    body: "An escape from the city that becomes a city of its own. 100 acres of eco-adventure, residential living, and commercial opportunity — where the experience drives the land value, and the land value funds the experience.",
    zones: landUse,
  },
  {
    id: 4, type: "product1",
    title: "Product 1: The Dome Tent",
    sub: "A Glamping Investment Unit",
    body: "50 geodesic dome tents within the Jungle Experience Zone. Investors buy a tent unit. UVEST manages it. Returns flow monthly.",
  },
  {
    id: 5, type: "product2",
    title: "Product 2: The Plot",
    sub: "Residential & Commercial Land",
    body: "285 plots across residential and commercial zones. The Jungle Experience makes every plot more valuable — people buy land where life is happening.",
  },
  {
    id: 6, type: "experience",
    title: "What Makes Every Plot More Valuable",
    sub: "The Jungle Experience Zone",
    activities: [
      { icon: "🏍️", name: "Quad Biking", desc: "Off-road trails through forest terrain" },
      { icon: "🎯", name: "Paintball Forest", desc: "Nigeria's most immersive paintball arena" },
      { icon: "🗺️", name: "Treasure Hunt", desc: "Group adventure trails through jungle paths" },
      { icon: "🪂", name: "Zipline", desc: "Aerial traverse across the canopy" },
      { icon: "⛺", name: "Geodesic Dome Tents", desc: "50 premium glamping units, bookable year-round" },
      { icon: "🏖️", name: "Artificial Beach", desc: "2-plot beachscape — Lagos's only inland beach experience" },
      { icon: "🎭", name: "Amphitheatre", desc: "Corporate events, concerts, church retreats, weddings" },
    ],
  },
  {
    id: 7, type: "revenue",
    title: "The Numbers",
    sub: "Revenue Model — Base Case",
  },
  {
    id: 8, type: "realtor",
    title: "Why You Win As A Realtor",
    points: [
      "You're not selling land. You're selling an experience people can touch, feel, and share on Instagram.",
      "Bring a client to a Jungle Experience event — they fall in love before you pitch a single plot.",
      "Two products = two commission streams: dome tent sales + plot sales.",
      "Corporate retreat bookings, church events, team outings — every visitor is a potential buyer.",
      "The Jungle markets itself. Your job is to close, not to convince.",
    ],
    commissions: [
      { product: "Residential Plot (avg ₦15M)", comm: "20–25%", earn: "₦3M – ₦3.75M per sale" },
      { product: "Commercial Plot (avg ₦35M)", comm: "20–25%", earn: "₦7M – ₦8.75M per sale" },
      { product: "Dome Tent Unit (avg ₦32M)", comm: "10%", earn: "₦3.2M per sale" },
    ],
  },
  {
    id: 9, type: "cta",
    title: "Own a Piece of the Future",
    body: "The Jungle City is Nigeria's first experience-led real estate destination. Early realtors get priority inventory access, co-marketing support, and first-mover advantage in a product the market has never seen.",
    steps: [
      "Attend the next Jungle Experience preview event",
      "Register as a Jungle City Certified Realtor",
      "Access the full product catalogue and pricing",
      "Bring your first client. Close your first deal.",
    ],
  },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────
const fmt = (n) => {
  if (n >= 1_000_000_000) return `₦${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000)     return `₦${(n / 1_000_000).toFixed(1)}M`;
  return `₦${n.toLocaleString()}`;
};

const pct = (n) => `${n.toFixed(1)}%`;

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function JungleCity() {
  const [tab, setTab]           = useState("overview");
  const [scenario, setScenario] = useState("base");
  const [slide, setSlide]       = useState(0);

  const sc  = scenarios[scenario];
  const rev = calcScenario(sc);
  const tc  = tentCalc(domeTentModel.sellPriceLow, domeTentModel.nightlyRateLow);
  const tcH = tentCalc(domeTentModel.sellPriceHigh, domeTentModel.nightlyRateHigh);

  const tabs = [
    { id: "overview",  label: "Overview" },
    { id: "landuse",   label: "Land Use" },
    { id: "product1",  label: "Dome Tent" },
    { id: "product2",  label: "Plot Sales" },
    { id: "revenue",   label: "Revenue Model" },
    { id: "margin",    label: "Margin Calculator" },
    { id: "pitch",     label: "Realtor Pitch Deck" },
  ];

  // ── MARGIN CALCULATOR STATE ──
  const [mSellPrice,   setMSellPrice]   = useState(15_000_000);
  const [mAcqCost,     setMAcqCost]     = useState(1_500_000);
  const [mCommPct,     setMCommPct]     = useState(22);
  const [mDevCost,     setMDevCost]     = useState(2_000_000);
  const [mDocCost,     setMDocCost]     = useState(500_000);
  const [mPlotType,    setMPlotType]    = useState("residential");

  const mComm       = mSellPrice * (mCommPct / 100);
  const mGrossProfit = mSellPrice - mAcqCost - mComm - mDevCost - mDocCost;
  const mMarginPct   = (mGrossProfit / mSellPrice) * 100;

  // Dome tent margin
  const [dtSellPrice, setDtSellPrice] = useState(32_000_000);
  const [dtAcqCost,   setDtAcqCost]   = useState(8_000_000); // tent setup cost
  const [dtCommPct,   setDtCommPct]   = useState(10);
  const dtComm        = dtSellPrice * (dtCommPct / 100);
  const dtGrossProfit = dtSellPrice - dtAcqCost - dtComm;
  const dtMarginPct   = (dtGrossProfit / dtSellPrice) * 100;

  const S = {
    page: {
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      background: "#0C1409",
      minHeight: "100vh",
      color: "#E8DFD0",
    },
    header: {
      background: "linear-gradient(160deg, #0C1409 0%, #162110 60%, #0C1409 100%)",
      padding: "44px 40px 28px",
      borderBottom: "1px solid rgba(45,106,79,0.25)",
      position: "relative",
      overflow: "hidden",
    },
    mono: { fontFamily: "'Courier New', Courier, monospace" },
    card: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(45,106,79,0.2)",
      borderRadius: 6,
      padding: "24px",
    },
    label: {
      fontFamily: "'Courier New', monospace",
      fontSize: 10,
      letterSpacing: 3,
      textTransform: "uppercase",
      color: "#7AAB8F",
      marginBottom: 8,
    },
    tab: (active) => ({
      background: "none", border: "none",
      padding: "14px 18px",
      cursor: "pointer",
      fontFamily: "'Courier New', monospace",
      fontSize: 11, letterSpacing: 1.5,
      textTransform: "uppercase",
      color: active ? "#52B788" : "#7AAB8F",
      borderBottom: active ? "2px solid #52B788" : "2px solid transparent",
      transition: "all 0.2s",
      whiteSpace: "nowrap",
    }),
  };

  return (
    <div style={S.page}>
      {/* ── HEADER ── */}
      <div style={S.header}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse at 15% 60%, rgba(45,106,79,0.12) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(181,131,90,0.07) 0%, transparent 50%)" }} />
        <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ ...S.mono, fontSize: 10, letterSpacing: 4, color: "#7AAB8F", marginBottom: 10 }}>UVEST REALTY LIMITED — CLASSIFIED</div>
          <h1 style={{ fontSize: 48, fontWeight: 400, margin: "0 0 6px", color: "#F0E6D0", lineHeight: 1.05 }}>The Jungle City</h1>
          <p style={{ fontSize: 17, color: "#7AAB8F", fontStyle: "italic", margin: "0 0 16px" }}>Nigeria's First Eco-Adventure Real Estate Destination</p>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {[
              ["100 Acres", "Total Development"],
              ["3 Zones", "Jungle · Commercial · Residential"],
              ["2 Products", "Dome Tent + Land Plot"],
              ["285 Plots", "Available for Sale"],
            ].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontSize: 20, color: "#52B788", ...S.mono }}>{v}</div>
                <div style={{ fontSize: 11, color: "#7AAB8F" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{ borderBottom: "1px solid rgba(45,106,79,0.2)", padding: "0 40px", maxWidth: 1000, margin: "0 auto", overflowX: "auto", display: "flex" }}>
        {tabs.map(t => <button key={t.id} style={S.tab(tab === t.id)} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "36px 40px" }}>

        {/* ════════════════════ OVERVIEW ════════════════════ */}
        {tab === "overview" && (
          <div>
            <div style={{ ...S.card, marginBottom: 24, background: "linear-gradient(135deg, rgba(45,106,79,0.1), rgba(26,60,52,0.06))", borderColor: "rgba(82,183,136,0.3)" }}>
              <p style={{ fontSize: 20, fontStyle: "italic", lineHeight: 1.7, margin: 0, color: "#F0E6D0" }}>
                "An escape from the buzz of the city — that becomes a city that works all by itself. People come for the experience. They stay because they own a piece of it."
              </p>
              <div style={{ ...S.mono, fontSize: 11, color: "#7AAB8F", marginTop: 12 }}>— DR. PHILIP BABALOLA, CEO, UVEST REALTY</div>
            </div>

            <div style={{ ...S.label, marginBottom: 20 }}>What is The Jungle City?</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              {[
                { title: "A Tourism Destination", icon: "🌿", desc: "Quad biking, paintball, zipline, geodesic dome glamping, artificial beach, treasure hunts, and an open amphitheatre. A place where Lagosians, Nigerians, and international visitors come on weekends, for retreats, team outings, church events, and luxury escapes." },
                { title: "A Real Estate Play", icon: "📈", desc: "The experience is the marketing. Every visitor who falls in love with The Jungle is a potential plot buyer. Every plot owner becomes an investor in the ecosystem around them. The experience drives footfall. The footfall drives plot demand. The demand drives appreciation." },
                { title: "Two Investment Products", icon: "💼", desc: "Product 1: Dome Tent Units — buy a glamping tent, UVEST manages it, you earn rental income. Product 2: Land Plots — residential or commercial, in a development where something is always happening." },
                { title: "A Self-Sustaining Eco-City", icon: "🏙️", desc: "Hotels, restaurants, co-working spaces, shops — built on commercial plots by owners who chose to invest because The Jungle brought them there first. Over time, The Jungle City operates itself, with the experience at its center." },
              ].map(c => (
                <div key={c.title} style={S.card}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                  <div style={{ fontSize: 16, color: "#F0E6D0", marginBottom: 10 }}>{c.title}</div>
                  <p style={{ fontSize: 13, color: "#B0A090", lineHeight: 1.75, margin: 0 }}>{c.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ ...S.label, marginBottom: 16 }}>Who comes to The Jungle City?</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { icon: "👨‍💼", who: "Corporate Teams", why: "Retreats, team bonding, offsites" },
                { icon: "⛪", who: "Churches & NGOs", why: "Spiritual retreats, youth camps" },
                { icon: "🌍", who: "Diaspora & Tourists", why: "Weekend escape, international experience" },
                { icon: "👨‍👩‍👧", who: "Families", why: "Weekend adventure away from Lagos" },
              ].map(w => (
                <div key={w.who} style={{ ...S.card, textAlign: "center", padding: "20px 16px" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{w.icon}</div>
                  <div style={{ fontSize: 14, color: "#F0E6D0", marginBottom: 6 }}>{w.who}</div>
                  <div style={{ fontSize: 12, color: "#7AAB8F" }}>{w.why}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════ LAND USE ════════════════════ */}
        {tab === "landuse" && (
          <div>
            <div style={{ ...S.label, marginBottom: 20 }}>100-Acre Land Use Plan</div>

            {/* Visual proportional bar */}
            <div style={{ display: "flex", height: 48, borderRadius: 6, overflow: "hidden", marginBottom: 32, border: "1px solid rgba(45,106,79,0.2)" }}>
              {landUse.map(z => (
                <div key={z.zone} style={{ width: `${z.acres}%`, background: z.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", fontFamily: "monospace", fontWeight: 700, transition: "all 0.3s" }} title={`${z.zone}: ${z.acres} acres`}>
                  {z.acres >= 10 ? `${z.acres}ac` : ""}
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              {landUse.map(z => (
                <div key={z.zone} style={{ ...S.card, borderColor: `${z.color}40`, background: z.bg }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 13, ...S.mono, color: z.color, marginBottom: 4 }}>{z.icon} {z.zone}</div>
                    </div>
                    <div style={{ fontSize: 28, fontFamily: "monospace", color: z.color, fontWeight: 700 }}>{z.acres}<span style={{ fontSize: 12 }}>ac</span></div>
                  </div>
                  <p style={{ fontSize: 13, color: "#B0A090", lineHeight: 1.7, margin: 0 }}>{z.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ ...S.label, marginBottom: 16 }}>Plot Inventory Breakdown</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              {[
                { label: "Residential Plots", plots: plotData.residential.plots, size: plotData.residential.size, low: plotData.residential.priceLow, high: plotData.residential.priceHigh, color: "#4A90A4", from: "55-acre residential zone (70% usable)" },
                { label: "Commercial Plots", plots: plotData.commercial.plots, size: plotData.commercial.size, low: plotData.commercial.priceLow, high: plotData.commercial.priceHigh, color: "#B5835A", from: "15-acre commercial zone (60% usable)" },
                { label: "Dome Tent Units", plots: plotData.domeSale.plots, size: plotData.domeSale.size, low: plotData.domeSale.priceLow, high: plotData.domeSale.priceHigh, color: "#2D6A4F", from: "Within the 20-acre Jungle Zone" },
              ].map(p => (
                <div key={p.label} style={{ ...S.card, borderColor: `${p.color}40` }}>
                  <div style={{ ...S.mono, fontSize: 10, color: p.color, letterSpacing: 2, marginBottom: 8 }}>{p.label.toUpperCase()}</div>
                  <div style={{ fontSize: 32, color: "#F0E6D0", fontFamily: "monospace", marginBottom: 4 }}>{p.plots}</div>
                  <div style={{ fontSize: 11, color: "#7AAB8F", marginBottom: 16 }}>units available</div>
                  <div style={{ fontSize: 13, color: "#B0A090", lineHeight: 1.7 }}>
                    Size: {p.size}<br />
                    Price: {fmt(p.low)} – {fmt(p.high)}<br />
                    <span style={{ color: "#7AAB8F", fontSize: 11 }}>{p.from}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ ...S.card, marginTop: 16, background: "rgba(181,131,90,0.07)", borderColor: "rgba(181,131,90,0.25)" }}>
              <div style={{ ...S.label }}>Acquisition Cost</div>
              <div style={{ display: "flex", gap: 40 }}>
                <div>
                  <div style={{ fontSize: 13, color: "#B0A090" }}>Land cost per plot</div>
                  <div style={{ fontSize: 22, fontFamily: "monospace", color: "#B5835A" }}>₦1M – ₦2M</div>
                </div>
                <div>
                  <div style={{ fontSize: 13, color: "#B0A090" }}>Total acquisition (100 acres ≈ 600 plots)</div>
                  <div style={{ fontSize: 22, fontFamily: "monospace", color: "#B5835A" }}>₦600M – ₦1.2B</div>
                </div>
                <div>
                  <div style={{ fontSize: 13, color: "#B0A090" }}>Blended sell price (avg)</div>
                  <div style={{ fontSize: 22, fontFamily: "monospace", color: "#52B788" }}>₦15M – ₦35M</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ PRODUCT 1: DOME TENT ════════════════════ */}
        {tab === "product1" && (
          <div>
            <div style={{ marginBottom: 28 }}>
              <div style={{ ...S.label }}>Product 1</div>
              <div style={{ fontSize: 36, color: "#F0E6D0", marginBottom: 6 }}>The Dome Tent Investment Unit</div>
              <div style={{ fontSize: 15, color: "#7AAB8F", fontStyle: "italic" }}>Buy a geodesic dome. UVEST manages it. You earn while you sleep.</div>
            </div>

            {/* Structure */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              <div style={{ ...S.card, borderColor: "rgba(82,183,136,0.3)" }}>
                <div style={{ ...S.label }}>Ownership Structure</div>
                {[
                  ["Total Dome Tents", "50 units"],
                  ["UVEST-Owned", "10 units (kept for operations)"],
                  ["Sold to Investors", "40 units"],
                  ["Sale Price Range", "₦25M – ₦40M per unit"],
                  ["UVEST Management Fee", "30% of gross rental revenue"],
                  ["Investor Share", "70% of gross rental revenue"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(45,106,79,0.1)", alignItems: "center" }}>
                    <div style={{ fontSize: 13, color: "#B0A090" }}>{k}</div>
                    <div style={{ fontSize: 13, color: "#F0E6D0", fontFamily: "monospace", textAlign: "right" }}>{v}</div>
                  </div>
                ))}
              </div>

              <div style={{ ...S.card, borderColor: "rgba(181,131,90,0.3)", background: "rgba(181,131,90,0.05)" }}>
                <div style={{ ...S.label }}>Tent Sale Revenue to UVEST</div>
                {[
                  { label: "40 tents × ₦25M (low)", val: fmt(40 * 25_000_000) },
                  { label: "40 tents × ₦32M (mid)", val: fmt(40 * 32_000_000) },
                  { label: "40 tents × ₦40M (high)", val: fmt(40 * 40_000_000) },
                ].map(r => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(181,131,90,0.1)" }}>
                    <div style={{ fontSize: 13, color: "#B0A090" }}>{r.label}</div>
                    <div style={{ fontSize: 16, color: "#B5835A", fontFamily: "monospace" }}>{r.val}</div>
                  </div>
                ))}
                <div style={{ marginTop: 16, fontSize: 12, color: "#7AAB8F", lineHeight: 1.6 }}>
                  Plus: UVEST earns 30% management fee on ALL 50 tents ongoing rental revenue
                </div>
              </div>
            </div>

            {/* Investor ROI */}
            <div style={{ ...S.label, marginBottom: 16 }}>Investor Returns (what you're selling to the buyer)</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              {[
                { label: "Conservative Tent", price: domeTentModel.sellPriceLow, nightly: domeTentModel.nightlyRateLow, calc: tc },
                { label: "Premium Tent", price: domeTentModel.sellPriceHigh, nightly: domeTentModel.nightlyRateHigh, calc: tcH },
              ].map(t => (
                <div key={t.label} style={{ ...S.card, borderColor: "rgba(82,183,136,0.25)" }}>
                  <div style={{ ...S.mono, fontSize: 10, color: "#52B788", marginBottom: 12 }}>{t.label.toUpperCase()}</div>
                  {[
                    ["Purchase Price", fmt(t.price)],
                    ["Nightly Rate", fmt(t.nightly)],
                    ["Occupancy (65%)", `${Math.round(domeTentModel.occupancyRate * 365)} nights/yr`],
                    ["Gross Annual Revenue", fmt(t.calc.annualRevenue)],
                    ["UVEST Fee (30%)", fmt(t.calc.uvest)],
                    ["Investor Net (70%)", fmt(t.calc.investor)],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(45,106,79,0.1)" }}>
                      <div style={{ fontSize: 12, color: "#B0A090" }}>{k}</div>
                      <div style={{ fontSize: 13, color: "#F0E6D0", fontFamily: "monospace" }}>{v}</div>
                    </div>
                  ))}
                  <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div style={{ background: "rgba(82,183,136,0.1)", padding: 12, borderRadius: 4, textAlign: "center" }}>
                      <div style={{ fontSize: 22, color: "#52B788", fontFamily: "monospace" }}>{pct(t.calc.roi)}</div>
                      <div style={{ fontSize: 10, color: "#7AAB8F", ...S.mono }}>Annual ROI</div>
                    </div>
                    <div style={{ background: "rgba(82,183,136,0.1)", padding: 12, borderRadius: 4, textAlign: "center" }}>
                      <div style={{ fontSize: 22, color: "#52B788", fontFamily: "monospace" }}>{t.calc.payback.toFixed(1)}yr</div>
                      <div style={{ fontSize: 10, color: "#7AAB8F", ...S.mono }}>Payback Period</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ ...S.card, background: "rgba(82,183,136,0.05)", borderColor: "rgba(82,183,136,0.2)" }}>
              <div style={{ ...S.label }}>The Pitch to an Investor</div>
              <p style={{ fontSize: 14, color: "#E8DFD0", lineHeight: 1.8, margin: 0 }}>
                "You're not buying a tent. You're buying a revenue-generating asset inside Nigeria's first eco-adventure destination. 
                UVEST handles every booking, every guest, every operation. You receive your 70% share monthly. 
                The more The Jungle grows, the higher the nightly rates. Your asset appreciates in value as the destination grows in reputation."
              </p>
            </div>
          </div>
        )}

        {/* ════════════════════ PRODUCT 2: PLOT SALES ════════════════════ */}
        {tab === "product2" && (
          <div>
            <div style={{ marginBottom: 28 }}>
              <div style={{ ...S.label }}>Product 2</div>
              <div style={{ fontSize: 36, color: "#F0E6D0", marginBottom: 6 }}>The Plot</div>
              <div style={{ fontSize: 15, color: "#7AAB8F", fontStyle: "italic" }}>Residential & Commercial Land — where appreciation is built in from day one.</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              {/* Residential */}
              <div style={{ ...S.card, borderColor: "rgba(74,144,164,0.35)" }}>
                <div style={{ ...S.mono, fontSize: 10, color: "#4A90A4", letterSpacing: 3, marginBottom: 16 }}>RESIDENTIAL PLOTS</div>
                <div style={{ fontSize: 30, color: "#F0E6D0", fontFamily: "monospace" }}>231 <span style={{ fontSize: 14, color: "#7AAB8F" }}>plots</span></div>
                <div style={{ fontSize: 13, color: "#7AAB8F", marginBottom: 20 }}>600 sqm per plot</div>
                {[
                  ["Entry Price", "₦10M"],
                  ["Mid Price", "₦15M"],
                  ["Premium Price", "₦20M"],
                  ["Max Revenue (all sold)", fmt(231 * 15_000_000)],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(74,144,164,0.1)" }}>
                    <div style={{ fontSize: 13, color: "#B0A090" }}>{k}</div>
                    <div style={{ fontSize: 14, color: "#4A90A4", fontFamily: "monospace" }}>{v}</div>
                  </div>
                ))}
                <div style={{ marginTop: 16, fontSize: 13, color: "#7AAB8F", lineHeight: 1.7 }}>
                  Who buys: Families, investors, diaspora Nigerians, professionals building a weekend retreat or investment home.
                </div>
              </div>

              {/* Commercial */}
              <div style={{ ...S.card, borderColor: "rgba(181,131,90,0.35)" }}>
                <div style={{ ...S.mono, fontSize: 10, color: "#B5835A", letterSpacing: 3, marginBottom: 16 }}>COMMERCIAL PLOTS</div>
                <div style={{ fontSize: 30, color: "#F0E6D0", fontFamily: "monospace" }}>54 <span style={{ fontSize: 14, color: "#7AAB8F" }}>plots</span></div>
                <div style={{ fontSize: 13, color: "#7AAB8F", marginBottom: 20 }}>1,000 sqm per plot</div>
                {[
                  ["Entry Price", "₦20M"],
                  ["Mid Price", "₦35M"],
                  ["Premium Price", "₦50M"],
                  ["Max Revenue (all sold)", fmt(54 * 35_000_000)],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(181,131,90,0.1)" }}>
                    <div style={{ fontSize: 13, color: "#B0A090" }}>{k}</div>
                    <div style={{ fontSize: 14, color: "#B5835A", fontFamily: "monospace" }}>{v}</div>
                  </div>
                ))}
                <div style={{ marginTop: 16, fontSize: 13, color: "#7AAB8F", lineHeight: 1.7 }}>
                  Who buys: Hoteliers, restaurateurs, retail investors, developers wanting anchor positions inside a growing eco-destination.
                </div>
              </div>
            </div>

            {/* Why plots appreciate */}
            <div style={{ ...S.label, marginBottom: 16 }}>Why Every Plot Appreciates</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 24 }}>
              {[
                { icon: "📍", title: "Location Premium", desc: "Epe land jumped 100%+ in 5 years. The Jungle multiplies that story." },
                { icon: "🎪", title: "Experience Premium", desc: "Land near a working tourism destination commands 30–60% premium over bare land." },
                { icon: "🏗️", title: "Development Premium", desc: "Each new hotel, restaurant, or shop built on commercial plots makes your plot more valuable." },
                { icon: "🌍", title: "Tourism Premium", desc: "International visitors bring FX spending. That raises the profile and demand for the whole estate." },
                { icon: "📢", title: "Marketing Premium", desc: "UVEST markets The Jungle. Every event, every reel, every press feature adds value to every plot." },
                { icon: "⏳", title: "Time Premium", desc: "Early buyers lock in today's price. Infrastructure always raises the price for the next buyer." },
              ].map(p => (
                <div key={p.title} style={{ ...S.card, padding: "18px 16px" }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{p.icon}</div>
                  <div style={{ fontSize: 13, color: "#F0E6D0", marginBottom: 6 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "#B0A090", lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              ))}
            </div>

            {/* Total sellout */}
            <div style={{ ...S.card, background: "rgba(45,106,79,0.08)", borderColor: "rgba(82,183,136,0.25)" }}>
              <div style={{ ...S.label }}>Full Sellout Revenue (Plots Only)</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
                {[
                  { label: "Residential (231 × ₦15M avg)", val: fmt(231 * 15_000_000) },
                  { label: "Commercial (54 × ₦35M avg)", val: fmt(54 * 35_000_000) },
                  { label: "Dome Tents (40 × ₦32M avg)", val: fmt(40 * 32_000_000) },
                ].map(r => (
                  <div key={r.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 26, fontFamily: "monospace", color: "#52B788" }}>{r.val}</div>
                    <div style={{ fontSize: 11, color: "#7AAB8F", marginTop: 4 }}>{r.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid rgba(82,183,136,0.2)", marginTop: 20, paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 14, color: "#7AAB8F", fontFamily: "monospace" }}>TOTAL PLOT SELLOUT REVENUE</div>
                <div style={{ fontSize: 32, fontFamily: "monospace", color: "#F0E6D0" }}>{fmt(231 * 15_000_000 + 54 * 35_000_000 + 40 * 32_000_000)}</div>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ REVENUE MODEL ════════════════════ */}
        {tab === "revenue" && (
          <div>
            <div style={{ ...S.label, marginBottom: 8 }}>Revenue Model</div>
            <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
              {Object.entries(scenarios).map(([k, s]) => (
                <button key={k} onClick={() => setScenario(k)} style={{
                  background: scenario === k ? s.color : "transparent",
                  border: `1px solid ${s.color}`,
                  borderRadius: 4, padding: "8px 20px",
                  color: scenario === k ? "#fff" : s.color,
                  cursor: "pointer", fontSize: 12, fontFamily: "monospace",
                  letterSpacing: 1, transition: "all 0.2s",
                }}>{s.label}</button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 24 }}>
              {[
                { label: "Land Sales", val: rev.land, color: "#52B788", sub: `${sc.resSold} res + ${sc.comSold} com + ${sc.domeSold} tents` },
                { label: "Tourism Revenue", val: rev.tourism, color: "#B5835A", sub: `Tickets + glamping + aerial tours` },
                { label: "Tent Mgmt Fees", val: rev.tentMgmt, color: "#4A90A4", sub: "Ongoing 30% fee (50 tents)" },
              ].map(r => (
                <div key={r.label} style={{ ...S.card, borderColor: `${r.color}40`, textAlign: "center", padding: "24px 16px" }}>
                  <div style={{ ...S.mono, fontSize: 10, color: r.color, letterSpacing: 2, marginBottom: 12 }}>{r.label.toUpperCase()}</div>
                  <div style={{ fontSize: 30, fontFamily: "monospace", color: r.color, marginBottom: 6 }}>{fmt(r.val)}</div>
                  <div style={{ fontSize: 11, color: "#7AAB8F" }}>{r.sub}</div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div style={{ ...S.card, background: "linear-gradient(135deg, rgba(45,106,79,0.12), rgba(26,60,52,0.08))", borderColor: "rgba(82,183,136,0.35)", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 32px", marginBottom: 24 }}>
              <div>
                <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", marginBottom: 8 }}>TOTAL — {scenarios[scenario].label.toUpperCase()}</div>
                <div style={{ fontSize: 13, color: "#B0A090" }}>Combined land + tourism + management</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 44, fontFamily: "monospace", color: "#F0E6D0" }}>{fmt(rev.total)}</div>
              </div>
            </div>

            {/* Breakdown table */}
            <div style={{ ...S.label, marginBottom: 16 }}>Detailed Breakdown — {scenarios[scenario].label}</div>
            <div style={{ ...S.card }}>
              {[
                { item: "Residential Plots Sold", detail: `${sc.resSold} × ${fmt(sc.resPrice)}`, val: sc.resSold * sc.resPrice },
                { item: "Commercial Plots Sold", detail: `${sc.comSold} × ${fmt(sc.comPrice)}`, val: sc.comSold * sc.comPrice },
                { item: "Dome Tent Units Sold", detail: `${sc.domeSold} × ${fmt(sc.domePrice)}`, val: sc.domeSold * sc.domePrice },
                { item: "Event Tickets", detail: `${sc.eventTickets} × ${fmt(sc.ticketPrice)}`, val: sc.eventTickets * sc.ticketPrice },
                { item: "Glamping Revenue (annual)", detail: `${sc.glamping} nights/mo × ${fmt(sc.glampingNightly)} × 12`, val: sc.glamping * sc.glampingNightly * 12 },
                { item: "Aerial Tours", detail: `${sc.aerial} × ${fmt(sc.aerialPrice)}`, val: sc.aerial * sc.aerialPrice },
                { item: "Tent Management Fees (annual)", detail: "30% × 50 tents × 65% occupancy", val: rev.tentMgmt },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(45,106,79,0.1)" }}>
                  <div>
                    <div style={{ fontSize: 14, color: "#E8DFD0" }}>{r.item}</div>
                    <div style={{ fontSize: 11, color: "#7AAB8F", fontFamily: "monospace" }}>{r.detail}</div>
                  </div>
                  <div style={{ fontSize: 16, fontFamily: "monospace", color: "#52B788" }}>{fmt(r.val)}</div>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, marginTop: 4 }}>
                <div style={{ fontSize: 14, color: "#7AAB8F", fontFamily: "monospace" }}>TOTAL</div>
                <div style={{ fontSize: 24, fontFamily: "monospace", color: "#F0E6D0" }}>{fmt(rev.total)}</div>
              </div>
            </div>

            <div style={{ ...S.card, marginTop: 16, background: "rgba(181,131,90,0.06)", borderColor: "rgba(181,131,90,0.2)" }}>
              <div style={{ ...S.label }}>Acquisition vs. Revenue</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
                {[
                  { label: "Acquisition Cost (100 acres)", val: "₦600M – ₦1.2B", color: "#B5835A" },
                  { label: "Base Case Total Revenue", val: fmt(rev.total), color: "#52B788" },
                  { label: "Gross Margin (base, mid acq)", val: `${(((rev.total - 900_000_000) / rev.total) * 100).toFixed(0)}%`, color: "#4A90A4" },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 24, fontFamily: "monospace", color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 11, color: "#7AAB8F", marginTop: 6 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ MARGIN CALCULATOR ════════════════════ */}
        {tab === "margin" && (
          <div>
            <div style={{ ...S.label, marginBottom: 8 }}>Net Margin Calculator</div>
            <p style={{ fontSize: 14, color: "#B0A090", lineHeight: 1.7, marginBottom: 32 }}>
              Adjust the sliders to see your real net profit per plot after acquisition, commission, development, and documentation costs. This is what you actually walk away with.
            </p>

            {/* ── LAND PLOT CALCULATOR ── */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ ...S.mono, fontSize: 11, color: "#52B788", letterSpacing: 2, marginBottom: 20 }}>LAND PLOT MARGIN</div>

              {/* Plot type toggle */}
              <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
                {[
                  { id: "residential", label: "Residential", color: "#4A90A4" },
                  { id: "commercial",  label: "Commercial",  color: "#B5835A" },
                ].map(pt => (
                  <button key={pt.id} onClick={() => {
                    setMPlotType(pt.id);
                    setMSellPrice(pt.id === "residential" ? 15_000_000 : 35_000_000);
                    setMDevCost(pt.id === "residential" ? 2_000_000 : 3_000_000);
                  }} style={{
                    background: mPlotType === pt.id ? pt.color : "transparent",
                    border: `1px solid ${pt.color}`,
                    borderRadius: 4, padding: "8px 20px",
                    color: mPlotType === pt.id ? "#fff" : pt.color,
                    cursor: "pointer", fontSize: 12, fontFamily: "monospace",
                    letterSpacing: 1, transition: "all 0.2s",
                  }}>{pt.label}</button>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                {/* Inputs */}
                <div style={{ ...S.card }}>
                  <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", letterSpacing: 2, marginBottom: 20 }}>INPUTS — DRAG TO ADJUST</div>
                  {[
                    { label: "Selling Price", val: mSellPrice, set: setMSellPrice, min: 5_000_000, max: 50_000_000, step: 500_000 },
                    { label: "Acquisition Cost (per plot)", val: mAcqCost, set: setMAcqCost, min: 500_000, max: 5_000_000, step: 100_000 },
                    { label: "Development Cost (roads, infra share)", val: mDevCost, set: setMDevCost, min: 0, max: 10_000_000, step: 250_000 },
                    { label: "Documentation Cost", val: mDocCost, set: setMDocCost, min: 0, max: 2_000_000, step: 100_000 },
                  ].map(inp => (
                    <div key={inp.label} style={{ marginBottom: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <div style={{ fontSize: 12, color: "#B0A090" }}>{inp.label}</div>
                        <div style={{ fontSize: 13, fontFamily: "monospace", color: "#F0E6D0" }}>{fmt(inp.val)}</div>
                      </div>
                      <input type="range" min={inp.min} max={inp.max} step={inp.step} value={inp.val}
                        onChange={e => inp.set(Number(e.target.value))}
                        style={{ width: "100%", accentColor: "#52B788", cursor: "pointer" }} />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7AAB8F", fontFamily: "monospace" }}>
                        <span>{fmt(inp.min)}</span><span>{fmt(inp.max)}</span>
                      </div>
                    </div>
                  ))}

                  {/* Commission slider */}
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <div style={{ fontSize: 12, color: "#B0A090" }}>Brokerage Commission %</div>
                      <div style={{ fontSize: 13, fontFamily: "monospace", color: mCommPct >= 22 ? "#E07070" : "#52B788" }}>{mCommPct}% = {fmt(mComm)}</div>
                    </div>
                    <input type="range" min={0} max={30} step={1} value={mCommPct}
                      onChange={e => setMCommPct(Number(e.target.value))}
                      style={{ width: "100%", accentColor: mCommPct >= 22 ? "#E07070" : "#52B788", cursor: "pointer" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7AAB8F", fontFamily: "monospace" }}>
                      <span>0%</span><span style={{ color: "#E07070" }}>30%</span>
                    </div>
                  </div>
                </div>

                {/* Output */}
                <div>
                  <div style={{ ...S.card, borderColor: mGrossProfit > 0 ? "rgba(82,183,136,0.4)" : "rgba(224,112,112,0.4)", marginBottom: 16 }}>
                    <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", letterSpacing: 2, marginBottom: 20 }}>NET RESULT PER PLOT</div>
                    {[
                      { label: "Selling Price", val: mSellPrice, color: "#F0E6D0", sign: "+" },
                      { label: `Acquisition Cost`, val: -mAcqCost, color: "#E07070", sign: "−" },
                      { label: `Commission (${mCommPct}%)`, val: -mComm, color: "#E07070", sign: "−" },
                      { label: "Development Cost", val: -mDevCost, color: "#E07070", sign: "−" },
                      { label: "Documentation", val: -mDocCost, color: "#E07070", sign: "−" },
                    ].map(r => (
                      <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(45,106,79,0.1)" }}>
                        <div style={{ fontSize: 13, color: "#B0A090" }}>{r.label}</div>
                        <div style={{ fontSize: 14, fontFamily: "monospace", color: r.color }}>{r.sign} {fmt(Math.abs(r.val))}</div>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, marginTop: 4 }}>
                      <div style={{ fontSize: 13, color: "#7AAB8F", fontFamily: "monospace" }}>NET PROFIT</div>
                      <div style={{ fontSize: 26, fontFamily: "monospace", color: mGrossProfit > 0 ? "#52B788" : "#E07070" }}>{mGrossProfit > 0 ? "+" : ""}{fmt(mGrossProfit)}</div>
                    </div>
                  </div>

                  {/* Margin gauge */}
                  <div style={{ ...S.card, padding: "20px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                      <div style={{ fontSize: 13, color: "#B0A090" }}>Net Margin</div>
                      <div style={{ fontSize: 22, fontFamily: "monospace", color: mMarginPct > 30 ? "#52B788" : mMarginPct > 15 ? "#B5835A" : "#E07070" }}>
                        {mMarginPct.toFixed(1)}%
                      </div>
                    </div>
                    <div style={{ height: 12, background: "rgba(255,255,255,0.08)", borderRadius: 6, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${Math.max(0, Math.min(100, mMarginPct))}%`, background: mMarginPct > 30 ? "#52B788" : mMarginPct > 15 ? "#B5835A" : "#E07070", borderRadius: 6, transition: "all 0.3s" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7AAB8F", fontFamily: "monospace", marginTop: 6 }}>
                      <span>0%</span><span style={{ color: "#B5835A" }}>15% min</span><span style={{ color: "#52B788" }}>30%+ target</span>
                    </div>

                    {/* Verdict */}
                    <div style={{ marginTop: 16, padding: "12px", borderRadius: 4, background: mMarginPct > 30 ? "rgba(82,183,136,0.08)" : mMarginPct > 15 ? "rgba(181,131,90,0.08)" : "rgba(224,112,112,0.08)", border: `1px solid ${mMarginPct > 30 ? "rgba(82,183,136,0.2)" : mMarginPct > 15 ? "rgba(181,131,90,0.2)" : "rgba(224,112,112,0.2)"}` }}>
                      <div style={{ fontSize: 12, color: mMarginPct > 30 ? "#52B788" : mMarginPct > 15 ? "#B5835A" : "#E07070", lineHeight: 1.6 }}>
                        {mMarginPct > 30
                          ? "✓ Healthy margin. This plot pricing works well even at high commission."
                          : mMarginPct > 15
                          ? "⚠ Tight but viable. Watch development costs carefully. Consider raising sell price."
                          : "✗ Margin too thin. Raise sell price, reduce commission, or cut costs before selling at this structure."}
                      </div>
                    </div>

                    {/* Portfolio view */}
                    <div style={{ marginTop: 16 }}>
                      <div style={{ fontSize: 11, color: "#7AAB8F", fontFamily: "monospace", marginBottom: 8 }}>IF YOU SELL 100 PLOTS AT THIS MARGIN:</div>
                      <div style={{ fontSize: 20, color: "#F0E6D0", fontFamily: "monospace" }}>{fmt(mGrossProfit * 100)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── DOME TENT MARGIN ── */}
            <div style={{ borderTop: "1px solid rgba(45,106,79,0.2)", paddingTop: 32 }}>
              <div style={{ ...S.mono, fontSize: 11, color: "#B5835A", letterSpacing: 2, marginBottom: 20 }}>DOME TENT UNIT MARGIN</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div style={{ ...S.card }}>
                  <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", letterSpacing: 2, marginBottom: 20 }}>INPUTS</div>
                  {[
                    { label: "Selling Price to Investor", val: dtSellPrice, set: setDtSellPrice, min: 20_000_000, max: 50_000_000, step: 500_000 },
                    { label: "Tent Setup Cost (geodesic + fitting)", val: dtAcqCost, set: setDtAcqCost, min: 3_000_000, max: 20_000_000, step: 500_000 },
                  ].map(inp => (
                    <div key={inp.label} style={{ marginBottom: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <div style={{ fontSize: 12, color: "#B0A090" }}>{inp.label}</div>
                        <div style={{ fontSize: 13, fontFamily: "monospace", color: "#F0E6D0" }}>{fmt(inp.val)}</div>
                      </div>
                      <input type="range" min={inp.min} max={inp.max} step={inp.step} value={inp.val}
                        onChange={e => inp.set(Number(e.target.value))}
                        style={{ width: "100%", accentColor: "#B5835A", cursor: "pointer" }} />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7AAB8F", fontFamily: "monospace" }}>
                        <span>{fmt(inp.min)}</span><span>{fmt(inp.max)}</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <div style={{ fontSize: 12, color: "#B0A090" }}>Commission %</div>
                      <div style={{ fontSize: 13, fontFamily: "monospace", color: "#52B788" }}>{dtCommPct}% = {fmt(dtComm)}</div>
                    </div>
                    <input type="range" min={0} max={20} step={1} value={dtCommPct}
                      onChange={e => setDtCommPct(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#B5835A", cursor: "pointer" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7AAB8F", fontFamily: "monospace" }}>
                      <span>0%</span><span>20%</span>
                    </div>
                  </div>
                </div>

                <div style={{ ...S.card, borderColor: dtGrossProfit > 0 ? "rgba(181,131,90,0.4)" : "rgba(224,112,112,0.4)" }}>
                  <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", letterSpacing: 2, marginBottom: 20 }}>NET RESULT PER TENT UNIT SOLD</div>
                  {[
                    { label: "Selling Price", val: dtSellPrice, color: "#F0E6D0", sign: "+" },
                    { label: "Tent Setup Cost", val: -dtAcqCost, color: "#E07070", sign: "−" },
                    { label: `Commission (${dtCommPct}%)`, val: -dtComm, color: "#E07070", sign: "−" },
                  ].map(r => (
                    <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(45,106,79,0.1)" }}>
                      <div style={{ fontSize: 13, color: "#B0A090" }}>{r.label}</div>
                      <div style={{ fontSize: 14, fontFamily: "monospace", color: r.color }}>{r.sign} {fmt(Math.abs(r.val))}</div>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, marginTop: 4 }}>
                    <div style={{ fontSize: 13, color: "#7AAB8F", fontFamily: "monospace" }}>NET PROFIT</div>
                    <div style={{ fontSize: 26, fontFamily: "monospace", color: dtGrossProfit > 0 ? "#52B788" : "#E07070" }}>{dtGrossProfit > 0 ? "+" : ""}{fmt(dtGrossProfit)}</div>
                  </div>

                  <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div style={{ background: "rgba(181,131,90,0.08)", padding: 12, borderRadius: 4, textAlign: "center" }}>
                      <div style={{ fontSize: 22, color: "#B5835A", fontFamily: "monospace" }}>{dtMarginPct.toFixed(1)}%</div>
                      <div style={{ fontSize: 10, color: "#7AAB8F", fontFamily: "monospace" }}>Net Margin</div>
                    </div>
                    <div style={{ background: "rgba(181,131,90,0.08)", padding: 12, borderRadius: 4, textAlign: "center" }}>
                      <div style={{ fontSize: 22, color: "#B5835A", fontFamily: "monospace" }}>{fmt(dtGrossProfit * 40)}</div>
                      <div style={{ fontSize: 10, color: "#7AAB8F", fontFamily: "monospace" }}>All 40 Tents Sold</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 16, padding: "12px", borderRadius: 4, background: "rgba(82,183,136,0.06)", border: "1px solid rgba(82,183,136,0.15)", fontSize: 12, color: "#52B788", lineHeight: 1.6 }}>
                    Note: UVEST also earns 30% of rental income on all 50 tents indefinitely — that's the long-term revenue stream on top of the upfront margin.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════ REALTOR PITCH DECK ════════════════════ */}
        {tab === "pitch" && (
          <div>
            <div style={{ ...S.label, marginBottom: 20 }}>Realtor Pitch Deck — {slide + 1} of {slides.length}</div>

            {/* Slide navigation */}
            <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
              {slides.map((s, i) => (
                <button key={i} onClick={() => setSlide(i)} style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: slide === i ? "#52B788" : "transparent",
                  border: `1px solid ${slide === i ? "#52B788" : "rgba(45,106,79,0.4)"}`,
                  color: slide === i ? "#fff" : "#7AAB8F",
                  cursor: "pointer", fontSize: 11, fontFamily: "monospace",
                  transition: "all 0.2s",
                }}>{i + 1}</button>
              ))}
            </div>

            {/* Slide display */}
            <div style={{ minHeight: 480, ...S.card, borderColor: "rgba(82,183,136,0.25)", padding: "40px 44px", position: "relative" }}>
              {(() => {
                const s = slides[slide];

                if (s.type === "cover") return (
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 400 }}>
                    <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", letterSpacing: 3, marginBottom: 24 }}>{s.tag}</div>
                    <div style={{ fontSize: 52, color: "#F0E6D0", lineHeight: 1.05, marginBottom: 12 }}>{s.title}</div>
                    <div style={{ fontSize: 20, color: "#52B788", fontStyle: "italic", marginBottom: 24 }}>{s.sub}</div>
                    <div style={{ fontSize: 16, color: "#B0A090", maxWidth: 480, lineHeight: 1.7 }}>{s.body}</div>
                    <div style={{ marginTop: 40, display: "flex", gap: 16, flexWrap: "wrap" }}>
                      {["100 Acres, Epe Lagos", "2 Investment Products", "285 Plots Available", "First-of-its-Kind in Nigeria"].map(t => (
                        <div key={t} style={{ padding: "8px 16px", border: "1px solid rgba(82,183,136,0.3)", borderRadius: 20, fontSize: 12, color: "#52B788", fontFamily: "monospace" }}>{t}</div>
                      ))}
                    </div>
                  </div>
                );

                if (s.type === "problem") return (
                  <div>
                    <div style={{ fontSize: 32, color: "#F0E6D0", marginBottom: 32 }}>{s.title}</div>
                    {s.points.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "flex-start" }}>
                        <div style={{ fontSize: 22, color: "#B5835A", fontFamily: "monospace", minWidth: 32, paddingTop: 4 }}>0{i + 1}</div>
                        <div style={{ fontSize: 16, color: "#E8DFD0", lineHeight: 1.7 }}>{p}</div>
                      </div>
                    ))}
                  </div>
                );

                if (s.type === "vision") return (
                  <div>
                    <div style={{ fontSize: 32, color: "#F0E6D0", marginBottom: 20 }}>{s.title}</div>
                    <div style={{ fontSize: 16, color: "#B0A090", lineHeight: 1.8, marginBottom: 32, fontStyle: "italic" }}>{s.body}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      {s.zones.map(z => (
                        <div key={z.zone} style={{ background: z.bg, border: `1px solid ${z.color}40`, borderRadius: 6, padding: "16px" }}>
                          <div style={{ fontSize: 13, color: z.color, fontFamily: "monospace", marginBottom: 4 }}>{z.icon} {z.zone} — {z.acres} acres</div>
                          <div style={{ fontSize: 12, color: "#B0A090", lineHeight: 1.6 }}>{z.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );

                if (s.type === "product1") return (
                  <div>
                    <div style={{ ...S.mono, fontSize: 10, color: "#52B788", letterSpacing: 3, marginBottom: 12 }}>PRODUCT 1 OF 2</div>
                    <div style={{ fontSize: 36, color: "#F0E6D0", marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontSize: 16, color: "#7AAB8F", fontStyle: "italic", marginBottom: 28 }}>{s.sub}</div>
                    <div style={{ fontSize: 15, color: "#B0A090", lineHeight: 1.8, marginBottom: 32 }}>{s.body}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                      {[
                        { label: "Units for Sale", val: "40 Dome Tents" },
                        { label: "Sale Price", val: "₦25M – ₦40M" },
                        { label: "Investor ROI", val: "14% – 22% /yr" },
                        { label: "Payback Period", val: "4.5 – 7 Years" },
                        { label: "Your Mgmt Fee", val: "30% of Revenue" },
                        { label: "Investor Share", val: "70% Monthly" },
                      ].map(m => (
                        <div key={m.label} style={{ background: "rgba(82,183,136,0.06)", border: "1px solid rgba(82,183,136,0.15)", borderRadius: 4, padding: "14px", textAlign: "center" }}>
                          <div style={{ fontSize: 18, color: "#52B788", fontFamily: "monospace", marginBottom: 4 }}>{m.val}</div>
                          <div style={{ fontSize: 11, color: "#7AAB8F" }}>{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );

                if (s.type === "product2") return (
                  <div>
                    <div style={{ ...S.mono, fontSize: 10, color: "#4A90A4", letterSpacing: 3, marginBottom: 12 }}>PRODUCT 2 OF 2</div>
                    <div style={{ fontSize: 36, color: "#F0E6D0", marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontSize: 16, color: "#7AAB8F", fontStyle: "italic", marginBottom: 28 }}>{s.sub}</div>
                    <div style={{ fontSize: 15, color: "#B0A090", lineHeight: 1.8, marginBottom: 32 }}>{s.body}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                      {[
                        { label: "Residential", plots: 231, price: "₦10M – ₦20M", size: "600 sqm", color: "#4A90A4" },
                        { label: "Commercial", plots: 54, price: "₦20M – ₦50M", size: "1,000 sqm", color: "#B5835A" },
                      ].map(p => (
                        <div key={p.label} style={{ background: `rgba(${p.color === "#4A90A4" ? "74,144,164" : "181,131,90"},0.07)`, border: `1px solid ${p.color}40`, borderRadius: 6, padding: "20px" }}>
                          <div style={{ fontSize: 11, color: p.color, fontFamily: "monospace", letterSpacing: 2, marginBottom: 8 }}>{p.label.toUpperCase()}</div>
                          <div style={{ fontSize: 28, color: "#F0E6D0", fontFamily: "monospace", marginBottom: 4 }}>{p.plots} plots</div>
                          <div style={{ fontSize: 13, color: "#B0A090" }}>Size: {p.size}<br />Price: {p.price}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );

                if (s.type === "experience") return (
                  <div>
                    <div style={{ fontSize: 32, color: "#F0E6D0", marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontSize: 15, color: "#7AAB8F", fontStyle: "italic", marginBottom: 28 }}>{s.sub}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      {s.activities.map(a => (
                        <div key={a.name} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "14px", background: "rgba(45,106,79,0.06)", borderRadius: 6, border: "1px solid rgba(45,106,79,0.15)" }}>
                          <div style={{ fontSize: 26 }}>{a.icon}</div>
                          <div>
                            <div style={{ fontSize: 14, color: "#F0E6D0", marginBottom: 4 }}>{a.name}</div>
                            <div style={{ fontSize: 12, color: "#7AAB8F" }}>{a.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );

                if (s.type === "revenue") return (
                  <div>
                    <div style={{ fontSize: 32, color: "#F0E6D0", marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontSize: 15, color: "#7AAB8F", fontStyle: "italic", marginBottom: 28 }}>{s.sub}</div>
                    {[
                      { label: "Land Sales (150 res + 25 com + 35 tents)", val: calcScenario(scenarios.base).land, color: "#52B788" },
                      { label: "Tourism Revenue (annual)", val: calcScenario(scenarios.base).tourism, color: "#B5835A" },
                      { label: "Tent Management Fees (annual)", val: calcScenario(scenarios.base).tentMgmt, color: "#4A90A4" },
                    ].map(r => (
                      <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid rgba(45,106,79,0.15)" }}>
                        <div style={{ fontSize: 14, color: "#B0A090" }}>{r.label}</div>
                        <div style={{ fontSize: 22, fontFamily: "monospace", color: r.color }}>{fmt(r.val)}</div>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 20, marginTop: 4 }}>
                      <div style={{ fontSize: 15, color: "#7AAB8F", fontFamily: "monospace" }}>BASE CASE TOTAL</div>
                      <div style={{ fontSize: 36, fontFamily: "monospace", color: "#F0E6D0" }}>{fmt(calcScenario(scenarios.base).total)}</div>
                    </div>
                  </div>
                );

                if (s.type === "realtor") return (
                  <div>
                    <div style={{ fontSize: 32, color: "#F0E6D0", marginBottom: 24 }}>{s.title}</div>
                    {s.points.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
                        <div style={{ color: "#52B788", fontSize: 16, minWidth: 20 }}>✓</div>
                        <div style={{ fontSize: 14, color: "#E8DFD0", lineHeight: 1.65 }}>{p}</div>
                      </div>
                    ))}
                    <div style={{ marginTop: 24, ...S.label }}>Your Commission Structure</div>
                    {s.commissions.map(c => (
                      <div key={c.product} style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", background: "rgba(82,183,136,0.06)", borderRadius: 4, marginBottom: 8 }}>
                        <div style={{ fontSize: 13, color: "#B0A090" }}>{c.product}</div>
                        <div style={{ display: "flex", gap: 20 }}>
                          <div style={{ fontSize: 13, color: "#7AAB8F", fontFamily: "monospace" }}>{c.comm}</div>
                          <div style={{ fontSize: 14, color: "#52B788", fontFamily: "monospace" }}>{c.earn}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                );

                if (s.type === "cta") return (
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 380 }}>
                    <div style={{ fontSize: 38, color: "#F0E6D0", lineHeight: 1.1, marginBottom: 20 }}>{s.title}</div>
                    <div style={{ fontSize: 15, color: "#B0A090", lineHeight: 1.8, marginBottom: 36, maxWidth: 520 }}>{s.body}</div>
                    {s.steps.map((step, i) => (
                      <div key={i} style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "center" }}>
                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#52B788", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontFamily: "monospace", flexShrink: 0 }}>{i + 1}</div>
                        <div style={{ fontSize: 15, color: "#E8DFD0" }}>{step}</div>
                      </div>
                    ))}
                  </div>
                );

                return null;
              })()}
            </div>

            {/* Slide nav buttons */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
              <button onClick={() => setSlide(Math.max(0, slide - 1))} disabled={slide === 0} style={{
                background: "transparent", border: "1px solid rgba(45,106,79,0.4)", borderRadius: 4,
                padding: "10px 24px", color: "#7AAB8F", cursor: slide === 0 ? "not-allowed" : "pointer",
                fontFamily: "monospace", fontSize: 12, opacity: slide === 0 ? 0.4 : 1,
              }}>← Previous</button>
              <div style={{ fontSize: 12, color: "#7AAB8F", fontFamily: "monospace", alignSelf: "center" }}>
                {slide + 1} / {slides.length}
              </div>
              <button onClick={() => setSlide(Math.min(slides.length - 1, slide + 1))} disabled={slide === slides.length - 1} style={{
                background: slide === slides.length - 1 ? "transparent" : "#2D6A4F",
                border: "1px solid rgba(45,106,79,0.6)", borderRadius: 4,
                padding: "10px 24px", color: "#fff", cursor: slide === slides.length - 1 ? "not-allowed" : "pointer",
                fontFamily: "monospace", fontSize: 12, opacity: slide === slides.length - 1 ? 0.4 : 1,
              }}>Next →</button>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div style={{ borderTop: "1px solid rgba(45,106,79,0.2)", padding: "20px 40px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ ...S.mono, fontSize: 10, color: "#7AAB8F", letterSpacing: 1 }}>
          UVEST REALTY LIMITED — THE JUNGLE CITY — MASTER BUSINESS MODEL v1.0 — DR. PHILIP BABALOLA — CONFIDENTIAL
        </div>
      </div>
    </div>
  );
}
