const { useState, useEffect, useRef, useCallback, useMemo } = React;

/* ============================================================
   RESPONSIVE — shared breakpoints for the mobile/tablet layer.
   Mobile layout: < 1024px (phones + tablets + phone landscape).
   Styles live in css/mobile-*.css; use these hooks only where
   behaviour (not just looks) has to change.
   ============================================================ */
const MQ_MOBILE = "(max-width: 1023px)";
const MQ_PHONE = "(max-width: 767px)";
const MQ_TOUCH = "(hover: none), (pointer: coarse)";

function useMediaQuery(query) {
  const get = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener ? mql.addEventListener("change", onChange) : mql.addListener(onChange);
    return () => {
      mql.removeEventListener ? mql.removeEventListener("change", onChange) : mql.removeListener(onChange);
    };
  }, [query]);
  return matches;
}
const useIsMobile = () => useMediaQuery(MQ_MOBILE);
const useIsPhone = () => useMediaQuery(MQ_PHONE);
const useIsTouch = () => useMediaQuery(MQ_TOUCH);

/* Desktop Photography / About are single-viewport views that lock the page scroll.
   On the mobile layer (< 1024px) those views are normal scrolling pages, so no lock.
   App's page-transition cleanup mirrors this rule (no body lock when MQ_MOBILE matches). */
function useDesktopViewScrollLock() {
  const isMobile = useIsMobile();
  useEffect(() => {
    if (isMobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isMobile]);
}

/* ============================================================
   TWEAKS
   ============================================================ */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "fontPair": "humanist",
  "density": "comfortable",
  "grayTone": "neutral",
  "layout": "minimal",
  "accent": "#F59425"
} /*EDITMODE-END*/;

const FONT_PAIRS = {
  humanist: {
    label: "Warm humanist",
    display: '"Schibsted Grotesk", system-ui, sans-serif',
    body: '"Hanken Grotesk", system-ui, sans-serif',
    meta: '"Hanken Grotesk", system-ui, sans-serif',
    tracking: "0.04em", transform: "none"
  },
  neutral: {
    label: "Plain grotesk",
    display: '"Public Sans", system-ui, sans-serif',
    body: '"Public Sans", system-ui, sans-serif',
    meta: '"Public Sans", system-ui, sans-serif',
    tracking: "0.06em", transform: "uppercase"
  },
  technical: {
    label: "A little technical",
    display: '"Space Grotesk", system-ui, sans-serif',
    body: '"Hanken Grotesk", system-ui, sans-serif',
    meta: '"IBM Plex Mono", ui-monospace, monospace',
    tracking: "0.02em", transform: "none"
  }
};

const GRAY_TONES = {
  cool: { h: 255, c: 0.012 },
  neutral: { h: 0, c: 0 },
  warm: { h: 75, c: 0.013 }
};

const DENSITY = {
  compact: { padX: "5vw", sectionY: "76px", gap: "20px", hero: "clamp(2.3rem, 5.2vw, 4.4rem)", fs: "16px" },
  comfortable: { padX: "7vw", sectionY: "120px", gap: "28px", hero: "clamp(2.6rem, 6.2vw, 5.6rem)", fs: "17px" },
  airy: { padX: "9vw", sectionY: "168px", gap: "40px", hero: "clamp(3rem, 7vw, 6.6rem)", fs: "18px" }
};

const LANDING_TAGLINE = {
  fontFamily: '"Inter Tight", system-ui, sans-serif',
  fontWeight: 700,
  letterSpacing: "-0.005em",
  lineHeight: 1.5
};

/* ============================================================
   CONTENT  (realistic placeholders — swap for real work)
   ============================================================ */
const PROJECTS = [
{
  n: "01",
  slug: "simul",
  title: "Simul",
  year: "2026",
  topic: "Mobile App",
  meta: "Shared habits · iOS · 2026",
  blurb: "I built Simul, an iOS habit tracker for two: shared routines, photo proof, and a partner who keeps you honest.",
  label: "mobile app",
  icon: "assets/simul-icon.png",
  hero: "assets/simul-hero.png",
  hero2x: "assets/simul-hero.png",
  detailHero: "assets/simul-detail-hero.png",
  detailIntro: [
    "After building Fovere, I kept noticing the same thing: habits stick better when someone else is in on them. Most habit trackers treat that as an afterthought, so I built one around it. Simul is made for exactly two people, and everything in the app is shared by design.",
    "I designed and built it on React Native and Expo for iOS, with Supabase handling sign-in, private data, and real-time sync between both phones. The walkthrough below follows a normal day: what you do together, what you do alone, and how you prove it."
  ],
  tagline: "Build habits, together",
  promoVideo: "assets/simul-promo.mp4",
  promoPoster: "assets/simul-promo-poster.jpg",
  intro: "Simul is a habit tracker for two. Create a household with your partner, keep shared habits next to your own, and attach a photo as proof when you complete one. Your partner approves it with a tap.",
  sections: [
    {
      title: "Home",
      body: "One screen shows you, your partner, and the habits you share. Each person has their own section, and a Together section holds the habits you do as a pair."
    },
    {
      title: "Flexible routines",
      body: "Set exact days of the week, or a number of times per week, and let the rest of the week stay open."
    },
    {
      title: "Proof of work",
      body: "Turn on proof for any habit. When you complete it, you attach a photo and your partner confirms it before it counts."
    },
    {
      title: "Achievements",
      body: "Earn badges for showing up, from a first step to a perfect week."
    }
  ],
  closing: "Download Simul and start building habits with someone who keeps you honest.",
  appStoreUrl: "https://apps.apple.com/ci/app/simul-shared-habits/id6814307152"
},
{
  n: "02",
  slug: "fovere",
  title: "Fovere",
  year: "2026",
  topic: "Mobile App",
  meta: "Habit tracker · iOS · 2026",
  blurb: "I solo-built Fovere, the first completely free iOS habit tracker featuring full analytics with no ads or paywalls.",
  label: "mobile app",
  icon: "assets/fovere-icon.png",
  hero: "assets/Frame 14.png",
  hero2x: "assets/Frame 14.png",
  detailHero: "assets/Fovere_Screenshots/Frame 11 (1).png",
  detailIntro: [
    "Before building Fovere, I downloaded more than 30 habit tracker apps, started their seven-day trials, and wrote down every paid feature I could find. Then I added those features to Fovere for free to everyone.",
    "I designed the product in Figma Make and built it with Cursor. Fovere runs on React Native and Expo for iOS. The walkthrough below shows how it works in practice: quick daily logging, calendar views from week to year, and habit-by-habit analytics when you want to go deeper."
  ],
  tagline: "Build & Break Habits",
  intro: "Fovere is the habit tracker for building routines you can sustain\u2014and for breaking ones you want to quit or limit. Log in seconds with swipe gestures, see your week and year in Calendar, and go deep in Analytics with trends, heatmaps, and insights. Free, with no ads, and your data stays on your device.",
  buildNote: "I made this app entirely on Cursor with Claude and Figma Make AI.",
  sections: [
    {
      title: "Home & logging",
      body: "Your habits live on one clear Home screen: daily habits power the completion ring; break habits (reduce, cap, or quit) stay separate; weekly and monthly goals have their own sections so schedules are never mixed up. Swipe left to complete, swipe right to pause or delete\u2014with undo when you slip."
    },
    {
      title: "Build & break habits",
      body: "Create build habits (do more) or break habits (stay under a limit or avoid the behavior). Track with simple completion, quantity counts, or timed durations. Set targets or limits, pick an emoji, add notes, and configure reminders\u2014including per-habit times and weekday schedules for weekly habits."
    },
    {
      title: "Daily, weekly & monthly",
      body: "Daily habits are checked every day. Weekly and monthly habits accumulate progress across the week or calendar month\u2014the app explains how streaks treat these fairly so long-window goals do not unfairly break your consistency day by day."
    },
    {
      title: "Scoring you can trust",
      body: "A transparent 0\u2013100 daily score splits 100 points across active habits. Build habits earn their share when completed; break habits start at full credit and lose points only for today overflow past your limit. Optional strict mode counts only full completions, or allows partial progress\u2014your choice."
    },
    {
      title: "Calendar & analytics",
      body: "Calendar shows weekly and monthly completion, streaks, and a yearly view including Year in Beans. Analytics spans from recent days up to long ranges (including 6 months and a year), with habit heatmaps, trend vs prior periods, weekly rhythm (best and toughest days), habit movers, and per-habit completion and break-habit limit history."
    },
    {
      title: "Reminders & control",
      body: "Daily check-in reminders plus habit-specific notifications. Export habits to CSV, recover deleted habits for 30 days, pause without erasing history. Dark mode, English or Spanish, week start Sunday or Monday, haptic feedback."
    },
    {
      title: "Privacy",
      body: "No analytics SDKs, no ads, no tracking. Fovere does not upload your habits to a server; everything you enter is stored locally on your phone."
    }
  ],
  closing: "Download Fovere and start with one habit so easy you cannot say no.",
  appStoreUrl: "https://apps.apple.com/us/app/fovere-habit-tracker/id6761730532"
},
{
  n: "03",
  slug: "sportaz",
  title: "Sportaz",
  year: "2024",
  topic: "E-commerce",
  meta: "Sports retail · e-commerce · 2024",
  blurb: "Co-founded a Football Jersey brand, scaled it to 400+ sales, and spent every day doing something I genuinely loved.",
  label: "e-commerce",
  icon: "assets/sportaz-icon.png",
  hero: "assets/sportaz-hero.png",
  detailHero: "assets/Sportaz/Frame 17.png",
  storyImageVariant: "cutout",
  detailIntro: [
    "I grew up obsessed with football. When a friend and I were looking for something to build together, we kept asking the same question: why did buying a shirt in Argentina feel so forgettable?",
    "Sportaz was our answer. Mystery boxes that made the purchase fun, and genuinely useful when you were buying for someone else."
  ],
  tagline: "Dare to surprise yourself",
  intro: "Co-founded a Football Jersey brand, scaled it to 400+ sales, and spent every day doing something I genuinely loved.",
  sections: [
    {
      title: "Brand & storefront",
      body: "Built the Sportaz identity and shopfront around a fast, athletic look\u2014lime green and bold type\u2014so the store felt energetic and trustworthy at first glance."
    },
    {
      title: "Sales & operations",
      body: "Sourced sports goods, listed them online, and fulfilled 400+ orders\u2014managing inventory, customer communication, and shipping."
    }
  ]
}];


const PHOTOS = [
{ cap: "35mm · porto", ratio: 0.78, shade: 0.94 },
{ cap: "rooftop · lisbon", ratio: 1.34, shade: 0.90 },
{ cap: "morning · home", ratio: 1.0, shade: 0.965 },
{ cap: "ferry · setúbal", ratio: 1.5, shade: 0.915 },
{ cap: "stairwell", ratio: 0.82, shade: 0.885 },
{ cap: "kitchen window", ratio: 1.0, shade: 0.945 },
{ cap: "long exposure", ratio: 1.42, shade: 0.90 },
{ cap: "film · expired", ratio: 0.8, shade: 0.925 },
{ cap: "tram, late", ratio: 1.0, shade: 0.955 },
{ cap: "low tide", ratio: 1.5, shade: 0.91 }];


const EDUCATION = [
  {
    degree: "Master\u2019s in Management, Analytics + AI",
    school: "Universidad Torcuato Di Tella",
    logo: "assets/about me/di tella.svg",
    courses: []
  },
  {
    degree: "Bachelor\u2019s Degree in Digital Business",
    school: "Universidad de San Andr\u00e9s",
    logo: "assets/about me/630bd3fd4d041c3b14c3529ba3433fcabc19a30b-5242880-removebg-preview.png",
    courses: []
  }
];

const LINKEDIN_PROFILE = "https://www.linkedin.com/in/franco-galluzzo/";
const CERTIFICATIONS_LINKEDIN = `${LINKEDIN_PROFILE}details/certifications/`;

const CERT_FILTERS = [
  { id: "all", label: "All" },
  { id: "data", label: "Data" },
  { id: "code", label: "Code" },
  { id: "ux", label: "UX/UI" }
];

const CERT_SCHOOL_LOGOS = {
  Microsoft: "assets/about me/microsoft_logo_icon_181372.png",
  Google: "assets/about me/Google.png",
  Coursera: "assets/about me/coursera logo.webp",
  DataCamp: "assets/about me/datacamp logo.png",
  Meta: "assets/about me/meta logo.webp"
};

function certLogoForSchool(school, existing) {
  if (existing) return existing;
  return CERT_SCHOOL_LOGOS[school] || null;
}

const PROFESSIONAL_CERTIFICATIONS = [
  {
    degree: "Power BI Data Analyst Associate (PL-300)",
    school: "Microsoft",
    logo: "assets/about me/microsoft_logo_icon_181372.png",
    courses: []
  },
  {
    degree: "Google Data Analytics Specialization",
    school: "Google",
    logo: "assets/about me/Google.png",
    courses: []
  },
  {
    degree: "Google UX Design Specialization",
    school: "Google",
    logo: "assets/about me/Google.png",
    courses: []
  }
];

function inferCertCategory(degree) {
  const d = degree.toLowerCase();
  if (
    d.includes("ux") || d.includes("ui ") || d.includes("(ui)") ||
    d.includes("figma") || d.includes("wireframe") || d.includes("visual design") ||
    d.includes("augmented reality") || d.includes("mobile ui") ||
    d.includes("diseño de interfaz") || d.includes("experiencia de usuario") ||
    d.includes("user experience") || d.includes("data-driven design")
  ) {
    return "ux";
  }
  if (
    d.includes("python") || d.includes("web development") ||
    d.includes("coding foundations") || d.includes("html and css")
  ) {
    return "code";
  }
  if (
    d.includes("sql") || d.includes("data") || d.includes("power bi") ||
    d.includes("pl-300") || d.includes("analytics") || d.includes("r programming") ||
    d.includes("business intelligence") || d.includes("data engineering") ||
    d.includes("generative ai") || d.includes("google ai") ||
    d.includes("visualization")
  ) {
    return "data";
  }
  return null;
}

const NAV = ["Projects", "Photography", "About"];
const NAV_LABELS = { Projects: "Projects", Photography: "Photos", About: "About" };

/* ============================================================
   HEADER
   ============================================================ */
function SiteHeader({ view, setView }) {
  const go = (v) => {
    setView(v);
  };

  return (
    <header className="site-header" style={{
      position: "sticky", top: 0, zIndex: 50,
      padding: "clamp(12px, 2vh, 18px) 0",
      background: "oklch(0.992 var(--tone-c) var(--tone-h) / 0.92)",
      backdropFilter: "saturate(1.2) blur(12px)",
      WebkitBackdropFilter: "saturate(1.2) blur(12px)",
      borderBottom: "1px solid var(--line-soft)"
    }}>
      <div className="site-header__inner" style={{
        width: "100%",
        maxWidth: "var(--content-maxw)",
        margin: "0 auto",
        padding: "0 var(--content-pad-x)",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        <button
          className="site-header__name"
          onClick={() => go("Projects")}
          style={{
            all: "unset", cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 600,
            fontSize: "0.8rem", letterSpacing: "-0.02em"
          }}>
          Franco Galluzzo
        </button>
        <nav className="site-header__nav" style={{ display: "flex", gap: "clamp(18px, 3vw, 32px)", flexWrap: "wrap" }}>
          {NAV.map((item) => {
            const active = view === item;
            return (
              <button
                key={item}
                className={"site-header__link" + (active ? " is-active" : "")}
                aria-current={active ? "page" : undefined}
                onClick={() => go(item)}
                style={{
                  all: "unset", cursor: "pointer",
                  fontFamily: "var(--font-meta)", fontSize: "0.62rem",
                  letterSpacing: "var(--meta-tracking)",
                  textTransform: "var(--meta-transform)",
                  color: active ? "var(--ink)" : "var(--ink-3)",
                  borderBottom: active ? "1.5px solid var(--accent)" : "1.5px solid transparent",
                  paddingBottom: "2px",
                  transition: "color .2s ease, border-color .2s ease"
                }}>
                {NAV_LABELS[item] || item}
              </button>);
          })}
        </nav>
      </div>
    </header>);

}

/* ============================================================
   SMALL PARTS
   ============================================================ */
function Mono({ children, style }) {
  return (
    <span style={{
      fontFamily: "var(--font-meta)", fontSize: "0.72rem",
      letterSpacing: "var(--meta-tracking)", textTransform: "var(--meta-transform)",
      color: "var(--ink-3)", whiteSpace: "nowrap", ...style
    }}>{children}</span>);

}

function ProjectImage({ src, alt, ratio = 16 / 11, natural = false, style }) {
  if (natural) {
    return (
      <div style={{
        width: "100%",
        border: "1px solid var(--line)",
        overflow: "hidden",
        background: "oklch(0.97 var(--tone-c) var(--tone-h))",
        ...style
      }}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>);
  }

  return (
    <div style={{
      position: "relative", width: "100%", aspectRatio: String(ratio),
      border: "1px solid var(--line)", overflow: "hidden",
      background: "oklch(0.97 var(--tone-c) var(--tone-h))",
      ...style
    }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>);
}

/* striped placeholder block — stands in for an image */
function Placeholder({ shade = 0.94, label, ratio }) {
  return (
    <div style={{
      position: "relative", width: "100%", aspectRatio: String(ratio || 16 / 10),
      background: `oklch(${shade} var(--tone-c) var(--tone-h))`,
      backgroundImage:
      "repeating-linear-gradient(135deg, transparent 0 11px, oklch(0.99 0 0 / .55) 11px 12px)",
      border: "1px solid var(--line)", overflow: "hidden",
      display: "flex", alignItems: "flex-end", padding: "12px"
    }}>
      {label && <Mono>{label}</Mono>}
    </div>);

}

function Hero({ layout, setView }) {
  const statement = "I find the patterns that don\u2019t add up.";
  const sub = "Fraud prevention analyst. I work in the noisy middle of payments \u2014 turning messy transaction data into a few clear decisions, and stopping the bad ones before they clear.";

  if (layout === "statement") {
    return (
      <section style={{ padding: "clamp(70px, 13vh, 150px) var(--pad-x) var(--section-y)" }}>
        <h1 style={{
          margin: 0, fontFamily: "var(--font-display)", fontWeight: 600,
          fontSize: "clamp(3rem, 9.5vw, 8.5rem)", lineHeight: 0.98,
          letterSpacing: "-0.03em", maxWidth: "16ch", textWrap: "balance"
        }}>{statement}</h1>
        <p style={{
          margin: "clamp(28px,4vw,52px) 0 0", maxWidth: "46ch",
          fontSize: "1.18rem", color: "var(--ink-2)", lineHeight: 1.55
        }}>{sub}</p>
      </section>);

  }

  if (layout === "editorial") {
    return (
      <section style={{
        padding: "clamp(56px, 9vh, 110px) var(--pad-x) var(--section-y)",
        display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.7fr)",
        gap: "clamp(28px, 5vw, 80px)", alignItems: "start"
      }} className="hero-editorial">
        <div style={{ borderTop: "1.5px solid var(--ink)", paddingTop: "16px" }}>
          <Mono style={{ display: "block", color: "var(--ink)" }}>Index — 2026</Mono>
          <Mono style={{ display: "block", marginTop: "10px", lineHeight: 1.9 }}>
            01&nbsp;&nbsp;Projects<br />02&nbsp;&nbsp;Photos<br />03&nbsp;&nbsp;About
          </Mono>
        </div>
        <div>
          <h1 style={{
            margin: 0, fontFamily: "var(--font-display)", fontWeight: 600,
            fontSize: "var(--hero-size)", lineHeight: 1.02,
            letterSpacing: "-0.025em", textWrap: "balance"
          }}>{statement}</h1>
          <p style={{
            margin: "clamp(22px,3vw,38px) 0 0", maxWidth: "50ch",
            fontSize: "1.12rem", color: "var(--ink-2)"
          }}>{sub}</p>
        </div>
      </section>);

  }

  /* minimal (default) — the big stacked landing */
  return <LandingHero setView={setView} />;
}

function useFitWidthText(contentRef, containerRef, { minPx = 20, maxPxCap = 160, fillRatio = 0.98, viewportBottomPad = 0, widthPerPx = 5.5, maxVhRatio = 0, edgePad = 4, fineStep = 0 } = {}) {
  useEffect(() => {
    const content = contentRef.current;
    const box = containerRef.current;
    if (!content || !box) return;

    const fit = () => {
      const limit = box.clientWidth * fillRatio - edgePad;
      if (limit < 8) return;

      const measuredWidth = () => Math.ceil(content.getBoundingClientRect().width);
      const viewportBottom = () =>
        (window.visualViewport?.height ?? window.innerHeight) - viewportBottomPad;
      let hi = Math.min(maxPxCap, Math.max(minPx, Math.floor(limit / widthPerPx)));
      /* optional height cap (mobile): font-size <= ratio * visible viewport height */
      if (maxVhRatio > 0) hi = Math.max(minPx, Math.min(hi, Math.floor(viewportBottom() * maxVhRatio)));
      let lo = minPx;
      let best = minPx;

      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        content.style.fontSize = `${mid}px`;
        if (measuredWidth() <= limit) {
          best = mid;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }

      content.style.fontSize = `${best}px`;
      while (best > minPx && measuredWidth() > limit) {
        best -= 1;
        content.style.fontSize = `${best}px`;
      }

      /* optional sub-pixel refinement so the text lands right on the edge (mobile) */
      if (fineStep > 0 && best < hi + 1) {
        let f = best;
        for (let n = 0; n < Math.ceil(1 / fineStep); n++) {
          content.style.fontSize = `${f + fineStep}px`;
          if (measuredWidth() <= limit) f += fineStep; else break;
        }
        best = f;
        content.style.fontSize = `${best}px`;
      }

      if (viewportBottomPad > 0) {
        while (best > minPx && content.getBoundingClientRect().bottom > viewportBottom()) {
          best -= 1;
          content.style.fontSize = `${best}px`;
        }
        while (best > minPx && measuredWidth() > limit) {
          best -= 1;
          content.style.fontSize = `${best}px`;
        }
      }
    };

    const scheduleFit = () => requestAnimationFrame(fit);
    const ro = new ResizeObserver(scheduleFit);
    ro.observe(box);
    window.addEventListener("resize", scheduleFit);
    window.visualViewport?.addEventListener("resize", scheduleFit);
    window.visualViewport?.addEventListener("scroll", scheduleFit);
    /* a fit that ran mid entrance/weight-wave (mobile) is re-done once the last letter settles */
    const onAnimEnd = (e) => { if (e.target === content.lastElementChild) scheduleFit(); };
    content.addEventListener("animationend", onAnimEnd);
    scheduleFit();
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) scheduleFit();
    });
    return () => {
      cancelled = true;
      ro.disconnect();
      content.removeEventListener("animationend", onAnimEnd);
      window.removeEventListener("resize", scheduleFit);
      window.visualViewport?.removeEventListener("resize", scheduleFit);
      window.visualViewport?.removeEventListener("scroll", scheduleFit);
      content.style.fontSize = "";
    };
  }, [contentRef, containerRef, minPx, maxPxCap, fillRatio, viewportBottomPad, widthPerPx, maxVhRatio, edgePad, fineStep]);
}

function HoverWeightName({ text, style, elRef }) {
  /* Touch equivalent of the hover weight: pressing or dragging a finger across the
     letters bolds each one it touches, then lets it relax (mirrors desktop :hover). */
  const isTouch = useIsTouch();
  const timersRef = useRef(new Map());
  useEffect(() => () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current.clear();
  }, []);
  const pressAt = (e) => {
    if (e.pointerType === "mouse") return;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const ch = hit && hit.closest && hit.closest(".name-display__char");
    if (!ch) return;
    ch.classList.add("is-pressed");
    const timers = timersRef.current;
    clearTimeout(timers.get(ch));
    timers.set(ch, setTimeout(() => {
      ch.classList.remove("is-pressed");
      timers.delete(ch);
    }, 520));
  };
  const touchProps = isTouch ? { onPointerDown: pressAt, onPointerMove: pressAt } : null;
  let charIndex = 0;
  return (
    <div
      ref={elRef}
      className="name-display"
      aria-label={text}
      style={style}
      {...touchProps}>
      {text.split("").map((char, i) =>
      char === " " ?
      <span key={i} className="name-display__space" aria-hidden="true">
            &nbsp;
          </span> :

      <span key={i} className="name-display__char" aria-hidden="true" style={{ "--i": charIndex++ }}>
            {char}
          </span>

      )}
    </div>);

}

function BigLink({ label, onClick, cursor }) {
  return (
    <button
      type="button"
      className="big-link"
      onClick={onClick}
      style={{
        display: "inline-block", width: "fit-content", maxWidth: "100%",
        cursor: cursor || "pointer", margin: 0, padding: 0,
        background: "none", border: "none", textAlign: "left",
        fontFamily: "var(--font-display)", fontWeight: 700,
        fontSize: "clamp(2.4rem, 6.2vw, 6rem)", lineHeight: 1.0,
        letterSpacing: "-0.03em", textTransform: "uppercase"
      }}>
      {label}
    </button>);

}

/* ============================================================
   MINI LINE GRAPH  — self-drawing chart line for the landing hero
   Fills its container; path is generated from measured dimensions.
   ============================================================ */
function MiniLineGraph({ onGameStart }) {
  const svgRef  = useRef(null);
  const pathRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const interactive = typeof onGameStart === "function";

  useEffect(() => {
    const svg  = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;

    let currentAnim = null;

    const setup = () => {
      const { width: W, height: H } = svg.getBoundingClientRect();
      if (W < 10 || H < 10) return;

      /* smooth spline — traced from reference chart (irregular peaks/valleys) */
      const px = (x, y) => `${(x * W).toFixed(1)},${(y * H).toFixed(1)}`;
      const pts = [
        [0.00, 0.64],  /* start — mid height */
        [0.11, 0.52],  /* small rounded hump */
        [0.26, 0.94],  /* deep drop */
        [0.33, 0.40],  /* sharp rise */
        [0.41, 0.73],  /* shallow dip */
        [0.56, 0.16],  /* tall broad peak */
        [0.63, 0.87],  /* sharp deep drop */
        [0.70, 0.28],  /* medium-high peak */
        [0.78, 0.56],  /* mid dip */
        [0.85, 0.07],  /* highest sharp peak */
        [0.93, 0.70],  /* descent */
        [1.00, 0.89]   /* end — low */
      ];
      let d = `M ${px(pts[0][0], pts[0][1])}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(i - 1, 0)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(i + 2, pts.length - 1)];
        const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
        const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
        const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
        const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C ${px(cp1x, cp1y)} ${px(cp2x, cp2y)} ${px(p2[0], p2[1])}`;
      }

      path.setAttribute("d", d);

      const len = Math.ceil(path.getTotalLength());
      /* fixed visible segment (~9% of path) — gap hides the rest so only one “worm” shows */
      const seg = Math.max(6, Math.round(len * 0.095));
      path.style.strokeDasharray = `${seg} ${len - seg}`;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        path.style.strokeDashoffset = `${Math.round(len * 0.42)}`;
        return;
      }

      path.style.strokeDashoffset = "0";

      if (currentAnim) currentAnim.cancel();
      currentAnim = path.animate(
        [
          { strokeDashoffset: 0 },
          { strokeDashoffset: -len },
        ],
        { duration: 2000, easing: "linear", iterations: Infinity }
      );
    };

    /* wait one rAF so the flex layout has settled before measuring */
    const raf = requestAnimationFrame(setup);
    const ro  = new ResizeObserver(setup);
    ro.observe(svg);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (currentAnim) currentAnim.cancel();
    };
  }, []);

  const svg = (
    <svg
      ref={svgRef}
      width="100%" height="100%"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <path
        ref={pathRef}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (!interactive) return svg;

  return (
    <div
      className="mini-line-graph"
      role="button"
      tabIndex={0}
      aria-label="Play a hidden bike game"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onGameStart}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onGameStart(); }
      }}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        cursor: hovered ? "pointer" : "default"
      }}
    >
      {svg}
      <span
        className="mini-line-graph__emoji"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "clamp(1.3rem, 3vw, 2.2rem)",
          pointerEvents: "none",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0.6)",
          transition: "opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)"
        }}
      >
        {"\uD83C\uDFAE"}
      </span>
    </div>
  );
}

/* ============================================================
   BIKE GAME  — hidden Easter egg launched from the landing line.
   Zooms into the orange graph line, which becomes a ridable hill.
   ============================================================ */
function BikeGameOverlay({ phase, originRect, onClose }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setExpanded(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const vw = typeof window !== "undefined" ? window.innerWidth : 0;
  const vh = typeof window !== "undefined" ? window.innerHeight : 0;
  let collapsedClip = "inset(0px round 0px)";
  if (originRect) {
    const top = Math.max(0, originRect.top);
    const right = Math.max(0, vw - originRect.right);
    const bottom = Math.max(0, vh - originRect.bottom);
    const left = Math.max(0, originRect.left);
    collapsedClip = `inset(${top}px ${right}px ${bottom}px ${left}px round 6px)`;
  }

  return (
    <div
      className="bike-game-overlay"
      style={{ clipPath: expanded ? "inset(0px round 0px)" : collapsedClip }}
    >
      <BikeGame running={phase === "playing"} onClose={onClose} />
    </div>
  );
}

const BIKE_CFG = {
  ACCEL: 0.22,
  AUTO_ACCEL: 0.14,   /* gentle self-acceleration toward cruise speed */
  BRAKE: 0.4,
  FRICTION: 0.992,
  GRAVITY: 0.55,
  SLOPE_ACC: 0.55,
  BASE_BOOST: 1.4,    /* +40% base speed */
  SPEED_RAMP: 0.0005, /* speed scale gained per frame-unit (gradual) */
  MAX_SCALE: 1.9,     /* cap on the gradual speed-up */
  CRASH_ANGLE: 0.95,  /* landing mismatch (rad) */
  FLIP_ANGLE: 1.7,    /* full tumble (rad) */
  CACTUS_COLOR: "#2f7d52"
};

function BikeGame({ running, onClose }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try { return Number(sessionStorage.getItem("bikeGameBest") || 0); }
    catch (e) { return 0; }
  });

  const stateRef = useRef(null);
  const inputRef = useRef({ gas: false, brake: false });
  const gameOverRef = useRef(false);
  const runningRef = useRef(running);
  runningRef.current = running;

  const buildState = useCallback((W, H) => {
    const step = Math.max(170, W * 0.5);
    const center = H * 0.6;
    const minY = H * 0.42;
    const maxY = H * 0.82;
    const pts = [];
    /* two flat lead-in points so the start is calm */
    pts.push({ x: -step, y: center });
    pts.push({ x: 0, y: center });
    let y = center;
    for (let i = 1; i <= 6; i++) {
      y += (Math.random() - 0.5) * H * 0.34;
      y = Math.min(maxY, Math.max(minY, y));
      pts.push({ x: i * step, y });
    }
    const baseMaxV = Math.min(13, W * 0.011) * BIKE_CFG.BASE_BOOST;
    return {
      pts, step, center, minY, maxY, W, H,
      x: 0, y: center, vx: baseMaxV * 0.55, vy: 0,
      angle: 0, onGround: true,
      baseMaxV,
      maxV: baseMaxV,
      speedScale: 1,
      elapsed: 0,
      bikeScreenX: W * 0.32,
      R: Math.max(11, H * 0.024),
      cacti: [],
      nextCactusX: W * 1.4,
      lastScore: 0
    };
  }, []);

  const ensureTerrain = useCallback((uptoWorldX) => {
    const s = stateRef.current;
    if (!s) return;
    let last = s.pts[s.pts.length - 1];
    while (last.x < uptoWorldX) {
      let y = last.y + (Math.random() - 0.5) * s.H * 0.36;
      y = Math.min(s.maxY, Math.max(s.minY, y));
      s.pts.push({ x: last.x + s.step, y });
      last = s.pts[s.pts.length - 1];
    }
    /* sprinkle cactus obstacles on the ground ahead */
    while (s.nextCactusX < uptoWorldX) {
      const sizeF = 0.85 + Math.random() * 0.95;
      s.cacti.push({
        x: s.nextCactusX,
        w: s.R * 0.9 * sizeF,
        h: s.R * 2.6 * sizeF
      });
      s.nextCactusX += 340 + Math.random() * 620;
    }
  }, []);

  const catmull = (p0, p1, p2, p3, t) => {
    const t2 = t * t, t3 = t2 * t;
    return 0.5 * ((2 * p1) +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
  };

  const terrainYAt = useCallback((worldX) => {
    const s = stateRef.current;
    if (!s) return 0;
    const pts = s.pts;
    /* locate segment (uniform spacing => direct index) */
    let i = Math.floor((worldX - pts[0].x) / s.step) + 0;
    i = Math.max(1, Math.min(pts.length - 3, i));
    const p1 = pts[i], p2 = pts[i + 1];
    const p0 = pts[i - 1], p3 = pts[i + 2] || p2;
    const span = p2.x - p1.x || 1;
    const t = Math.max(0, Math.min(1, (worldX - p1.x) / span));
    return catmull(p0.y, p1.y, p2.y, p3.y, t);
  }, []);

  const slopeAngleAt = useCallback((worldX) => {
    const d = 8;
    return Math.atan2(terrainYAt(worldX + d) - terrainYAt(worldX - d), 2 * d);
  }, [terrainYAt]);

  const angDiff = (a, b) => {
    let d = a - b;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    return d;
  };

  const startCrash = useCallback(() => {
    if (gameOverRef.current) return;
    gameOverRef.current = true;
    setGameOver(true);
    const s = stateRef.current;
    const finalScore = s ? Math.floor(s.x / 50) : 0;
    setBest((prev) => {
      const next = Math.max(prev, finalScore);
      try { sessionStorage.setItem("bikeGameBest", String(next)); } catch (e) {}
      return next;
    });
  }, []);

  const resetGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = canvas.clientWidth || window.innerWidth;
    const H = canvas.clientHeight || window.innerHeight;
    stateRef.current = buildState(W, H);
    gameOverRef.current = false;
    setGameOver(false);
    setScore(0);
  }, [buildState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cs = getComputedStyle(document.documentElement);
    const accent = (cs.getPropertyValue("--accent") || "#F59425").trim();
    const ink = (cs.getPropertyValue("--ink") || "#000").trim();
    const bg = (cs.getPropertyValue("--bg") || "#faf9f7").trim();

    const hexToRgb = (hex) => {
      const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
      return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [245, 148, 37];
    };
    const [ar, ag, ab] = hexToRgb(accent);
    /* deterministic float hash for stable parallax mountains */
    const frand = (n) => {
      const v = Math.sin(n * 127.1) * 43758.5453;
      return v - Math.floor(v);
    };
    /* 3 parallax mountain layers: [parallax, horizon ratio, amplitude ratio, spacing, alpha] */
    const MOUNTAIN_LAYERS = [
      { par: 0.12, horizon: 0.50, amp: 0.30, spacing: 150, alpha: 0.10, seed: 11.3 },
      { par: 0.26, horizon: 0.56, amp: 0.34, spacing: 200, alpha: 0.16, seed: 41.7 },
      { par: 0.44, horizon: 0.62, amp: 0.40, spacing: 270, alpha: 0.24, seed: 73.1 }
    ];

    const fitCanvas = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = window.innerWidth, H = window.innerHeight;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stateRef.current) {
        stateRef.current.W = W;
        stateRef.current.H = H;
        stateRef.current.bikeScreenX = W * 0.32;
        stateRef.current.baseMaxV = Math.min(13, W * 0.011) * BIKE_CFG.BASE_BOOST;
      }
    };
    fitCanvas();
    resetGame();
    window.addEventListener("resize", fitCanvas);

    const hash = (k) => {
      let h = (k * 2654435761) >>> 0;
      return h / 4294967295;
    };

    const drawTuft = (sx, sy) => {
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy); ctx.lineTo(sx - 3, sy - 8);
      ctx.moveTo(sx, sy); ctx.lineTo(sx, sy - 11);
      ctx.moveTo(sx, sy); ctx.lineTo(sx + 3, sy - 8);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const drawMountains = (camX, W, H) => {
      MOUNTAIN_LAYERS.forEach((L) => {
        const off = camX * L.par;
        const horizonY = H * L.horizon;
        const amp = H * L.amp;
        const k0 = Math.floor(off / L.spacing) - 1;
        const k1 = Math.floor((off + W) / L.spacing) + 1;
        ctx.beginPath();
        ctx.moveTo((k0 * L.spacing) - off, H);
        for (let k = k0; k <= k1; k++) {
          const sx = (k * L.spacing) - off;
          const peakY = horizonY - (0.4 + 0.6 * frand(k + L.seed)) * amp;
          const midX = sx + L.spacing / 2;
          const valleyY = horizonY - (0.05 + 0.22 * frand(k * 1.7 + L.seed)) * amp;
          ctx.lineTo(sx, peakY);
          ctx.lineTo(midX, valleyY);
        }
        ctx.lineTo((k1 * L.spacing) - off, H);
        ctx.closePath();
        ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${L.alpha})`;
        ctx.fill();
      });
    };

    const drawCactus = (c, camX) => {
      const sx = c.x - camX;
      const gY = terrainYAt(c.x);
      const w = c.w, h = c.h;
      ctx.save();
      ctx.translate(sx, gY);
      ctx.strokeStyle = BIKE_CFG.CACTUS_COLOR;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -h);
      ctx.stroke();
      ctx.lineWidth = w * 0.72;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.5);
      ctx.lineTo(-w * 1.15, -h * 0.5);
      ctx.lineTo(-w * 1.15, -h * 0.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.64);
      ctx.lineTo(w * 1.15, -h * 0.64);
      ctx.lineTo(w * 1.15, -h * 0.95);
      ctx.stroke();
      ctx.restore();
    };

    const update = (dt) => {
      const s = stateRef.current;
      const inp = inputRef.current;

      /* gradual speed-up over time */
      s.elapsed += dt;
      s.speedScale = Math.min(BIKE_CFG.MAX_SCALE, 1 + s.elapsed * BIKE_CFG.SPEED_RAMP);
      s.maxV = s.baseMaxV * s.speedScale;
      const cruiseV = s.maxV * 0.7;

      if (s.vx < cruiseV) s.vx += BIKE_CFG.AUTO_ACCEL * dt;
      if (inp.gas) s.vx += BIKE_CFG.ACCEL * dt;
      if (inp.brake) s.vx -= BIKE_CFG.BRAKE * dt;
      s.vx *= Math.pow(BIKE_CFG.FRICTION, dt);
      s.vx = Math.max(0, Math.min(s.maxV, s.vx));
      s.vy += BIKE_CFG.GRAVITY * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      ensureTerrain(s.x + s.W * 2);

      /* cactus collision — any contact ends the run */
      while (s.cacti.length && s.cacti[0].x < s.x - s.W) s.cacti.shift();
      const bikeHalfW = s.R * 2.4;
      for (let ci = 0; ci < s.cacti.length; ci++) {
        const c = s.cacti[ci];
        if (c.x + c.w * 1.15 < s.x - bikeHalfW) continue;
        if (c.x - c.w * 1.15 > s.x + bikeHalfW) break;
        const cactusTop = terrainYAt(c.x) - c.h;
        if (s.y > cactusTop) { startCrash(); return; }
      }

      const ground = terrainYAt(s.x);
      const tAngle = slopeAngleAt(s.x);
      if (s.y >= ground) {
        if (!s.onGround) {
          if (Math.abs(angDiff(s.angle, tAngle)) > BIKE_CFG.CRASH_ANGLE) {
            startCrash();
            return;
          }
        }
        s.y = ground;
        s.vy = 0;
        s.onGround = true;
        s.vx += Math.sin(tAngle) * BIKE_CFG.SLOPE_ACC * dt;
        s.vx = Math.max(0, Math.min(s.maxV, s.vx));
        s.angle += angDiff(tAngle, s.angle) * Math.min(1, 0.4 * dt);
      } else {
        s.onGround = false;
        const target = Math.atan2(s.vy, Math.max(s.vx, 0.001));
        s.angle += angDiff(target, s.angle) * Math.min(1, 0.08 * dt);
      }
      if (Math.abs(s.angle) > BIKE_CFG.FLIP_ANGLE) {
        startCrash();
        return;
      }
    };

    const drawBike = (s) => {
      const R = s.R;
      const base = R * 2.7;
      ctx.save();
      ctx.translate(s.bikeScreenX, s.y);
      ctx.rotate(s.angle);
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const lw = Math.max(2, R * 0.28);

      /* wheels */
      ctx.lineWidth = lw;
      [-base / 2, base / 2].forEach((wx) => {
        ctx.beginPath();
        ctx.arc(wx, -R, R, 0, Math.PI * 2);
        ctx.stroke();
      });

      /* frame */
      ctx.beginPath();
      ctx.moveTo(-base / 2, -R);
      ctx.lineTo(0, -R * 1.9);
      ctx.lineTo(base / 2, -R);
      ctx.moveTo(0, -R * 1.9);
      ctx.lineTo(base * 0.28, -R * 2.0);
      ctx.stroke();

      /* rider — wedge body + head */
      ctx.beginPath();
      ctx.moveTo(-R * 0.2, -R * 1.95);
      ctx.lineTo(R * 0.5, -R * 3.0);
      ctx.lineTo(R * 0.95, -R * 2.0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(R * 0.55, -R * 3.35, R * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      const s = stateRef.current;
      if (!s) return;
      const W = s.W, H = s.H;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const camX = s.x - s.bikeScreenX;
      ensureTerrain(camX + W * 1.5);

      /* parallax mountain range behind everything */
      drawMountains(camX, W, H);

      /* terrain fill + line */
      const SAMPLE = 6;
      ctx.beginPath();
      ctx.moveTo(0, terrainYAt(camX));
      for (let sx = 0; sx <= W; sx += SAMPLE) {
        ctx.lineTo(sx, terrainYAt(camX + sx));
      }
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.16;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.moveTo(0, terrainYAt(camX));
      for (let sx = 0; sx <= W; sx += SAMPLE) {
        ctx.lineTo(sx, terrainYAt(camX + sx));
      }
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      /* sparse tufts */
      const k0 = Math.floor(camX / 150);
      const k1 = Math.floor((camX + W) / 150);
      for (let k = k0; k <= k1; k++) {
        if (hash(k) > 0.62) {
          const wx = k * 150 + 40;
          drawTuft(wx - camX, terrainYAt(wx));
        }
      }

      /* cactus obstacles sitting on the ground */
      for (let ci = 0; ci < s.cacti.length; ci++) {
        const c = s.cacti[ci];
        const sx = c.x - camX;
        if (sx < -40 || sx > W + 40) continue;
        drawCactus(c, camX);
      }

      drawBike(s);
    };

    let last = performance.now();
    let raf;
    const tick = (now) => {
      let dt = (now - last) / 16.667;
      last = now;
      if (dt > 2.5) dt = 2.5;
      if (runningRef.current && !gameOverRef.current && stateRef.current) {
        update(dt);
        const s = stateRef.current;
        if (s) {
          const sc = Math.floor(s.x / 50);
          if (sc !== s.lastScore) { s.lastScore = sc; setScore(sc); }
        }
      }
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onKeyDown = (e) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowRight" || e.key === " " || e.code === "Space") {
        inputRef.current.gas = true; e.preventDefault();
      }
      if (e.key === "ArrowLeft") { inputRef.current.brake = true; e.preventDefault(); }
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.code === "Space") inputRef.current.gas = false;
      if (e.key === "ArrowLeft") inputRef.current.brake = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fitCanvas);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [resetGame, ensureTerrain, terrainYAt, slopeAngleAt, startCrash, onClose]);

  const press = (key, val) => () => { inputRef.current[key] = val; };

  return (
    <div ref={wrapRef} className="bike-game">
      <canvas ref={canvasRef} className="bike-game__canvas" />

      <div className="bike-game__hud">
        <span className="bike-game__score">{score}<small> m</small></span>
        <span className="bike-game__best">best {best} m</span>
      </div>

      <button className="bike-game__exit-btn" onClick={onClose} aria-label="Exit game">
        &times;
      </button>

      {!gameOver &&
        <div className="bike-game__controls">
          <button
            className="bike-game__ctrl bike-game__ctrl--brake"
            onPointerDown={press("brake", true)}
            onPointerUp={press("brake", false)}
            onPointerLeave={press("brake", false)}
            aria-label="Brake"
          >BRAKE</button>
          <button
            className="bike-game__ctrl bike-game__ctrl--gas"
            onPointerDown={press("gas", true)}
            onPointerUp={press("gas", false)}
            onPointerLeave={press("gas", false)}
            aria-label="Accelerate"
          >GAS</button>
        </div>}

      {!gameOver && running &&
        <p className="bike-game__hint">Hold <b>GAS</b> / <b>&rarr;</b> to ride &middot; <b>&larr;</b> to brake &middot; <b>Esc</b> to exit</p>}

      {gameOver &&
        <div className="bike-game__over">
          <p className="bike-game__over-title">GAME OVER</p>
          <p className="bike-game__over-score">{score} m</p>
          <p className="bike-game__over-best">best {best} m</p>
          <div className="bike-game__over-actions">
            <button className="bike-game__btn bike-game__btn--primary" onClick={resetGame}>Play again</button>
            <button className="bike-game__btn" onClick={onClose}>Exit</button>
          </div>
        </div>}
    </div>
  );
}

/* ============================================================
   LANDING BACKGROUND — reactive dot grid
   A faint grid of dots behind the landing hero. Near the cursor the dots move
   away, grow and turn the accent colour; a click/tap sends a ripple. Dots
   "breathe" very slightly. Batched into a few fills per frame (~0.5 ms), paused
   while the hero is off screen or the tab is hidden; static under reduced motion.
   ============================================================ */
function DotGridBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas && canvas.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPACING = 24, RADIUS = 150, TAU = Math.PI * 2;
    const BREATHE_LEVELS = 4, ACCENT_LEVELS = 6;
    let W = 0, H = 0, raf = 0, visible = true, frameCount = 0;
    let accent = [245, 148, 37];
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999, inside: false };
    const ripples = [];

    const readAccent = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      const m = /^#?([0-9a-f]{6})$/i.exec(v);
      if (m) { const n = parseInt(m[1], 16); accent = [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      const now = performance.now();
      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > 1600) ripples.splice(i, 1);
      const base = Array.from({ length: BREATHE_LEVELS }, () => new Path2D());
      const hot = Array.from({ length: ACCENT_LEVELS }, () => new Path2D());
      const mx = mouse.sx, my = mouse.sy;
      for (let y = SPACING / 2; y < H + SPACING; y += SPACING) {
        for (let x = SPACING / 2; x < W + SPACING; x += SPACING) {
          const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
          let px = x, py = y, k = 0;
          if (d < RADIUS) { k = (1 - d / RADIUS) ** 2; const f = k * 16 / (d || 1); px += dx * f; py += dy * f; }
          for (const c of ripples) {
            const age = (now - c.t) / 1000, ring = age * 520;
            const cdx = x - c.x, cdy = y - c.y, cd = Math.hypot(cdx, cdy);
            const w = Math.exp(-((cd - ring) ** 2) / 1800) * (1 - age / 1.6);
            if (w > 0.01) { px += cdx / (cd || 1) * w * 10; py += cdy / (cd || 1) * w * 10; k = Math.max(k, w * 0.9); }
          }
          const r = 1 + k * 1.6;
          let path;
          if (k > 0.02) path = hot[Math.min(ACCENT_LEVELS - 1, Math.floor(k * ACCENT_LEVELS))];
          else {
            const breathe = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.0006 + x * 0.01 + y * 0.013);
            path = base[Math.min(BREATHE_LEVELS - 1, Math.floor(breathe * BREATHE_LEVELS))];
          }
          path.moveTo(px + r, py);
          path.arc(px, py, r, 0, TAU);
        }
      }
      for (let i = 0; i < BREATHE_LEVELS; i++) {
        ctx.fillStyle = `rgba(0,0,0,${0.13 + 0.05 * (i + 0.5) / BREATHE_LEVELS})`;
        ctx.fill(base[i]);
      }
      const [r0, g0, b0] = accent;
      for (let i = 0; i < ACCENT_LEVELS; i++) {
        ctx.fillStyle = `rgba(${r0},${g0},${b0},${0.25 + 0.75 * (i + 0.5) / ACCENT_LEVELS})`;
        ctx.fill(hot[i]);
      }
    };

    const tick = (t) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (mouse.inside) { mouse.sx += (mouse.x - mouse.sx) * 0.18; mouse.sy += (mouse.y - mouse.sy) * 0.18; }
      else { mouse.sx = mouse.sy = -9999; }
      if ((frameCount++ & 63) === 0) readAccent();
      draw(t);
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!reduce && !raf && visible && !document.hidden) raf = requestAnimationFrame(tick); };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readAccent();
      draw(performance.now());
    };

    const localPoint = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
    };
    const onMove = (e) => {
      const p = localPoint(e);
      if (p.inside && !mouse.inside) { mouse.sx = p.x; mouse.sy = p.y; }
      mouse.x = p.x; mouse.y = p.y; mouse.inside = p.inside && e.pointerType !== "touch";
    };
    const onDown = (e) => {
      const p = localPoint(e);
      if (!p.inside) return;
      ripples.push({ x: p.x, y: p.y, t: performance.now() });
      start();
    };
    const onOut = (e) => { if (!e.relatedTarget) mouse.inside = false; };
    const onVisibility = () => start();

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    io.observe(host);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("mouseout", onOut);
    document.addEventListener("visibilitychange", onVisibility);
    start();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return <canvas ref={canvasRef} className="landing-dotgrid" aria-hidden="true" />;
}

function LandingHero({ setView }) {
  const shellRef = useRef(null);
  const nameRef = useRef(null);
  const graphRef = useRef(null);
  const [gamePhase, setGamePhase] = useState("idle"); /* idle | zooming | playing */
  const [graphRect, setGraphRect] = useState(null);
  const nameFitRef = useRef(null);
  const isMobile = useIsMobile();
  const isTouch = useIsTouch();
  /* portrait phones/tablets: the name stacks on two lines (FRANCO / GALLUZZO), poster-style */
  const nameStacked = useMediaQuery("(max-width: 1023px) and (orientation: portrait)");
  useFitWidthText(nameRef, isMobile ? nameFitRef : shellRef, isMobile ? {
    minPx: 24,
    maxPxCap: 220,
    fillRatio: 1,
    /* the name is in flow at the bottom of the 100svh hero, so cap it by height instead of
       measuring its bottom (which the view-fade translate would skew) */
    viewportBottomPad: 0,
    widthPerPx: nameStacked ? 3.4 : 5.5,
    maxVhRatio: nameStacked ? 0.14 : 0.3,
    /* land within ~2px of the gutter; the wave/press bold is width-compensated in CSS */
    edgePad: 1,
    fineStep: 0.125
  } : {
    minPx: 24,
    maxPxCap: 160,
    fillRatio: 0.92,
    viewportBottomPad: 16
  });

  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) window.scrollTo({ top: el.offsetTop - 20, behavior: "smooth" });
  };

  const startGame = () => {
    if (gamePhase !== "idle") return;
    const el = graphRef.current;
    setGraphRect(el ? el.getBoundingClientRect() : null);
    setGamePhase("zooming");
    window.setTimeout(() => setGamePhase("playing"), 550);
  };

  const closeGame = () => {
    setGamePhase("idle");
    setGraphRect(null);
  };
  return (
    <section className={"landing-hero" + (nameStacked ? " landing-hero--stacked" : "")} style={{
      height: "100svh",
      minHeight: "100svh",
      display: "flex", flexDirection: "column",
      position: "relative", overflow: "hidden"
    }}>
      <DotGridBackground />
      {!isTouch && <NavCursor />}
      <div ref={shellRef} className="landing-hero__shell">
        <div className="landing-hero__inner">
        <div className="landing-top" style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)",
          columnGap: "var(--landing-menu-text-gap)",
          rowGap: "clamp(2px, 0.4vw, 8px)",
          alignItems: "stretch",
          width: "100%",
          minWidth: 0
        }}>
          <div
            className="landing-top__nav"
            style={{
              gridColumn: 1,
              gridRow: "1 / 4",
              display: "flex",
              flexDirection: "column",
              gap: "clamp(2px, 0.4vw, 8px)",
              alignSelf: "end"
            }}>
            <div className="landing-top__projects">
              <BigLink label="Projects" onClick={scrollToWork} />
            </div>
            <div className="landing-top__photos">
              <BigLink label="Photos" onClick={() => setView("Photography")} />
            </div>
            <div className="landing-top__about">
              <BigLink label="About" onClick={() => setView("About")} />
            </div>
          </div>

          <div className="landing-top__side" style={{
            gridColumn: 2,
            gridRow: "1 / 4",
            display: "flex",
            flexDirection: "column",
            gap: "var(--landing-graph-text-gap)",
            alignSelf: "start",
            minWidth: 0
          }}>
            {/* the line graph is desktop-only: the mobile landing is type-only */}
            {!isMobile &&
            <div ref={graphRef} className="landing-top__graph" style={{ minHeight: 0 }}>
              <MiniLineGraph />
            </div>
            }

            <p className="landing-top__tagline-headline" style={{
              margin: 0,
              maxWidth: "34ch",
              ...LANDING_TAGLINE,
              fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)", lineHeight: 1.3, letterSpacing: "-0.01em"
            }}>
              Data Analytics, UX &amp;<br />
              <span style={{ color: "var(--accent)" }}>AI enthusiast.</span>
            </p>

            <p className="landing-top__tagline-body" style={{
              margin: 0, maxWidth: "34ch",
              ...LANDING_TAGLINE,
              fontSize: "clamp(1.25rem, 2vw, 1.65rem)"
            }}>
              I like to create digital things that have value to people.
            </p>
          </div>
        </div>

        <div ref={nameFitRef} className="landing-hero__name-fit">
          <HoverWeightName
            elRef={nameRef}
            text="Franco Galluzzo"
            style={{
              textTransform: "uppercase",
              lineHeight: 1,
              letterSpacing: "-0.045em", whiteSpace: "nowrap", textAlign: "center",
              padding: "0.06em 0 0.04em",
              userSelect: "none", color: "var(--accent)",
              fontSize: "clamp(2.85rem, 14.5vw, 10rem)"
            }} />
        </div>
        </div>
      </div>
      {gamePhase !== "idle" &&
        <BikeGameOverlay phase={gamePhase} originRect={graphRect} onClose={closeGame} />}
    </section>);

}

/* ============================================================
   PROJECTS
   ============================================================ */
/* Mobile (< 1024px) image swap: light WebP copies baked by scripts/bake-project-web.mjs
   (assets/<dir>/<name>.png -> assets/<dir>/web/<name>.webp). Desktop keeps the original files. */
const encodeAssetPath = (src) =>
src.split("/").map((part, i, arr) => i < arr.length - 1 ? part : encodeURIComponent(part)).join("/");
const projectWebSrc = (src) => {
  if (!src) return src;
  const cut = src.lastIndexOf("/");
  return `${src.slice(0, cut)}/web/${src.slice(cut + 1).replace(/\.[^.]+$/, "")}.webp`;
};

/* Mobile-only in-view reveal: adds .is-in to every .m-reveal inside rootRef once it scrolls into view.
   Styling lives in css/mobile-projects.css (scoped below 1024px). */
function useProjectReveal(rootRef, enabled, deps = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;
    const items = Array.from(root.querySelectorAll(".m-reveal:not(.is-in)"));
    if (!items.length) return;
    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled, ...deps]);
}

function LandingSectionHead({ title, kicker }) {
  return (
    <div style={{
      marginBottom: "var(--gap)",
      paddingBottom: "18px",
      borderBottom: "1px solid var(--line)"
    }}>
      <div className="landing-top" style={{
        display: "grid",
        gridTemplateColumns: "1.5fr 1fr",
        columnGap: "var(--landing-menu-text-gap)",
        alignItems: "baseline",
        width: "100%"
      }}>
        <h2 style={{
          margin: 0, gridColumn: 1, maxWidth: "34ch",
          ...LANDING_TAGLINE,
          fontSize: "clamp(1.25rem, 2vw, 1.65rem)"
        }}>{title}</h2>
        <Mono style={{ gridColumn: 2, textAlign: "right", justifySelf: "stretch" }}>{kicker}</Mono>
      </div>
    </div>);

}

function SectionHead({ kicker, title }) {
  return (
    <div style={{
      display: "flex", alignItems: "baseline", justifyContent: "space-between",
      gap: "20px", marginBottom: "var(--gap)",
      paddingBottom: "18px", borderBottom: "1px solid var(--line)"
    }}>
      <h2 style={{
        margin: 0, fontFamily: "var(--font-display)", fontWeight: 600,
        fontSize: "clamp(1.3rem, 2.4vw, 1.8rem)", letterSpacing: "-0.01em"
      }}>{title}</h2>
      <Mono>{kicker}</Mono>
    </div>);

}

function ProjectMetaBadge({ children, variant = "solid" }) {
  const outline = variant === "outline";
  return (
    <span style={{
      display: "inline-block",
      padding: outline ? "6px 14px" : "7px 13px",
      borderRadius: outline ? "999px" : "6px",
      background: outline ? "transparent" : "#000",
      color: "#fff",
      border: outline ? "1px solid #fff" : "none",
      fontFamily: "var(--font-body)",
      fontSize: "0.78rem",
      fontWeight: 500,
      letterSpacing: "0.01em",
      lineHeight: 1,
      whiteSpace: "nowrap"
    }}>{children}</span>);

}

function ProjectCardLayout({ project, as = "h3", showBlurb = true, onOpen }) {
  const TitleTag = as;
  const [mediaHover, setMediaHover] = useState(false);
  const interactive = as !== "h1";
  const overlay = interactive;
  const detailBanner = as === "h1" && project.detailHero;

  const titleEl =
  <TitleTag style={{
    margin: 0,
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: as === "h1" ?
    "clamp(1.9rem, 3vw, 2.35rem)" :
    "clamp(1.75rem, 2.6vw, 2rem)",
    letterSpacing: "-0.02em",
    lineHeight: 1.08,
    color: overlay ? "#fff" : "var(--ink)"
  }}>
    {project.title}
  </TitleTag>;

  const badgesEl =
  <div className="project-card__badges" style={{
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    flexShrink: 0
  }}>
    {project.year && <ProjectMetaBadge variant={overlay ? "outline" : "solid"}>{project.year}</ProjectMetaBadge>}
    {project.topic && <ProjectMetaBadge variant={overlay ? "outline" : "solid"}>{project.topic}</ProjectMetaBadge>}
  </div>;

  return (
    <div
      className={detailBanner ? "project-card-layout project-card-layout--detail-banner" : "project-card-layout"}
      style={{
        display: "flex",
        justifyContent: detailBanner ? "stretch" : "flex-end"
      }}>
      <div
        className={detailBanner ? "project-card__block project-card__block--detail-banner" : "project-card__block"}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 0,
          width: detailBanner ? "100%" : "min(100%, var(--project-block-w))",
          maxWidth: detailBanner ? "100%" : "var(--project-block-w)",
          alignSelf: detailBanner ? "stretch" : "flex-end"
        }}>
        {!overlay &&
        <div className="project-card__head" style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "2px"
        }}>
          {titleEl}
          {badgesEl}
        </div>
        }
        <ProjectMedia
          project={project}
          heroSrc={detailBanner ? project.detailHero : undefined}
          banner={detailBanner}
          interactive={interactive}
          onHoverChange={setMediaHover}
          onOpen={onOpen}
          overlay={overlay ?
          <div className="project-media__overlay" style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "10px"
          }}>
            {titleEl}
            {badgesEl}
          </div> :
          null} />
        {showBlurb && as !== "h1" && (project.blurb || project.tagline) &&
        <p className="project-card__blurb" style={{
          margin: "10px 0 0",
          fontSize: "clamp(0.92rem, 1.4vw, 1rem)",
          lineHeight: 1.55,
          color: "var(--ink-2)"
        }}>{project.blurb || project.tagline}</p>
        }
      </div>
    </div>);

}

function ProjectMedia({ project, heroSrc, banner = false, interactive = false, onHoverChange, onOpen, overlay = null }) {
  const [failed, setFailed] = useState(false);
  const [webFailed, setWebFailed] = useState(false);
  const isMobile = useIsMobile();
  const src = heroSrc || project.hero2x || project.hero;
  const useWeb = isMobile && !webFailed && !!src;

  const wrapProps = interactive ? {
    role: "button",
    tabIndex: 0,
    "aria-label": `Open ${project.title}`,
    onClick: () => onOpen?.(),
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen?.();
      }
    },
    onMouseEnter: () => onHoverChange?.(true),
    onMouseLeave: () => onHoverChange?.(false),
    style: { cursor: "none" }
  } : {};

  const wrapStyle = {
    position: "relative",
    overflow: "hidden",
    borderRadius: "32px",
    ...wrapProps.style
  };

  const mediaStyle = banner ? {
    width: "100%",
    height: "auto",
    display: "block",
    borderRadius: "14px",
    background: "oklch(0.975 var(--tone-c) var(--tone-h))"
  } : {
    width: "100%",
    height: "var(--project-media-h)",
    display: "block",
    borderRadius: "14px",
    background: "oklch(0.93 var(--tone-c) var(--tone-h))"
  };

  const overlayEl = overlay &&
  <div
    className="project-media__overlay-wrap"
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "clamp(18px, 3vw, 28px)",
      background: "linear-gradient(to top, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 45%, transparent 100%)",
      pointerEvents: "none"
    }}>
    {overlay}
  </div>;

  if (src && !failed) {
    const srcSet = !banner && project.hero2x ?
    `${project.hero} 560w, ${project.hero2x} 1024w` :
    undefined;

    return (
      <div
        className={banner ? "project-media-wrap project-media-wrap--banner" : "project-media-wrap"}
        data-project={project.slug}
        {...wrapProps}
        style={wrapStyle}>
        <img
          src={useWeb ? encodeAssetPath(projectWebSrc(src)) : src.split("/").map((part, i, arr) => i < arr.length - 1 ? part : encodeURIComponent(part)).join("/")}
          srcSet={useWeb ? undefined : srcSet}
          sizes={useWeb ? undefined : banner ? "(max-width: 720px) 100vw, min(100vw, var(--maxw))" : "(max-width: 720px) 100vw, 560px"}
          alt=""
          decoding={useWeb ? "async" : undefined}
          onError={() => useWeb ? setWebFailed(true) : setFailed(true)}
          className={banner ? "project-media project-media--banner" : "project-media"}
          style={{
            ...mediaStyle,
            objectFit: banner ? "contain" : "cover",
            objectPosition: "center"
          }} />
        {overlayEl}
      </div>);

  }

  return (
    <div
      className="project-media-wrap"
      data-project={project.slug}
      {...wrapProps}
      style={wrapStyle}>
      <div
        className="project-placeholder"
        aria-hidden="true"
        style={{
          ...mediaStyle,
          border: "1px solid var(--line)"
        }} />
      {overlayEl}
    </div>);

}

function ProjectCard({ p, indexed, onOpen, cardRef, showBlurb = true, className = "" }) {
  return (
    <article
      ref={cardRef}
      className={className || undefined}
      style={{
        display: "grid",
        gap: "clamp(12px, 2vw, 16px)"
      }}>
      {indexed && <Mono style={{ display: "block" }}>{p.n}</Mono>}
      <ProjectCardLayout project={p} showBlurb={showBlurb} onOpen={() => onOpen(p.slug)} />
    </article>);

}

/* ============================================================
   Project detail — scroll story (sticky image, scrolling text)
   ============================================================ */
const PROJECT_STORY = {
  simul: [
  {
    img: "assets/Simul_Screenshots/Device-1.png",
    eyebrow: "Home",
    title: "Your routine and theirs, at a glance",
    body: "Simul opens on a single shared day. You and your partner each get your own section, and the habits you do together sit above both. A quick look tells you what is done, what is left, and who still has something to tick off."
  },
  {
    img: "assets/Simul_Screenshots/Device-2.png",
    eyebrow: "New habit · Weekly",
    title: "A routine that fits your week",
    body: "Pick exact days, or just say how many times a week you want to do it. Quick picks get you started in a tap, and a habit can be just yours or shared with your partner from the start."
  },
  {
    img: "assets/Simul_Screenshots/Device-3.png",
    eyebrow: "New habit · Shared",
    title: "Make it count for both of you",
    body: "Choose who a habit is for, set the days, and turn on proof of work. For shared habits, your partner is part of the loop from the first check-in."
  },
  {
    img: "assets/Simul_Screenshots/Device-4.png",
    eyebrow: "Proof",
    title: "Proof it happened, approved with a tap",
    body: "When a habit needs proof, you attach a photo as you complete it. Your partner sees it in a review sheet and either approves it or rejects it. Rejecting removes the completion, so you can try again."
  },
  {
    img: "assets/Simul_Screenshots/Device-5.png",
    eyebrow: "Achievements",
    title: "Celebrate every win",
    body: "Badges mark the moments that matter, from a first step to a perfect week. A few are secret, so there is always something left to find as you keep showing up."
  }
  ],
  fovere: [
  {
    img: "assets/Fovere_Screenshots/Device.png",
    eyebrow: "Home",
    title: "Built to stay out of your way",
    body: "Fovere is designed around one idea: logging a habit should take seconds, not willpower. A clear home screen, swipe-to-complete gestures, and a light visual language keep daily tracking simple, so you spend less time in the app and more time living the habits you care about."
  },
  {
    img: "assets/Fovere_Screenshots/Device-3.png",
    eyebrow: "Calendar · Weekly",
    title: "See how your week is really going",
    body: "The weekly calendar turns your day-to-day into something you can read at a glance. Bar charts show completion by day, with tooltips that spell out the numbers behind each bar: how much you finished, and what that means for your progress. No digging through menus to understand your week."
  },
  {
    img: "assets/Fovere_Screenshots/Device-2.png",
    eyebrow: "Calendar · Yearly",
    title: "Long-term progress, one view away",
    body: "Switch between months or the full year to see patterns that daily logging alone can\u2019t show. Color-coded days make strong stretches and rough patches obvious, so you can spot trends early and adjust before a habit quietly slips."
  },
  {
    img: "assets/Fovere_Screenshots/Device-1.png",
    eyebrow: "Analytics",
    title: "Insights for every habit",
    body: "Filter analytics by habit and compare trends over 7 days, 30 days, six months, or a year. See which routines are holding steady, which are improving, and which need attention, with clear charts and summaries so you know exactly where to focus next."
  }
  ],
  sportaz: [
  {
    img: "assets/Sportaz/edited-image-1780941151368.png",
    eyebrow: "Origin",
    title: "Two friends who wanted to build something",
    body: "I started Sportaz with a friend from school. We both loved football and wanted something that was ours. Nothing fancy at first. We just felt the experience around shirts did not match how much people actually cared about the game."
  },
  {
    img: "assets/Sportaz/image (1).png",
    eyebrow: "Mystery boxes",
    imageScale: 1.45,
    title: "A twist on buying a shirt",
    body: "Picking a jersey is usually straightforward. You already know what you want. We flipped that. Customers could order a mystery shirt and end up with a kit they never would have chosen on their own. The surprise was half the point."
  },
  {
    img: "assets/Sportaz/edited-image-1780940884682.png",
    eyebrow: "Growth",
    imageScale: 1.45,
    title: "Gifts, ads, and learning on the job",
    body: "The boxes caught on as gifts. If you were not sure what shirt someone would like, you could leave the choice to us. Once we started running ads on Meta, orders started coming in from provinces across the country. We were shipping mystery boxes out of Buenos Aires to places we had never expected, and that is where I first got my hands dirty figuring out what was actually working."
  }
  ]
};

function StoryStepCopy({ step, index, total }) {
  return (
    <div className="project-story__copy">
      <Mono style={{
        display: "block",
        color: "var(--accent)",
        marginBottom: "18px",
        textTransform: "none",
        letterSpacing: "0.04em"
      }}>
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {step.eyebrow}
      </Mono>
      <h2 style={{
        margin: "0 0 clamp(14px, 2vw, 20px)",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
        letterSpacing: "-0.02em",
        lineHeight: 1.12,
        color: "var(--ink)"
      }}>{step.title}</h2>
      <p style={{
        margin: 0,
        fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)",
        lineHeight: 1.6,
        color: "var(--ink-2)",
        maxWidth: "44ch"
      }}>{step.body}</p>
    </div>);

}

function StoryStepImage({ step, className = "" }) {
  return (
    <div className={`project-story__crop ${className}`.trim()}>
      <img
        src={step.img}
        alt={step.eyebrow}
        loading="lazy" />
    </div>);

}

function AlternatingScrollStory({ steps }) {
  return (
    <div className="project-story project-story--alternating">
      {steps.map((s, i) => {
        const flip = i % 2 === 1;
        const media = <StoryStepImage key="media" step={s} className="project-story__crop--inline" />;
        const copy = <StoryStepCopy key="copy" step={s} index={i} total={steps.length} />;
        return (
          <section
            key={i}
            className={`project-story__row${flip ? " project-story__row--flip" : ""}`}>
            {flip ? [copy, media] : [media, copy]}
          </section>);

      })}
    </div>);

}

function StickyScrollStory({ steps, imageVariant = "phone" }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);
  const isCutout = imageVariant === "cutout";

  useEffect(() => {
    const elements = stepRefs.current.filter(Boolean);
    if (!elements.length) return;

    const update = () => {
      const trigger = window.innerHeight * 0.5;
      let next = 0;
      elements.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= trigger) next = i;
      });
      setActive(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps]);

  return (
    <div className="fovere-story" style={{
      display: "grid",
      gridTemplateColumns: "minmax(0, 0.92fr) minmax(0, 1fr)",
      columnGap: "clamp(32px, 6vw, 96px)",
      alignItems: "start",
      maxWidth: "var(--maxw)",
      margin: "0 auto",
      padding: "0 var(--pad-x)"
    }}>
      <div className="fovere-story__sticky" style={{
        position: "sticky",
        top: 0,
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <div
          className={`fovere-story__phone${isCutout ? " fovere-story__phone--cutout" : ""}`}
          style={isCutout ? {
            position: "relative",
            width: "min(44vw, 500px)",
            height: "min(72vh, 540px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          } : {
            position: "relative",
            display: "flex",
            justifyContent: "center"
          }}>
          {steps.map((s, i) => {
            const imgScale = s.imageScale || 1;
            const activeScale = active === i ? imgScale : imgScale * 0.97;
            return (
          <img
            key={s.img}
            src={s.img.split("/").map((part, idx, arr) => idx < arr.length - 1 ? part : encodeURIComponent(part)).join("/")}
            alt={s.eyebrow}
            aria-hidden={active === i ? undefined : true}
            className={isCutout ? "fovere-story__cutout-img" : undefined}
            style={isCutout ? {
              position: "absolute",
              top: "50%",
              left: "50%",
              maxHeight: `${Math.round(100 * imgScale)}%`,
              maxWidth: `${Math.round(100 * imgScale)}%`,
              width: "auto",
              height: "auto",
              display: "block",
              objectFit: "contain",
              transform: `translate(-50%, -50%) scale(${activeScale / imgScale})`,
              opacity: active === i ? 1 : 0,
              transition: "opacity 0.55s ease, transform 0.55s ease",
              filter: "drop-shadow(0 28px 52px rgba(0,0,0,0.16))",
              pointerEvents: "none"
            } : {
              height: "min(78vh, 660px)",
              width: "auto",
              display: "block",
              position: i === 0 ? "relative" : "absolute",
              top: i === 0 ? "auto" : 0,
              left: i === 0 ? "auto" : "50%",
              transform: i === 0 ?
              active === i ? "scale(1)" : "scale(0.97)" :
              `translateX(-50%) ${active === i ? "scale(1)" : "scale(0.97)"}`,
              opacity: active === i ? 1 : 0,
              transition: "opacity 0.55s ease, transform 0.55s ease",
              filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.18))",
              pointerEvents: "none"
            }} />
            );
          })}
        </div>
      </div>

      <div className="fovere-story__steps">
        {steps.map((s, i) =>
        <div
          key={i}
          ref={(el) => stepRefs.current[i] = el}
          className="fovere-story__step"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            opacity: active === i ? 1 : 0.32,
            transition: "opacity 0.5s ease"
          }}>
          <img
            className={`fovere-story__step-img${isCutout ? " fovere-story__cutout-img" : ""}`}
            src={s.img.split("/").map((part, idx, arr) => idx < arr.length - 1 ? part : encodeURIComponent(part)).join("/")}
            alt={s.eyebrow}
            style={{
              display: "none",
              ...(isCutout && s.imageScale ? { maxHeight: `${Math.round(72 * s.imageScale)}vh` } : null)
            }} />
          <StoryStepCopy step={s} index={i} total={steps.length} />
        </div>
        )}
      </div>
    </div>);

}

/* Mobile/tablet story (< 1024px): stacked steps, each with its image and copy, revealed as they scroll in. */
function MobileScrollStory({ steps, imageVariant = "phone" }) {
  const rootRef = useRef(null);
  useProjectReveal(rootRef, true, [steps]);
  const total = String(steps.length).padStart(2, "0");
  return (
    <div ref={rootRef} className={`m-story m-story--${imageVariant}`}>
      {steps.map((s, i) =>
      <section key={i} className="m-story__step">
          <div className="m-story__media m-reveal">
            <img
            className="m-story__img"
            style={s.imageScale ? { "--m-img-scale": s.imageScale } : undefined}
            src={encodeAssetPath(projectWebSrc(s.img))}
            onError={(e) => {
              const orig = encodeAssetPath(s.img);
              if (!e.currentTarget.src.endsWith(orig)) e.currentTarget.src = orig;
            }}
            alt={s.eyebrow}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async" />
          </div>
          <div className="m-story__copy m-reveal">
            <span className="m-story__eyebrow">
              <span className="m-story__count">{String(i + 1).padStart(2, "0")}<span className="m-story__total"> / {total}</span></span>
              <span className="m-story__dot" aria-hidden="true" />
              {s.eyebrow}
            </span>
            <h2 className="m-story__title">{s.title}</h2>
            <p className="m-story__body">{s.body}</p>
          </div>
        </section>
      )}
    </div>);

}

function ProjectScrollStory({ steps, layout = "sticky", imageVariant = "phone" }) {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileScrollStory steps={steps} imageVariant={imageVariant} />;
  if (layout === "alternating") return <AlternatingScrollStory steps={steps} />;
  return <StickyScrollStory steps={steps} imageVariant={imageVariant} />;
}

function ProjectDetailView({ project, onBack }) {
  const storySteps = PROJECT_STORY[project.slug];
  const isMobile = useIsMobile();
  const detailRef = useRef(null);
  useProjectReveal(detailRef, isMobile, [project.slug]);

  const mobileBack = (where) => isMobile && onBack &&
  <div className={`m-detail-back m-detail-back--${where}`}>
      <button type="button" className="m-detail-back__btn" onClick={onBack}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>{where === "top" ? "All projects" : "Back to all projects"}</span>
      </button>
    </div>;

  if (project.detailHero && storySteps) {
    return (
      <main ref={detailRef} className="fovere-detail" style={{ padding: "12px 0 clamp(48px, 8vh, 88px)" }}>
        {mobileBack("top")}
        {project.detailHero &&
        <div
          className="fovere-detail__hero"
          style={{
            padding: "0 var(--pad-x)",
            maxWidth: "var(--maxw)",
            margin: "0 auto"
          }}>
          <ProjectMedia
            project={project}
            heroSrc={project.detailHero}
            banner />
        </div>
        }

        {(project.detailIntro || project.tagline) &&
        <div
          className={isMobile ? "fovere-detail__intro m-reveal" : "fovere-detail__intro"}
          style={{
            padding: "clamp(20px, 3vw, 32px) var(--pad-x) 0",
            maxWidth: "var(--maxw)",
            margin: "0 auto"
          }}>
          {project.tagline &&
          <p className="fovere-detail__tagline" style={{
            margin: "0 0 10px",
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.15rem, 2vw, 1.35rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            color: "var(--ink)",
            textAlign: "center"
          }}>{project.tagline}</p>
          }
          {project.detailIntro &&
          (Array.isArray(project.detailIntro) ? project.detailIntro : [project.detailIntro]).map((para, i) =>
          <p
            key={i}
            className="fovere-detail__blurb"
            style={{
              margin: i === 0 ? 0 : "14px 0 0",
              width: "100%",
              maxWidth: "none",
              fontSize: "clamp(1rem, 1.5vw, 1.12rem)",
              lineHeight: 1.6,
              color: "var(--ink-2)"
            }}>{para}</p>
          )
          }
        </div>
        }

        {project.promoVideo &&
        <div
          className={isMobile ? "project-promo m-reveal" : "project-promo"}
          style={{
            padding: "clamp(24px, 4vw, 48px) var(--pad-x) 0",
            maxWidth: "var(--maxw)",
            margin: "0 auto"
          }}>
          <video
            src={project.promoVideo}
            poster={project.promoPoster}
            controls
            playsInline
            preload="none"
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              aspectRatio: "16 / 9",
              borderRadius: 16,
              background: "#000"
            }} />
        </div>
        }

        <ProjectScrollStory
          steps={storySteps}
          layout={project.storyLayout}
          imageVariant={project.storyImageVariant} />

        {project.appStoreUrl &&
        <div className={isMobile ? "fovere-cta m-reveal" : "fovere-cta"}>
          {project.closing &&
          <p className="fovere-cta__line">{project.closing}</p>
          }
          <a
            href={project.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fovere-cta__btn">
            <span className="fovere-cta__icon-wrap" aria-hidden="true">
              <img
                className="fovere-cta__icon"
                src={project.icon}
                alt=""
                width={52}
                height={52} />
              <span className="fovere-cta__sheen" />
            </span>
            <span className="fovere-cta__text">
              <span className="fovere-cta__kicker">Download on the</span>
              <span className="fovere-cta__store">App Store</span>
            </span>
            <svg className="fovere-cta__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        }
        {mobileBack("bottom")}
      </main>);

  }

  return (
    <main style={{ padding: "var(--header-body-gap) 0 var(--section-y)" }}>
      <div style={{
        padding: "0 var(--pad-x)",
        maxWidth: "var(--maxw)",
        margin: "0 auto"
      }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            all: "unset", cursor: "pointer", display: "inline-flex",
            alignItems: "center", gap: "8px", marginBottom: "clamp(24px, 3vw, 36px)"
          }}>
          <Mono style={{ color: "var(--ink-2)" }}>&larr; Back to projects</Mono>
        </button>

        <div style={{ marginBottom: "clamp(32px, 4vw, 48px)" }}>
          <ProjectCardLayout project={project} as="h1" />
        </div>
      </div>

      <div style={{
        padding: "0 var(--pad-x)",
        maxWidth: "760px",
        margin: "0 auto"
      }}>
        {project.intro &&
        <p style={{
          margin: "0 0 clamp(20px, 3vw, 28px)",
          fontSize: "clamp(1.05rem, 2vw, 1.2rem)", lineHeight: 1.6, color: "var(--ink)"
        }}>{project.intro}</p>
        }

        {project.buildNote &&
        <p style={{
          margin: "0 0 clamp(32px, 4vw, 48px)",
          padding: "16px 18px",
          borderLeft: "3px solid var(--accent)",
          background: "oklch(0.975 var(--tone-c) var(--tone-h))",
          fontSize: "0.98rem", lineHeight: 1.55, color: "var(--ink-2)"
        }}>{project.buildNote}</p>
        }

        {project.sections?.map((section) =>
        <section key={section.title} style={{ marginBottom: "clamp(28px, 4vw, 40px)" }}>
          <h2 style={{
            margin: "0 0 10px", fontFamily: "var(--font-display)", fontWeight: 600,
            fontSize: "1.05rem", letterSpacing: "-0.01em"
          }}>{section.title}</h2>
          <p style={{ margin: 0, color: "var(--ink-2)", lineHeight: 1.65 }}>{section.body}</p>
        </section>
        )}

        {project.closing &&
        <p style={{
          margin: "clamp(32px, 4vw, 48px) 0 0",
          fontSize: "1.05rem", lineHeight: 1.55, color: "var(--ink)"
        }}>{project.closing}</p>
        }
      </div>
    </main>);

}

const PROJECT_CURSOR_ICONS = {
  simul:   "🤝",
  sportaz: "⚽",
  fovere:  "🌱"
};

function ProjectArrowCursor() {
  const isTouch = useIsTouch();
  if (isTouch) return null;
  return <ProjectArrowCursorInner />;
}

function ProjectArrowCursorInner() {
  const nodeRef    = useRef(null);
  const svgRef     = useRef(null);
  const emojiRef   = useRef(null);
  const motionRef  = useRef({
    x: 0, y: 0, tx: 0, ty: 0, opacity: 0, targetOpacity: 0,
    raf: null, initialized: false, activeSlug: null
  });
  const reducedMotion = useRef(
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  /* touch devices: no custom cursor at all (no listeners, no rAF loop) */
  const isTouch = useIsTouch();

  useEffect(() => {
    if (isTouch) return;
    const onMove = (e) => {
      const m = motionRef.current;
      m.tx = e.clientX;
      m.ty = e.clientY;
      const wrap = e.target.closest(".project-media-wrap:not(.project-media-wrap--banner)");
      m.targetOpacity = wrap ? 1 : 0;

      const slug = wrap ? (wrap.dataset.project || null) : null;
      if (slug && slug !== m.activeSlug) {
        m.activeSlug = slug;
        const emoji = PROJECT_CURSOR_ICONS[slug];
        if (svgRef.current)   svgRef.current.style.display  = emoji ? "none"  : "block";
        if (emojiRef.current) emojiRef.current.style.display = emoji ? "block" : "none";
        if (emojiRef.current && emoji) emojiRef.current.textContent = emoji;
      }

      if (!m.initialized) { m.x = m.tx; m.y = m.ty; m.initialized = true; }
    };
    const onLeave = () => { motionRef.current.targetOpacity = 0; };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout",  onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout",  onLeave);
    };
  }, [isTouch]);

  useEffect(() => {
    if (isTouch) return;
    const posEase  = reducedMotion.current ? 1 : 0.18;
    const fadeEase = reducedMotion.current ? 1 : 0.2;

    const tick = () => {
      const m  = motionRef.current;
      const el = nodeRef.current;
      const show = m.targetOpacity > 0.01;

      if (show || m.opacity > 0.01) {
        m.x += (m.tx - m.x) * posEase;
        m.y += (m.ty - m.y) * posEase;
      }
      m.opacity += (m.targetOpacity - m.opacity) * fadeEase;
      const scale = 0.6 + m.opacity * 0.4;

      if (el) {
        el.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity   = String(m.opacity);
      }
      m.raf = requestAnimationFrame(tick);
    };

    motionRef.current.raf = requestAnimationFrame(tick);
    return () => {
      if (motionRef.current.raf) cancelAnimationFrame(motionRef.current.raf);
      motionRef.current.raf = null;
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div ref={nodeRef} className="project-arrow-cursor" aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 64 64" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter">
        <line x1="16" y1="48" x2="48" y2="16" />
        <polyline points="22 16 48 16 48 42" />
      </svg>
      <span ref={emojiRef} className="project-arrow-cursor__emoji" style={{ display: "none" }} />
    </div>);

}

function ProjectsView({ layout, onOpenProject }) {
  const indexed = layout === "editorial";
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);
  const isMobile = useIsMobile();
  const listRootRef = useRef(null);
  useProjectReveal(listRootRef, isMobile);

  useEffect(() => {
    if (isMobile) return;
    const elements = cardRefs.current.filter(Boolean);
    if (!elements.length) return;

    const updateActive = () => {
      const viewportCenter = window.innerHeight * 0.42;
      let next = 0;
      let bestDistance = Infinity;
      elements.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.35;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          next = i;
        }
      });
      setActiveIndex(next);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [isMobile]);

  const activeProject = PROJECTS[activeIndex];
  const activeBlurb = isMobile ? "" : activeProject?.blurb || activeProject?.tagline || "";

  return (
    <main id="work" ref={listRootRef} style={{
      padding: "clamp(48px, 8vh, 88px) var(--pad-x) var(--section-y)"
    }}>
      <ProjectArrowCursor />
      <div className="projects-featured" style={{
        display: "grid",
        gridTemplateColumns: "minmax(220px, 1.15fr) minmax(0, 1.85fr)",
        columnGap: "var(--landing-menu-text-gap)",
        alignItems: "start",
        width: "100%",
        maxWidth: "var(--maxw)",
        margin: "0 auto"
      }}>
        <aside className={isMobile ? "projects-featured__aside m-reveal" : "projects-featured__aside"} style={{
          position: "sticky",
          top: "clamp(20px, 4vh, 40px)"
        }}>
          <h2 style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.35rem, 2.5vw, 2rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.12
          }}>Featured Projects</h2>
          <Mono style={{
            display: "block",
            marginTop: "14px",
            color: "var(--ink-3)",
            textTransform: "none",
            letterSpacing: "0.02em"
          }}>2024 – 2026</Mono>
          {activeBlurb &&
          <p
            key={activeProject?.slug}
            className="projects-featured__blurb"
            style={{
              margin: "clamp(24px, 4vw, 36px) 0 0",
              fontSize: "clamp(1.2rem, 2.4vw, 1.75rem)",
              lineHeight: 1.45,
              letterSpacing: "-0.015em",
              color: "var(--ink-2)",
              maxWidth: "100%",
              width: "100%"
            }}>{activeBlurb}</p>
          }
        </aside>

        <div className="projects-featured__list" style={{
          display: "grid",
          gap: "clamp(48px, 8vw, 80px)",
          minWidth: 0
        }}>
          {PROJECTS.map((p, i) =>
          <ProjectCard
            key={p.n}
            p={p}
            indexed={indexed}
            onOpen={onOpenProject}
            showBlurb={isMobile}
            className={isMobile ? "projects-featured__card m-reveal" : "projects-featured__card"}
            cardRef={(el) => {
              cardRefs.current[i] = el;
              if (el) el.dataset.projectIndex = String(i);
            }} />
          )}
        </div>
      </div>
    </main>);

}

/* ============================================================
   PHOTOGRAPHY  — horizontal collage, scroll-jacked
   ============================================================ */
const D90_IMAGES = [
  "Images_d90/DSC_0482.jpg",
  "Images_d90/DSC_0519.jpg",
  "Images_d90/DSC_0675.jpg",
  "Images_d90/DSC_0769.jpg",
  "Images_d90/DSC_0546.jpg",
  "Images_d90/DSC_0602.jpg",
  "Images_d90/DSC_0531-edit.jpg",
  "Images_d90/DSC_0669.jpg",
  "Images_d90/DSC_0677.jpg",
  "Images_d90/DSC_0434.jpg",
  "Images_d90/DSC_0725.jpg",
  "Images_d90/DSC_0766.jpg",
  "Images_d90/DSC_0774.jpg",
];



const CAMARITA_IMAGES = [
  "Images_camarita/DSC02823.JPG",
  "Images_camarita/DSC02832.JPG",
  "Images_camarita/DSC02840.JPG",
  "Images_camarita/DSC03359.JPG",
  "Images_camarita/DSC03443.JPG",
  "Images_camarita/DSC03536.JPG",
  "Images_camarita/DSC03547.JPG",
  "Images_camarita/DSC03157.JPG",
  "Images_camarita/DSC03550.JPG",
  "Images_camarita/DSC03730.JPG",
  "Images_camarita/DSC03657.JPG",
  "Images_camarita/DSC03762.JPG",
  "Images_camarita/DSC03773.JPG",
  "Images_camarita/DSC03772.JPG",
  "Images_camarita/DSC03769.JPG",
  "Images_camarita/DSC03383.JPG",
  "Images_camarita/DSC03571.JPG",
  "Images_camarita/DSC03658.JPG",
  "Images_camarita/DSC03883.JPG",
];

/* Real aspect ratio of each D90 photo, so a frame keeps its proportions when the photo is moved in the editor. */
const D90_ASPECTS = {
  "Images_d90/DSC_0482.jpg": 1.506,
  "Images_d90/DSC_0519.jpg": 1.506,
  "Images_d90/DSC_0546.jpg": 1.506,
  "Images_d90/DSC_0602.jpg": 1.506,
  "Images_d90/DSC_0669.jpg": 1.506,
  "Images_d90/DSC_0675.jpg": 1.209,
  "Images_d90/DSC_0677.jpg": 1.506,
  "Images_d90/DSC_0725.jpg": 1.506,
  "Images_d90/DSC_0769.jpg": 1.506,
  "Images_d90/DSC_0766.jpg": 1.506,
  "Images_d90/DSC_0774.jpg": 0.664,
  "Images_d90/DSC_0434.jpg": 1.506,
  "Images_d90/DSC_0531-edit.jpg": 1.386,
};

const PHOTO_CAMERAS = [
  { id: "sony", src: "assets/sony-cybershot-camera.png", label: "Sony Cyber-shot DSC-W320", images: CAMARITA_IMAGES },
  /* flow: the layout follows each photo's own size (PHOTO_EDITS[src].size), so moving a photo keeps its size */
  { id: "nikon", src: "assets/nikon-d90-camera.png", label: "Nikon D90", images: D90_IMAGES, flow: true, aspects: D90_ASPECTS }
];
const PHOTO_NAV = PHOTO_CAMERAS.map((c) => c.label);

const PHOTO_LAYOUT_GROUPS = [
  {
    mt: "1vh",
    cols: [[
      { h: "clamp(310px, 44vh, 460px)", ar: "0.76" },
      { h: "clamp(200px, 28vh, 300px)", ar: "1.38" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.66" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(310px, 44vh, 460px)", ar: "0.76" },
      { h: "clamp(225px, 31vh, 340px)", ar: "1.4" },
    ]],
  },
  {
    mt: "0",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.74" },
    ]],
  },
  {
    mt: "1vh",
    cols: [
      [
        { h: "clamp(260px, 38vh, 395px)", ar: "0.74" },
        { h: "clamp(210px, 30vh, 315px)", ar: "1.16" },
      ],
      [
        { h: "clamp(260px, 38vh, 395px)", ar: "0.74" },
        { h: "clamp(210px, 30vh, 315px)", ar: "1.16" },
      ],
    ],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.66" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(310px, 44vh, 460px)", ar: "0.76" },
      { h: "clamp(200px, 28vh, 300px)", ar: "1.33" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.68" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [
      [
        { h: "clamp(260px, 38vh, 395px)", ar: "0.74" },
        { h: "clamp(210px, 30vh, 315px)", ar: "1.16" },
      ],
      [
        { h: "clamp(260px, 38vh, 395px)", ar: "0.74" },
        { h: "clamp(210px, 30vh, 315px)", ar: "1.16" },
      ],
    ],
  },
  {
    mt: "1vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.74" },
    ]],
  },
  {
    mt: "4vh",
    cols: [[
      { h: "clamp(310px, 44vh, 460px)", ar: "0.76" },
      { h: "clamp(200px, 28vh, 300px)", ar: "1.38" },
    ]],
  },
  {
    mt: "4vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.66" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [
      [
        { h: "clamp(260px, 38vh, 395px)", ar: "0.74" },
        { h: "clamp(210px, 30vh, 315px)", ar: "1.16" },
      ],
      [
        { h: "clamp(260px, 38vh, 395px)", ar: "0.74" },
        { h: "clamp(210px, 30vh, 315px)", ar: "1.16" },
      ],
    ],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.68" },
    ]],
  },
  {
    mt: "1vh",
    cols: [[
      { h: "clamp(310px, 44vh, 460px)", ar: "0.76" },
      { h: "clamp(200px, 28vh, 300px)", ar: "1.38" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.74" },
    ]],
  },
  {
    mt: "0.5vh",
    cols: [[
      { h: "clamp(520px, 70vh, 820px)", ar: "0.68" },
    ]],
  },
];

function assignPhotoSources(groups, images) {
  let i = 0;
  return groups
    .map((group) => ({
      ...group,
      cols: group.cols
        .map((col) => {
          const assigned = [];
          for (const photo of col) {
            if (i >= images.length) break;
            assigned.push({
              ...photo,
              src: images[i++],
            });
          }
          if (!assigned.length) return null;
          const colLength = assigned.length;
          return assigned.map((p) => ({ ...p, colLength }));
        })
        .filter(Boolean),
    }))
    .filter((group) => group.cols.length > 0);
}

function buildPhotoGroups(images) {
  return assignPhotoSources(PHOTO_LAYOUT_GROUPS, images);
}

/* Flow layout: a "full" photo takes the whole height; "half" photos stack two per column.
   Frames keep each photo's real aspect ratio unless an edit overrides it. */
function buildFlowGroups(camera, images, edits) {
  const groups = [];
  let openCol = null; // a half-height column still waiting for its second photo
  for (const src of images) {
    const base = { src, ar: String(camera.aspects?.[src] ?? 1.5) };
    if (effectivePhotoEdit(base, edits?.[src]).size === "full") {
      groups.push({ cols: [[{ ...base, colLength: 1 }]] });
      openCol = null;
    } else if (openCol) {
      openCol.push({ ...base, colLength: 2 });
      openCol = null;
    } else {
      openCol = [{ ...base, colLength: 2 }];
      groups.push({ cols: [openCol] });
    }
  }
  return groups;
}

function buildCameraGroups(camera, images, edits) {
  if (camera.flow) return buildFlowGroups(camera, images, edits);
  if (!camera.layout) return buildPhotoGroups(images);
  const groups = assignPhotoSources(camera.layout, images);
  if (!camera.aspects) return groups;
  return groups.map((g) => ({
    ...g,
    cols: g.cols.map((col) => col.map((p) => ({ ...p, ar: String(camera.aspects[p.src] ?? p.ar) })))
  }));
}

function flattenPhotoList(groups) {
  return groups.flatMap((group) => group.cols.flatMap((col) => col));
}

function moveGalleryImage(images, fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= images.length || fromIdx === toIdx) return images;
  const next = [...images];
  [next[fromIdx], next[toIdx]] = [next[toIdx], next[fromIdx]];
  return next;
}

function removeGalleryImage(images, idx) {
  return images.filter((_, i) => i !== idx);
}

/* Saved crop & frame adjustments (from photo editor) */
const PHOTO_EDITS = {
  "Images_camarita/DSC02823.JPG": { ar: 1.08 },
  "Images_camarita/DSC02832.JPG": { ar: 1.08, posY: 73 },
  "Images_camarita/DSC02840.JPG": { ar: 0.83, posX: 41, posY: 52 },
  "Images_camarita/DSC03359.JPG": { ar: 1.8, posX: 73, posY: 43 },
  "Images_camarita/DSC03443.JPG": { ar: 1.8 },
  "Images_camarita/DSC03536.JPG": { ar: 1.8 },
  "Images_camarita/DSC03547.JPG": { ar: 1.8 },
  "Images_camarita/DSC03157.JPG": { ar: 1.8 },
  "Images_camarita/DSC03550.JPG": { ar: 1.29, posX: 36 },
  "Images_camarita/DSC03730.JPG": { ar: 1.29, posY: 82 },
  "Images_camarita/DSC03657.JPG": { ar: 1.8 },
  "Images_camarita/DSC03762.JPG": { ar: 1.8 },
  "Images_camarita/DSC03773.JPG": { ar: 1.8, posX: 30, posY: 27 },
  "Images_camarita/DSC03772.JPG": { ar: 1.8 },
  "Images_camarita/DSC03769.JPG": { ar: 1.8 },
  "Images_camarita/DSC03383.JPG": { ar: 1.8 },
  "Images_camarita/DSC03571.JPG": { ar: 1.61, posX: 100, posY: 88 },
  "Images_camarita/DSC03658.JPG": { ar: 1.61, posX: 0, posY: 0 },
  "Images_camarita/DSC03883.JPG": { ar: 0.5, posY: 100 },
  "Images_d90/DSC_0531-edit.jpg": { ar: 1.506 }, // same width as DSC_0602 stacked above it
  "Images_d90/DSC_0675.jpg": { size: "full" },
  "Images_d90/DSC_0774.jpg": { size: "full" },
  "Images_d90/DSC_0434.jpg": { size: "full" },
};

const PHOTO_GALLERY_STYLE_DEFAULTS = {
  shadow: true,
  shadowAmount: 80,
  rounded: true,
  cornerRadius: 4,
};

function photoGalleryStyleVars(style) {
  const s = { ...PHOTO_GALLERY_STYLE_DEFAULTS, ...style };
  const radius = s.rounded ? `${s.cornerRadius}px` : "0px";
  let shadow = "none";
  let shadowPad = "0px";
  if (s.shadow && s.shadowAmount > 0) {
    const t = s.shadowAmount / 100;
    const y1 = 1 + 2 * t;
    const blur1 = 3 + 5 * t;
    const a1 = 0.06 + 0.1 * t;
    const y2 = 3 + 8 * t;
    const blur2 = 10 + 22 * t;
    const a2 = 0.1 + 0.18 * t;
    shadow =
      `0 ${y1.toFixed(1)}px ${blur1.toFixed(1)}px rgba(0, 0, 0, ${a1.toFixed(3)}), ` +
      `0 ${y2.toFixed(1)}px ${blur2.toFixed(1)}px rgba(0, 0, 0, ${a2.toFixed(3)})`;
    shadowPad = `${Math.round(6 + 20 * t)}px`;
  }
  return {
    "--photo-frame-radius": radius,
    "--photo-frame-shadow": shadow,
    "--photo-frame-shadow-pad": shadowPad,
  };
}

function parseClampHeight(h) {
  const m = String(h).match(/clamp\((\d+)px,\s*([\d.]+)vh,\s*(\d+)px\)/);
  if (!m) return { min: 200, vh: 30, max: 300 };
  return { min: Number(m[1]), vh: Number(m[2]), max: Number(m[3]) };
}

function buildClampHeight({ min, vh, max }) {
  return `clamp(${Math.round(min)}px, ${vh}vh, ${Math.round(max)}px)`;
}

function photoWebSrc(src) {
  if (src.startsWith("Images_d90/")) return src;
  return `Images_camarita/web/${src.split("/").pop()}`;
}

function photoFrameHeight(colLength, frameHPct = 100) {
  const base = colLength <= 1
    ? "var(--photo-view-h)"
    : `calc((var(--photo-view-h) - ${(colLength - 1) * 18}px) / ${colLength})`;
  if (frameHPct >= 100) return base;
  return `calc(${base} * ${frameHPct / 100})`;
}

function photoDefaults(photo) {
  return {
    posX: 50,
    posY: 50,
    zoom: 1,
    frameH: 100,
    ar: Number(photo.ar),
    size: "half",
  };
}

function effectivePhotoEdit(photo, edits) {
  return { ...photoDefaults(photo), ...(PHOTO_EDITS[photo.src] || {}), ...(edits || {}) };
}

function photoFrameStyle(photo, colLength, edits) {
  const e = effectivePhotoEdit(photo, edits);
  const frameH = e.frameH ?? 100;
  return {
    height: photoFrameHeight(colLength, frameH),
    aspectRatio: String(e.ar),
    overflow: "hidden",
    position: "relative",
    flexShrink: 0,
    display: "block",
    alignSelf: frameH < 100 ? "flex-start" : "stretch",
  };
}

function PhotoGalleryFrame({ photo, colLength, runtimeEdits }) {
  const live = runtimeEdits && Object.keys(runtimeEdits).length > 0;
  if (live) {
    return (
      <PhotoCropPreview
        photo={photo}
        colLength={colLength}
        runtimeEdits={runtimeEdits}
      />
    );
  }
  return (
    <div className="photo-frame__media" style={photoFrameStyle(photo, colLength, null)}>
      <img
        src={photoWebSrc(photo.src)}
        alt=""
        loading="lazy"
        draggable="false"
        onError={(e) => {
          if (!e.currentTarget.dataset.fallback) {
            e.currentTarget.dataset.fallback = "1";
            e.currentTarget.src = photo.src;
          }
        }}
        style={photo.src.startsWith("Images_d90/") ? (() => {
          const e = effectivePhotoEdit(photo, null);
          const zoom = e.zoom ?? 1;
          return {
            width: "100%", height: "100%", display: "block", objectFit: "cover",
            objectPosition: `${e.posX}% ${e.posY}%`,
            ...(zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: `${e.posX}% ${e.posY}%` } : null)
          };
        })() : { width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}

function PhotoCropPreview({ photo, colLength, runtimeEdits }) {
  const wrapRef = useRef(null);
  const edit = effectivePhotoEdit(photo, runtimeEdits);
  const frame = photoFrameStyle(photo, colLength, runtimeEdits);
  const [crop, setCrop] = useState(null);

  const applyCrop = useCallback(() => {
    const wrap = wrapRef.current;
    const img = wrap?.querySelector("img");
    if (!wrap || !img?.naturalWidth) return;

    const cw = wrap.clientWidth;
    const ch = wrap.clientHeight;
    if (!cw || !ch) return;

    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    const zoom = edit.zoom ?? 1;
    const scale = Math.max(cw / nw, ch / nh) * zoom;
    const sw = nw * scale;
    const sh = nh * scale;
    const maxPanX = Math.max(0, (sw - cw) / 2);
    const maxPanY = Math.max(0, (sh - ch) / 2);
    const tx = ((50 - edit.posX) / 50) * maxPanX;
    const ty = ((50 - edit.posY) / 50) * maxPanY;

    setCrop({ sw, sh, tx, ty });
  }, [edit.posX, edit.posY, edit.zoom, edit.ar, edit.frameH, colLength]);

  useEffect(() => {
    applyCrop();
    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(applyCrop);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [applyCrop]);

  const imgStyle = crop ? {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: crop.sw,
    height: crop.sh,
    maxWidth: "none",
    transform: `translate(calc(-50% + ${crop.tx}px), calc(-50% + ${crop.ty}px))`,
    display: "block",
  } : {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: `${edit.posX}% ${edit.posY}%`,
    display: "block",
  };

  return (
    <div ref={wrapRef} className="photo-frame__media" style={frame}>
      <img
        src={photo.src}
        alt=""
        loading="lazy"
        draggable="false"
        onLoad={applyCrop}
        style={imgStyle}
      />
    </div>
  );
}

function PhotoLightbox({ src, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="photo-lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
    >
      <button
        className="photo-lightbox__close"
        onClick={onClose}
        aria-label="Close"
      >✕</button>
      <img
        className="photo-lightbox__img"
        src={src}
        alt=""
        draggable="false"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

function clampPhotoScroll(el, value) {
  const max = Math.max(0, el.scrollWidth - el.clientWidth);
  return Math.max(0, Math.min(max, value));
}

function PhotoEyeCursor({ enabled, scrollRef, lightboxOpen }) {
  const nodeRef = useRef(null);
  const motionRef = useRef({
    x: 0, y: 0, tx: 0, ty: 0, opacity: 0, targetOpacity: 0, raf: null, initialized: false
  });
  const reducedMotion = useRef(
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const root = scrollRef.current;
    if (!root || !enabled) return;

    const onMove = (e) => {
      if (lightboxOpen) return;
      const m = motionRef.current;
      m.tx = e.clientX;
      m.ty = e.clientY;
      m.targetOpacity = e.target.closest(".photo-frame") ? 1 : 0;
      if (!m.initialized) {
        m.x = m.tx;
        m.y = m.ty;
        m.initialized = true;
      }
    };

    const onLeave = () => {
      motionRef.current.targetOpacity = 0;
    };

    root.addEventListener("mousemove", onMove);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, scrollRef, lightboxOpen]);

  useEffect(() => {
    if (!enabled) {
      const m = motionRef.current;
      m.targetOpacity = 0;
      m.initialized = false;
      if (nodeRef.current) nodeRef.current.style.opacity = "0";
      return;
    }

    const posEase = reducedMotion.current ? 1 : 0.14;
    const fadeEase = reducedMotion.current ? 1 : 0.16;

    const tick = () => {
      const m = motionRef.current;
      const el = nodeRef.current;
      const show = !lightboxOpen && m.targetOpacity > 0.01;

      if (show || m.opacity > 0.01) {
        m.x += (m.tx - m.x) * posEase;
        m.y += (m.ty - m.y) * posEase;
      }
      const targetOp = show ? m.targetOpacity : 0;
      m.opacity += (targetOp - m.opacity) * fadeEase;

      if (el) {
        el.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%)`;
        el.style.opacity = String(m.opacity);
      }
      m.raf = requestAnimationFrame(tick);
    };

    motionRef.current.raf = requestAnimationFrame(tick);
    return () => {
      if (motionRef.current.raf) cancelAnimationFrame(motionRef.current.raf);
      motionRef.current.raf = null;
    };
  }, [enabled, lightboxOpen]);

  if (!enabled) return null;

  return (
    <div ref={nodeRef} className="photo-eye-cursor" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </div>
  );
}

function NavCursor() {
  const nodeRef = useRef(null);
  const iconRef = useRef(null);
  const motionRef = useRef({
    x: 0, y: 0, tx: 0, ty: 0, opacity: 0, targetOpacity: 0,
    raf: null, initialized: false, activeIcon: null
  });
  const reducedMotion = useRef(
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const ICONS = {
    projects: "🗂️",
    photos:   "📷",
    about:    "🙋"
  };

  useEffect(() => {
    const onMove = (e) => {
      const m = motionRef.current;
      m.tx = e.clientX;
      m.ty = e.clientY;

      const btn = e.target.closest(".big-link");
      const inProjects = btn && btn.closest(".landing-top__projects");
      const inPhotos   = btn && btn.closest(".landing-top__photos");
      const inAbout    = btn && btn.closest(".landing-top__about");
      const icon = inProjects ? "projects" : inPhotos ? "photos" : inAbout ? "about" : null;

      m.targetOpacity = icon ? 1 : 0;

      if (icon && icon !== m.activeIcon) {
        m.activeIcon = icon;
        if (iconRef.current) iconRef.current.textContent = ICONS[icon];
      }

      if (!m.initialized) {
        m.x = m.tx;
        m.y = m.ty;
        m.initialized = true;
      }
    };

    const onLeave = () => { motionRef.current.targetOpacity = 0; };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const posEase  = reducedMotion.current ? 1 : 0.14;
    const fadeEase = reducedMotion.current ? 1 : 0.16;

    const tick = () => {
      const m  = motionRef.current;
      const el = nodeRef.current;
      const show = m.targetOpacity > 0.01;

      if (show || m.opacity > 0.01) {
        m.x += (m.tx - m.x) * posEase;
        m.y += (m.ty - m.y) * posEase;
      }
      m.opacity += ((show ? m.targetOpacity : 0) - m.opacity) * fadeEase;

      if (el) {
        el.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%)`;
        el.style.opacity   = String(m.opacity);
      }
      m.raf = requestAnimationFrame(tick);
    };

    motionRef.current.raf = requestAnimationFrame(tick);
    return () => {
      if (motionRef.current.raf) cancelAnimationFrame(motionRef.current.raf);
      motionRef.current.raf = null;
    };
  }, []);

  return (
    <div ref={nodeRef} className="nav-icon-cursor" aria-hidden="true">
      <div ref={iconRef} className="nav-icon-cursor__icon" />
    </div>
  );
}

const IconChevron = ({ dir }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir < 0 ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
  </svg>
);

function PhotoCameraPicker({ cameras, activeIndex, onChange, horizontal = false }) {
  if (horizontal) return <PhotoCameraPickerH cameras={cameras} activeIndex={activeIndex} onChange={onChange} />;
  const arrow = (dir) => {
    const enabled = activeIndex + dir >= 0 && activeIndex + dir < cameras.length;
    return (
      <button
        type="button"
        className="photo-camera-arrow"
        aria-label={dir < 0 ? "Previous camera" : "Next camera"}
        disabled={!enabled}
        onClick={() => onChange(activeIndex + dir)}>
        <IconChevron dir={dir} />
      </button>);
  };

  return (
    <div className="photo-camera-picker" role="group" aria-label="Cameras">
      {arrow(-1)}
      <div className="photo-camera-picker__stage">
        {cameras.map((c, i) => {
          const d = i - activeIndex;
          const dist = Math.abs(d);
          const active = d === 0;
          return (
            <figure
              key={c.id}
              className={`photo-camera-picker__item${active ? " is-active" : ""}`}
              aria-hidden={dist > 1 ? true : undefined}
              style={{
                "--d": d,
                "--s": active ? 1 : dist === 1 ? 0.5 : 0.35,
                opacity: active ? 1 : dist === 1 ? 0.4 : 0,
                pointerEvents: dist > 1 ? "none" : undefined
              }}>
              <button
                type="button"
                className="photo-camera-picker__btn"
                tabIndex={active ? -1 : 0}
                aria-label={active ? c.label : `Show ${c.label}`}
                onClick={() => !active && onChange(i)}>
                <img
                  src={c.src}
                  alt={active ? c.label : ""}
                  draggable="false"
                  className="photo-camera-intro__img" />
              </button>
              <figcaption className="photo-camera-picker__caption" style={{ opacity: active ? 1 : 0 }}>
                <Mono>{c.label}</Mono>
              </figcaption>
            </figure>);
        })}
      </div>
      {arrow(1)}
    </div>);
}

/* ============================================================
   PHOTOGRAPHY — MOBILE LAYER (< 1024px)
   Horizontal camera carousel (tap / swipe), then a vertical film-roll
   of photos with in-view reveals, and a touch lightbox.
   Styles: css/mobile-photos.css
   ============================================================ */
const photoShortLabel = (label) => label.replace("Cyber-shot ", "");
const pad2 = (n) => String(n).padStart(2, "0");

function PhotoCameraPickerH({ cameras, activeIndex, onChange }) {
  const stageRef = useRef(null);
  const drag = useRef(null);
  const go = (i) => { if (i >= 0 && i < cameras.length && i !== activeIndex) onChange(i); };
  const active = cameras[activeIndex];

  /* swipe the camera stage: items follow the finger, release past a threshold switches camera */
  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    drag.current = { x: t.clientX, y: t.clientY, axis: null, dx: 0 };
  };
  const onTouchMove = (e) => {
    const d = drag.current;
    const el = stageRef.current;
    if (!d || !el) return;
    const t = e.touches[0];
    const dx = t.clientX - d.x, dy = t.clientY - d.y;
    if (!d.axis && Math.hypot(dx, dy) > 8) d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (d.axis !== "x") return;
    const edge = (dx > 0 && activeIndex === 0) || (dx < 0 && activeIndex === cameras.length - 1);
    d.dx = edge ? dx * 0.3 : dx;
    el.classList.add("is-dragging");
    el.style.setProperty("--drag", `${d.dx}px`);
  };
  const onTouchEnd = () => {
    const d = drag.current;
    const el = stageRef.current;
    drag.current = null;
    if (!d || !el) return;
    el.classList.remove("is-dragging");
    el.style.setProperty("--drag", "0px");
    if (d.axis === "x" && Math.abs(d.dx) > 44) go(activeIndex + (d.dx < 0 ? 1 : -1));
  };

  const arrow = (dir) => {
    const enabled = activeIndex + dir >= 0 && activeIndex + dir < cameras.length;
    return (
      <button
        type="button"
        className={`photo-camera-arrow photo-camera-arrow--${dir < 0 ? "prev" : "next"}`}
        aria-label={dir < 0 ? "Previous camera" : "Next camera"}
        disabled={!enabled}
        onClick={() => go(activeIndex + dir)}>
        <IconChevron dir={dir} />
      </button>);
  };

  return (
    <div className="photo-camera-picker photo-camera-picker--h" role="group" aria-label="Cameras">
      <div
        ref={stageRef}
        className="photo-camera-picker__stage"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}>
        {cameras.map((c, i) => {
          const d = i - activeIndex;
          const dist = Math.abs(d);
          const isActive = d === 0;
          return (
            <figure
              key={c.id}
              className={`photo-camera-picker__item${isActive ? " is-active" : ""}`}
              aria-hidden={dist > 1 ? true : undefined}
              style={{
                "--d": d,
                "--s": isActive ? 1 : dist === 1 ? 0.52 : 0.35,
                opacity: isActive ? 1 : dist === 1 ? 0.38 : 0,
                pointerEvents: dist > 1 ? "none" : undefined
              }}>
              <button
                type="button"
                className="photo-camera-picker__btn"
                tabIndex={isActive ? -1 : 0}
                aria-label={isActive ? c.label : `Show ${c.label}`}
                onClick={() => go(i)}>
                <img src={c.src} alt={isActive ? c.label : ""} draggable="false" className="photo-camera-intro__img" />
              </button>
            </figure>);
        })}
      </div>
      <div className="photo-camera-picker__bar">
        {arrow(-1)}
        <div className="photo-camera-picker__label" aria-live="polite">
          <span key={active.id} className="photo-camera-picker__name">{active.label}</span>
          <span className="photo-camera-picker__meta">
            Roll {pad2(activeIndex + 1)} / {pad2(cameras.length)} · {active.images.length} frames
          </span>
        </div>
        {arrow(1)}
      </div>
    </div>);
}

/* Rows for the vertical roll. Phones: one photo per row (desktop groups kept as tighter clusters).
   Wider screens (tablet, phone landscape): the roll pairs up two per row, straight through the
   groups, so no lone photo blows up to a full-width row; an odd last photo closes as a capped finale. */
function buildMobilePhotoRows(groups, twoUp) {
  const rows = [];
  if (twoUp) {
    const photos = groups.flatMap((g) => g.cols.flat());
    for (let i = 0; i < photos.length; i += 2) {
      const pair = photos.slice(i, i + 2);
      rows.push({ key: `p${i}`, photos: pair, groupStart: false, solo: pair.length === 1 });
    }
    return rows;
  }
  groups.forEach((g, gi) => {
    const photos = g.cols.flat();
    const step = twoUp ? 2 : 1;
    for (let i = 0; i < photos.length; i += step) {
      rows.push({ key: `${gi}-${i}`, photos: photos.slice(i, i + step), groupStart: i === 0 && gi > 0 });
    }
  });
  return rows;
}

function PhotoMobileFrame({ photo, edits, number, onOpen }) {
  const e = effectivePhotoEdit(photo, edits);
  const ar = Number(e.ar) || 1.5;
  const isD90 = photo.src.startsWith("Images_d90/");
  const zoom = e.zoom ?? 1;
  return (
    <button
      type="button"
      className="photo-m__frame"
      data-reveal=""
      aria-label={`View photo ${number}`}
      style={{ "--ar": ar }}
      onClick={() => onOpen(photo.src)}>
      <span className="photo-m__media">
        <img
          src={photoWebSrc(photo.src)}
          alt=""
          loading="lazy"
          decoding="async"
          draggable="false"
          onLoad={(ev) => ev.currentTarget.classList.add("is-loaded")}
          onError={(ev) => {
            if (!ev.currentTarget.dataset.fallback) {
              ev.currentTarget.dataset.fallback = "1";
              ev.currentTarget.src = photo.src;
            }
          }}
          style={isD90 ? {
            objectPosition: `${e.posX}% ${e.posY}%`,
            ...(zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: `${e.posX}% ${e.posY}%` } : null)
          } : undefined}
        />
      </span>
    </button>
  );
}

function PhotoMobileGallery({ groups, photoEdits, galleryVars, cameraIndex, onCameraChange, setPhase, dir, lightboxSrc, openLightbox, closeLightbox }) {
  const twoUp = !useIsPhone();
  const rootRef = useRef(null);
  const pickerRef = useRef(null);
  const [pickerVisible, setPickerVisible] = useState(true);
  const rows = useMemo(() => buildMobilePhotoRows(groups, twoUp), [groups, twoUp]);
  const list = useMemo(() => flattenPhotoList(groups).map((p) => p.src), [groups]);
  const numberOf = useMemo(() => new Map(list.map((s, i) => [s, i + 1])), [list]);
  const next = PHOTO_CAMERAS[(cameraIndex + 1) % PHOTO_CAMERAS.length];

  /* in-view reveal: each frame "develops" as it scrolls in */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = [...root.querySelectorAll("[data-reveal]:not(.is-in)")];
    if (typeof IntersectionObserver === "undefined") { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rows]);

  /* floating camera switcher appears once the carousel scrolls away */
  useEffect(() => {
    const el = pickerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([en]) => setPickerVisible(en.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="photo-m" style={galleryVars}>
      <section ref={pickerRef} className="photo-m__cameras">
        <PhotoCameraPicker horizontal cameras={PHOTO_CAMERAS} activeIndex={cameraIndex} onChange={onCameraChange} />
      </section>

      <div className={`photo-m__roll photo-strip-set photo-strip-set--${setPhase}`} style={{ "--dir": dir }}>
        {rows.length === 0 && <p className="photo-m__empty"><Mono>Photos coming soon</Mono></p>}
        {rows.map((row) => {
          const sum = row.photos.reduce((s, p) => s + (Number(effectivePhotoEdit(p, photoEdits?.[p.src]).ar) || 1.5), 0);
          return (
            <div
              key={row.key}
              className={`photo-m__row${row.groupStart ? " photo-m__row--group" : ""}${row.solo ? " photo-m__row--solo" : ""}`}
              style={{ "--sum": sum, "--n": row.photos.length }}>
              {row.photos.map((p) => (
                <PhotoMobileFrame
                  key={p.src}
                  photo={p}
                  edits={photoEdits?.[p.src]}
                  number={numberOf.get(p.src)}
                  onOpen={openLightbox}
                />
              ))}
            </div>
          );
        })}

        {PHOTO_CAMERAS.length > 1 && rows.length > 0 && (
          <button type="button" className="photo-m__next" data-reveal="" onClick={() => onCameraChange((cameraIndex + 1) % PHOTO_CAMERAS.length)}>
            <span className="photo-m__next-meta">End of roll · Next</span>
            <img src={next.src} alt="" draggable="false" />
            <span className="photo-m__next-name">{next.label}<span aria-hidden="true"> →</span></span>
          </button>
        )}
      </div>

      {PHOTO_CAMERAS.length > 1 && (
        <nav className={`photo-m__switch${pickerVisible || lightboxSrc ? "" : " is-visible"}`} aria-label="Cameras" aria-hidden={pickerVisible ? true : undefined}>
          {PHOTO_CAMERAS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              tabIndex={pickerVisible || lightboxSrc ? -1 : 0}
              className={`photo-m__switch-btn${i === cameraIndex ? " is-active" : ""}`}
              aria-current={i === cameraIndex ? "true" : undefined}
              onClick={() => onCameraChange(i)}>
              {photoShortLabel(c.label)}
            </button>
          ))}
        </nav>
      )}

      {lightboxSrc && (
        <PhotoLightboxMobile src={lightboxSrc} items={list} onNavigate={openLightbox} onClose={closeLightbox} />
      )}
    </div>
  );
}

function PhotoLightboxMobile({ src, items, onNavigate, onClose }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const gesture = useRef(null);
  const dirRef = useRef(0);
  const [closing, setClosing] = useState(false);
  const idx = Math.max(0, items.indexOf(src));
  const reduced = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const go = useCallback((d) => {
    const j = idx + d;
    if (j < 0 || j >= items.length) return false;
    dirRef.current = d;
    onNavigate(items[j]);
    return true;
  }, [idx, items, onNavigate]);

  const closeTimer = useRef(null);
  const pushedRef = useRef(false);
  const closeBtnRef = useRef(null);

  /* animate out, then unmount */
  const finishClose = useCallback(() => {
    if (closeTimer.current) return;
    if (reduced.current) { onClose(); return; }
    setClosing(true);
    closeTimer.current = setTimeout(onClose, 200);
  }, [onClose]);

  /* X / swipe-down / backdrop / Esc: pop our history entry when it is on top (popstate then closes) */
  const close = useCallback(() => {
    if (pushedRef.current && window.history.state && window.history.state.lightbox === 1) {
      window.history.back();
      return;
    }
    finishClose();
  }, [finishClose]);

  /* Back gesture / button closes the lightbox instead of leaving the page.
     State shape is exactly {lightbox:1} — App's popstate handler ignores it. */
  useEffect(() => {
    window.history.pushState({ lightbox: 1 }, "");
    pushedRef.current = true;
    const onPop = () => {
      if (!pushedRef.current) return;
      pushedRef.current = false;
      finishClose();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [finishClose]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  /* lock the page underneath (iOS-safe: fixed body, scroll position restored on close) */
  useEffect(() => {
    const b = document.body.style;
    const y = window.scrollY;
    const mine = { position: "fixed", top: `-${y}px`, left: "0", right: "0", width: "100%", overflow: "hidden" };
    const prev = { position: b.position, top: b.top, left: b.left, right: b.right, width: b.width, overflow: b.overflow };
    Object.assign(b, mine);
    return () => {
      const root = document.documentElement;
      if (!root.classList.contains("page-transition-active")) {
        Object.assign(b, prev);
        window.scrollTo(0, y);
        return;
      }
      /* a page transition took over the body lock: once it ends, drop our fixed body if it was handed back */
      const mo = new MutationObserver(() => {
        if (root.classList.contains("page-transition-active")) return;
        mo.disconnect();
        if (b.position === "fixed" && b.top === mine.top) Object.assign(b, { position: "", top: "", left: "", right: "", width: "" });
      });
      mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    };
  }, []);

  /* focus: move into the dialog, trap Tab, restore on close */
  useEffect(() => {
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus({ preventScroll: true });
    return () => { if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true }); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const els = [...(rootRef.current?.querySelectorAll("button:not(:disabled)") || [])];
        if (!els.length) return;
        const i = els.indexOf(document.activeElement);
        const j = e.shiftKey ? (i <= 0 ? els.length - 1 : i - 1) : (i === els.length - 1 || i < 0 ? 0 : i + 1);
        e.preventDefault();
        els[j].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  /* preload neighbours so swipes land on a ready image */
  useEffect(() => {
    [items[idx - 1], items[idx + 1]].filter(Boolean).forEach((s) => { const im = new Image(); im.src = photoWebSrc(s); });
  }, [idx, items]);

  const setDrag = (x, y, animate) => {
    const st = stageRef.current, root = rootRef.current;
    if (!st || !root) return;
    st.style.transition = animate ? "transform .28s cubic-bezier(.2,.7,.2,1)" : "none";
    st.style.transform = x || y ? `translate3d(${x}px, ${y}px, 0) scale(${1 - Math.min(Math.abs(y), 300) / 1500})` : "";
    root.style.setProperty("--lb-fade", String(1 - Math.min(Math.max(y, 0), 320) / 420));
  };

  const onTouchStart = (e) => {
    if (e.touches.length !== 1) { gesture.current = null; return; }
    const t = e.touches[0];
    gesture.current = { x: t.clientX, y: t.clientY, t: performance.now(), axis: null, dx: 0, dy: 0 };
  };
  const onTouchMove = (e) => {
    const g = gesture.current;
    if (!g) return;
    const t = e.touches[0];
    g.dx = t.clientX - g.x;
    g.dy = t.clientY - g.y;
    if (!g.axis && Math.hypot(g.dx, g.dy) > 8) g.axis = Math.abs(g.dx) > Math.abs(g.dy) ? "x" : "y";
    if (g.axis === "x") {
      const edge = (g.dx > 0 && idx === 0) || (g.dx < 0 && idx === items.length - 1);
      setDrag(edge ? g.dx * 0.3 : g.dx, 0, false);
    } else if (g.axis === "y") {
      setDrag(0, g.dy > 0 ? g.dy : g.dy * 0.25, false);
    }
  };
  const onTouchEnd = () => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || !g.axis) return;
    const dt = Math.max(1, performance.now() - g.t);
    if (g.axis === "x") {
      const fast = Math.abs(g.dx) / dt > 0.45 && Math.abs(g.dx) > 24;
      if ((Math.abs(g.dx) > 64 || fast) && go(g.dx < 0 ? 1 : -1)) { setDrag(0, 0, false); return; }
      setDrag(0, 0, true);
    } else {
      const fast = g.dy / dt > 0.5 && g.dy > 30;
      if (g.dy > 110 || fast) { close(); return; }
      setDrag(0, 0, true);
    }
  };

  const enter = dirRef.current > 0 ? " is-from-next" : dirRef.current < 0 ? " is-from-prev" : "";

  return (
    <div
      ref={rootRef}
      className={`photo-lightbox photo-lightbox--m${closing ? " is-closing" : ""}`}
      onClick={close}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox">
      <div className="photo-lightbox__top">
        <span className="photo-lightbox__count">{pad2(idx + 1)} / {pad2(items.length)}</span>
        <button
          ref={closeBtnRef}
          type="button"
          className="photo-lightbox__close"
          onClick={(e) => { e.stopPropagation(); close(); }}
          aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div ref={stageRef} className="photo-lightbox__stage">
        <img
          key={src}
          className={`photo-lightbox__img${enter}`}
          src={photoWebSrc(src)}
          alt=""
          draggable="false"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallback) { e.currentTarget.dataset.fallback = "1"; e.currentTarget.src = src; }
          }}
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      <div className="photo-lightbox__nav">
        <button type="button" className="photo-lightbox__arrow" aria-label="Previous photo" disabled={idx === 0}
          onClick={(e) => { e.stopPropagation(); go(-1); }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <span className={`photo-lightbox__hint${dirRef.current ? " is-hidden" : ""}`} aria-hidden="true">Swipe</span>
        <button type="button" className="photo-lightbox__arrow" aria-label="Next photo" disabled={idx === items.length - 1}
          onClick={(e) => { e.stopPropagation(); go(1); }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}

function PhotographyView({ photoGroups, photoEdits, selectedPhotoSrc, photoPickMode, onSelectPhoto, onMovePhoto, photoGalleryStyle, cameraIndex, onCameraChange }) {
  const scrollRef = useRef(null);
  const smoothRef = useRef({ target: null, raf: null });
  const justDraggedRef = useRef(false);

  /* Edit mode: drag a photo onto another to reorder. A press without movement stays a click. */
  const startPhotoDrag = useCallback((e, src) => {
    if (!photoPickMode || !onMovePhoto || e.button !== 0) return;
    const frame = e.currentTarget;
    const sx = e.clientX, sy = e.clientY;
    let lastX = sx, lastY = sy, started = false, drop = null, raf = null, ghost = null, line = null;

    const place = () => {
      ghost.style.transform = `translate(${lastX + 12}px, ${lastY + 12}px) rotate(-2deg)`;
      const el = document.elementFromPoint(lastX, lastY)?.closest("[data-photo-src]");
      if (!el || el.dataset.photoSrc === src) { drop = null; line.style.display = "none"; return; }
      const r = el.getBoundingClientRect();
      const after = lastX > r.left + r.width / 2;
      drop = { src: el.dataset.photoSrc, after };
      Object.assign(line.style, {
        display: "block", top: `${r.top}px`, height: `${r.height}px`,
        left: `${after ? r.right + 6 : r.left - 10}px`,
      });
    };
    const tick = () => {
      const el = scrollRef.current;
      if (el) {
        const sr = el.getBoundingClientRect(), edge = 90;
        let v = 0;
        if (lastX < sr.left + edge) v = -Math.ceil((sr.left + edge - lastX) / 6);
        else if (lastX > sr.right - edge) v = Math.ceil((lastX - (sr.right - edge)) / 6);
        if (v) { smoothRef.current.target = null; el.scrollLeft += v; place(); }
      }
      raf = requestAnimationFrame(tick);
    };
    const begin = () => {
      started = true;
      ghost = document.createElement("div");
      ghost.className = "photo-drag-ghost";
      const ar = frame.offsetWidth / Math.max(1, frame.offsetHeight);
      ghost.style.width = "140px";
      ghost.style.height = `${Math.round(140 / ar)}px`;
      const img = document.createElement("img");
      img.src = frame.querySelector("img")?.currentSrc || "";
      ghost.appendChild(img);
      line = document.createElement("div");
      line.className = "photo-drop-line";
      document.body.append(ghost, line);
      frame.classList.add("photo-frame--dragging");
      document.body.classList.add("photo-dragging");
      raf = requestAnimationFrame(tick);
    };
    const move = (ev) => {
      lastX = ev.clientX; lastY = ev.clientY;
      if (!started) {
        if (Math.hypot(lastX - sx, lastY - sy) < 6) return;
        begin();
      }
      place();
    };
    const finish = (commit) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("keydown", onKey, true);
      if (!started) return;
      cancelAnimationFrame(raf);
      ghost.remove(); line.remove();
      frame.classList.remove("photo-frame--dragging");
      document.body.classList.remove("photo-dragging");
      justDraggedRef.current = true; // swallow the click that follows the drop
      setTimeout(() => { justDraggedRef.current = false; }, 0);
      if (commit && drop) onMovePhoto(src, drop.src, drop.after);
    };
    const onUp = () => finish(true);
    const onCancel = () => finish(false);
    const onKey = (ev) => { if (ev.key === "Escape" && started) { ev.stopPropagation(); finish(false); } };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("keydown", onKey, true);
  }, [photoPickMode, onMovePhoto]);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const isMobile = useIsMobile();
  const isTouch = useIsTouch();
  /* edit mode is a desktop authoring tool: the mobile gallery is always in view mode */
  const pickMode = photoPickMode && !isMobile;
  const showSmoothEye = !pickMode && !isTouch;
  const openLightbox = useCallback((src) => setLightboxSrc(src), []);
  const closeLightbox = useCallback(() => setLightboxSrc(null), []);
  const reducedMotion = useRef(
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const stopSmooth = useCallback(() => {
    const s = smoothRef.current;
    if (s.raf) cancelAnimationFrame(s.raf);
    s.raf = null;
  }, []);

  const runSmoothScroll = useCallback(() => {
    const el = scrollRef.current;
    const s = smoothRef.current;
    if (!el || s.raf) return;
    const ease = reducedMotion.current ? 1 : 0.14;

    const step = () => {
      if (!scrollRef.current) {
        s.raf = null;
        return;
      }
      const target = s.target ?? el.scrollLeft;
      const diff = target - el.scrollLeft;
      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = target;
        s.raf = null;
        return;
      }
      el.scrollLeft += diff * ease;
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }, []);

  const setScrollTarget = useCallback((next) => {
    const el = scrollRef.current;
    if (!el) return;
    const s = smoothRef.current;
    const base = s.target ?? el.scrollLeft;
    s.target = clampPhotoScroll(el, base + next);
    if (reducedMotion.current) {
      el.scrollLeft = s.target;
      return;
    }
    runSmoothScroll();
  }, [runSmoothScroll]);

  const selectCamera = useCallback((i) => {
    if (i < 0 || i >= PHOTO_CAMERAS.length) return;
    onCameraChange(i);
  }, [onCameraChange]);

  /* Switching camera: the current photos slide out the way the cameras move, then the new set slides in.
     Edits inside the same camera (reorder, delete) swap in place, without the transition. */
  const [shown, setShown] = useState({ index: cameraIndex, groups: photoGroups });
  const [setPhase, setSetPhase] = useState("idle"); // idle | out | in
  const shownRef = useRef(shown);
  shownRef.current = shown;
  const slideDir = useRef(1);
  const phaseTimers = useRef([]);
  useEffect(() => () => phaseTimers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const cur = shownRef.current;
    phaseTimers.current.forEach(clearTimeout);
    phaseTimers.current = [];
    if (cur.index === cameraIndex) {
      /* same camera as what is on screen (an edit, or the user switched back mid-transition) */
      setSetPhase("idle");
      if (cur.groups !== photoGroups) setShown({ index: cameraIndex, groups: photoGroups });
      return;
    }
    slideDir.current = cameraIndex > cur.index ? 1 : -1;
    const swap = () => {
      const el = scrollRef.current;
      if (el) {
        stopSmooth();
        smoothRef.current.target = null;
        el.scrollLeft = 0;
      }
      /* mobile: the page itself scrolls — bring the camera picker back into view (hidden by the fade) */
      if (!el && window.scrollY > 0) window.scrollTo({ top: 0, behavior: "auto" });
      setShown({ index: cameraIndex, groups: photoGroups });
    };
    if (reducedMotion.current) { swap(); return; }
    setSetPhase("out");
    phaseTimers.current = [
      setTimeout(() => { swap(); setSetPhase("in"); }, 260),
      setTimeout(() => setSetPhase("idle"), 260 + 520),
    ];
  }, [cameraIndex, photoGroups, stopSmooth]);
  const activeGroups = shown.groups;

  /* up / down arrow keys switch camera */
  useEffect(() => {
    if (isMobile) return; /* mobile page scrolls vertically: leave arrow keys to the browser */
    const onKey = (e) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      if (lightboxSrc) return;
      e.preventDefault();
      selectCamera(cameraIndex + (e.key === "ArrowUp" ? -1 : 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cameraIndex, lightboxSrc, selectCamera, isMobile]);

  /* lock body scroll while this view is mounted (desktop only — on mobile the page scrolls) */
  useDesktopViewScrollLock();
  useEffect(() => () => stopSmooth(), [stopSmooth]);

  /* vertical wheel → eased horizontal scroll */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        setScrollTarget(e.deltaY * 1.15);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [setScrollTarget, isMobile]);

  if (isMobile) {
    return (
      <PhotoMobileGallery
        groups={activeGroups}
        photoEdits={photoEdits}
        galleryVars={photoGalleryStyleVars(photoGalleryStyle)}
        cameraIndex={cameraIndex}
        onCameraChange={selectCamera}
        setPhase={setPhase}
        dir={slideDir.current}
        lightboxSrc={lightboxSrc}
        openLightbox={openLightbox}
        closeLightbox={closeLightbox}
      />
    );
  }

  return (
    <div
      className={`photography-view${showSmoothEye ? " photography-view--smooth-eye" : ""}`}
      style={{
        ...photoGalleryStyleVars(photoGalleryStyle),
        height: "calc(100vh - var(--photo-header-h))",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <PhotoEyeCursor
        enabled={showSmoothEye}
        scrollRef={scrollRef}
        lightboxOpen={!!lightboxSrc}
      />

      {/* ── horizontal photo strip ── */}
      <div
        ref={scrollRef}
        className="photo-hscroll"
        style={{
          flex: 1,
          overflowX: "auto",
          overflowY: "hidden",
          display: "flex",
          alignItems: "stretch",
          gap: "clamp(24px, 3.5vw, 52px)",
          paddingTop: "var(--photo-strip-py)",
          paddingBottom: "var(--photo-strip-py)",
          paddingLeft: "clamp(10px, 1.8vw, 20px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div
          className="photo-camera-intro"
          style={{
            flexShrink: 0,
            alignSelf: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingRight: "clamp(4px, 0.8vw, 10px)",
          }}
        >
          <PhotoCameraPicker
            cameras={PHOTO_CAMERAS}
            activeIndex={cameraIndex}
            onChange={selectCamera}
          />
        </div>

        <div
          className={`photo-strip-set photo-strip-set--${setPhase}`}
          style={{ "--dir": slideDir.current }}
        >
        {activeGroups.length === 0 && (
          <div style={{ flexShrink: 0, alignSelf: "center", paddingLeft: "clamp(16px, 3vw, 48px)" }}>
            <Mono style={{ color: "var(--ink-3)" }}>Photos coming soon</Mono>
          </div>
        )}

        {activeGroups.map((group, gi) => (
          <div
            key={gi}
            style={{
              display: "flex",
              gap: "18px",
              flexShrink: 0,
              alignItems: "stretch",
              alignSelf: "stretch",
            }}
          >
            {group.cols.map((col, ci) => (
              <div key={ci} style={{ display: "flex", flexDirection: "column", gap: "18px", alignSelf: "stretch" }}>
                {col.map((photo, pi) => {
                  const selected = photo.src === selectedPhotoSrc;
                  return (
                    <button
                      key={pi}
                      type="button"
                      className={`photo-frame${pickMode && selected ? " photo-frame--selected" : ""}`}
                      aria-label={pickMode ? `Select ${photo.src.split("/").pop()}` : "View photo"}
                      aria-pressed={pickMode ? selected : undefined}
                      data-photo-src={photo.src}
                      onPointerDown={pickMode ? (e) => startPhotoDrag(e, photo.src) : undefined}
                      onClick={pickMode ? (e) => {
                        e.stopPropagation();
                        if (justDraggedRef.current) return;
                        onSelectPhoto?.(photo.src);
                      } : (e) => {
                        e.stopPropagation();
                        openLightbox(photo.src);
                      }}
                      style={{
                        padding: 0,
                        border: "none",
                        background: "none",
                        cursor: pickMode ? "grab" : "none",
                        touchAction: pickMode ? "none" : undefined,
                        flexShrink: 0,
                        /* hug the photo: a narrower frame in a stacked column must not stretch to the wider one */
                        alignSelf: "flex-start",
                      }}
                    >
                      <PhotoGalleryFrame
                        photo={photo}
                        colLength={photo.colLength || col.length}
                        runtimeEdits={photoEdits?.[photo.src]}
                      />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
        </div>
      </div>

      {/* ── bottom nav ── */}
      <nav style={{
        padding: "10px clamp(24px, 5vw, 80px)",
        display: "flex",
        gap: "clamp(18px, 3vw, 40px)",
        justifyContent: "center",
        flexWrap: "wrap",
        borderTop: "1px solid var(--line)",
        flexShrink: 0,
      }}>
        {PHOTO_CAMERAS.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className="photo-nav-item"
            onClick={() => selectCamera(i)}
            aria-current={i === cameraIndex ? "true" : undefined}
            style={{
              all: "unset",
              fontFamily: "var(--font-meta)",
              fontSize: "0.62rem",
              letterSpacing: "var(--meta-tracking)",
              textTransform: "var(--meta-transform)",
              color: i === cameraIndex ? "var(--ink)" : "var(--ink-3)",
              cursor: "pointer",
            }}>{c.label}</button>
        ))}
      </nav>

      {lightboxSrc && (isTouch
        /* touch screens >= 1024 (iPad): swipeable lightbox with prev/next */
        ? <PhotoLightboxMobile src={lightboxSrc} items={flattenPhotoList(activeGroups).map((p) => p.src)} onNavigate={openLightbox} onClose={closeLightbox} />
        : <PhotoLightbox src={lightboxSrc} onClose={closeLightbox} />)}

    </div>
  );
}

/* ============================================================
   PHOTO MODE TOGGLE  (bottom-left View / Edit switch)
   ============================================================ */
const IconEye = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconEdit = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

function PhotoModeToggle({ photoPickMode, setPhotoPickMode }) {
  return (
    <div className="photo-mode-toggle" role="group" aria-label="Gallery mode">
      <button
        type="button"
        className={`photo-mode-btn${!photoPickMode ? " photo-mode-btn--active" : ""}`}
        onClick={() => setPhotoPickMode(false)}
        aria-label="View mode"
        title="View photos"
      >
        <IconEye />
        <span>View</span>
      </button>
      <button
        type="button"
        className={`photo-mode-btn${photoPickMode ? " photo-mode-btn--active" : ""}`}
        onClick={() => setPhotoPickMode(true)}
        aria-label="Edit mode"
        title="Edit photos"
      >
        <IconEdit />
        <span>Edit</span>
      </button>
    </div>
  );
}

/* ============================================================
   PHOTO TWEAKS (Tweaks panel controls)
   ============================================================ */
function photoFileName(src) {
  return src.split("/").pop();
}

function PhotoEditorPanel({
  camera,
  galleryImages,
  setGalleryImages,
  photoList,
  photoEdits,
  setPhotoEdits,
  photoPickMode,
  setPhotoPickMode,
  selectedPhotoSrc,
  setSelectedPhotoSrc,
  photoGalleryStyle,
  setPhotoGalleryStyle,
}) {
  const [open, setOpen] = useState(true);
  const [swapTarget, setSwapTarget] = useState("");
  const photo = photoList.find((p) => p.src === selectedPhotoSrc) || photoList[0];
  const src = photo?.src;
  const galleryIdx = src ? galleryImages.indexOf(src) : -1;
  const edits = photoEdits || {};
  const cur = photo ? effectivePhotoEdit(photo, edits[src]) : null;
  const galleryStyle = { ...PHOTO_GALLERY_STYLE_DEFAULTS, ...photoGalleryStyle };

  const patchGalleryStyle = (patch) => {
    setPhotoGalleryStyle((prev) => ({ ...prev, ...patch }));
  };

  const movePhoto = (delta) => {
    if (galleryIdx < 0) return;
    const next = moveGalleryImage(galleryImages, galleryIdx, galleryIdx + delta);
    if (next !== galleryImages) setGalleryImages(next);
  };

  const swapPhoto = (otherSrc) => {
    if (!otherSrc || galleryIdx < 0) return;
    const otherIdx = galleryImages.indexOf(otherSrc);
    if (otherIdx < 0) return;
    setGalleryImages(moveGalleryImage(galleryImages, galleryIdx, otherIdx));
    setSwapTarget("");
  };

  const deletePhoto = () => {
    if (galleryIdx < 0 || galleryImages.length <= 1) return;
    const name = photoFileName(src);
    if (!window.confirm(`Remove ${name} from the gallery?`)) return;
    const next = removeGalleryImage(galleryImages, galleryIdx);
    setGalleryImages(next);
    setPhotoEdits((prev) => {
      const cleaned = { ...prev };
      delete cleaned[src];
      return cleaned;
    });
    setSelectedPhotoSrc(next[Math.min(galleryIdx, next.length - 1)]);
  };

  const copyGalleryOrder = () => {
    // Flow cameras: one row per photo with its size and any crop/frame changes, so this button alone saves the layout.
    const rows = camera?.flow ? galleryImages.map((s) => {
      const p = photoList.find((x) => x.src === s) || { src: s, ar: camera.aspects?.[s] ?? 1.5 };
      const e = effectivePhotoEdit(p, edits[s]);
      const base = photoDefaults(p);
      const row = { src: s, size: e.size };
      if (e.ar !== base.ar) row.ar = e.ar;
      if (e.posX !== 50) row.posX = e.posX;
      if (e.posY !== 50) row.posY = e.posY;
      if ((e.zoom ?? 1) !== 1) row.zoom = e.zoom;
      if ((e.frameH ?? 100) !== 100) row.frameH = e.frameH;
      return row;
    }) : galleryImages;
    const text = JSON.stringify(rows, null, 2);
    navigator.clipboard?.writeText(text).catch(() => {});
    window.prompt("Copy gallery order (Ctrl+C):", text);
  };

  const patchPhoto = (patchOrFn) => {
    if (!src) return;
    setPhotoEdits((prev) => {
      const merged = effectivePhotoEdit(photo, prev[src]);
      const patch = typeof patchOrFn === "function" ? patchOrFn(merged) : patchOrFn;
      return { ...prev, [src]: { ...(prev[src] || {}), ...patch } };
    });
  };

  const resetPhoto = () => {
    if (!src) return;
    setPhotoEdits((prev) => {
      const next = { ...prev };
      delete next[src];
      return next;
    });
  };

  const copyAllEdits = () => {
    const payload = photoList.map((p) => {
      const e = effectivePhotoEdit(p, edits[p.src]);
      const base = photoDefaults(p);
      const changed =
        e.posX !== base.posX || e.posY !== base.posY || (e.zoom ?? 1) !== (base.zoom ?? 1) ||
        (e.frameH ?? 100) !== 100 || e.ar !== base.ar ||
        (camera?.flow && (e.size !== base.size || e.size !== (PHOTO_EDITS[p.src]?.size ?? "half")));
      if (!changed) return null;
      const row = { file: photoFileName(p.src), src: p.src, ar: e.ar };
      if (camera?.flow) row.size = e.size;
      if (e.posX !== 50) row.posX = e.posX;
      if (e.posY !== 50) row.posY = e.posY;
      if ((e.zoom ?? 1) !== 1) row.zoom = e.zoom ?? 1;
      if ((e.frameH ?? 100) !== 100) row.frameH = e.frameH ?? 100;
      return row;
    }).filter(Boolean);
    const text = JSON.stringify(payload, null, 2);
    navigator.clipboard?.writeText(text).catch(() => {});
    window.prompt("Copy your photo edits (Ctrl+C):", text);
  };

  if (!photo || !cur || galleryImages.length === 0) return null;

  if (!open) {
    return (
      <button
        type="button"
        className="photo-editor-toggle"
        onClick={() => setOpen(true)}
        aria-label="Open photo editor"
      >
        Edit photos
      </button>
    );
  }

  return (
    <div
      className="photo-editor-panel"
      data-omelette-chrome=""
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
    >
      <div className="photo-editor-panel__hd">
        <b>Photo editor</b>
        <button
          type="button"
          className="twk-x"
          aria-label="Close photo editor"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
      </div>
      <div className="photo-editor-panel__body">
        <p className="photo-editor-panel__hint">
          {camera?.flow ?
          <>Editing <b>{camera.label}</b>. Drag photos to reorder, pick each photo's size and crop, then use "Copy gallery (order + sizes)" to save everything.</> :
          camera?.layout ?
          <>Editing <b>{camera.label}</b>. Adjust crop and order, then use "Copy all edits" / "Copy gallery order" to save them.</> :
          <>Frames fill the screen below the header. Adjust crop, then copy edits and run
          <code style={{ fontSize: "10px" }}> npm run bake-photos</code> to save real crops.</>}
        </p>
        <TweakToggle label="Click photo to select" value={photoPickMode}
          onChange={setPhotoPickMode} />

        <TweakSection label="All photos" />
        <TweakToggle label="Shadow" value={galleryStyle.shadow}
          onChange={(v) => patchGalleryStyle({ shadow: v })} />
        {galleryStyle.shadow &&
        <TweakSlider label="Shadow strength" value={galleryStyle.shadowAmount}
          min={0} max={100} unit="%"
          onChange={(v) => patchGalleryStyle({ shadowAmount: v })} />
        }
        <TweakToggle label="Rounded corners" value={galleryStyle.rounded}
          onChange={(v) => patchGalleryStyle({ rounded: v })} />
        {galleryStyle.rounded &&
        <TweakSlider label="Corner radius" value={galleryStyle.cornerRadius}
          min={0} max={24} unit="px"
          onChange={(v) => patchGalleryStyle({ cornerRadius: v })} />
        }

        <TweakSelect label="Photo" value={src}
          options={galleryImages.map((s, i) => ({
            value: s,
            label: `${i + 1}. ${photoFileName(s)}`,
          }))}
          onChange={setSelectedPhotoSrc} />

        <TweakSection label="Gallery order" />
        <p className="photo-editor-panel__hint" style={{ margin: "0 0 4px" }}>
          {galleryIdx >= 0 ? `Position ${galleryIdx + 1} of ${galleryImages.length}` : ""}
        </p>
        <div className="photo-editor-panel__row-btns">
          <TweakButton label="Move earlier" secondary
            onClick={() => movePhoto(-1)} />
          <TweakButton label="Move later" secondary
            onClick={() => movePhoto(1)} />
        </div>
        {galleryImages.length > 1 &&
        <TweakSelect label="Swap with" value={swapTarget}
          options={[
            { value: "", label: "Choose photo…" },
            ...galleryImages
              .flatMap((s, i) => s === src ? [] : [{
                value: s,
                label: `${i + 1}. ${photoFileName(s)}`,
              }]),
          ]}
          onChange={(v) => {
            if (v) swapPhoto(v);
            setSwapTarget("");
          }} />
        }
        <TweakButton label="Delete from gallery" secondary onClick={deletePhoto} />
        <TweakButton label={camera?.flow ? "Copy gallery (order + sizes)" : "Copy gallery order"} secondary onClick={copyGalleryOrder} />

        <TweakSection label="Crop" />
        <TweakSlider label="Horizontal" value={cur.posX} min={0} max={100} unit="%"
          onChange={(v) => patchPhoto({ posX: v })} />
        <TweakSlider label="Vertical" value={cur.posY} min={0} max={100} unit="%"
          onChange={(v) => patchPhoto({ posY: v })} />
        <TweakSlider label="Zoom" value={Math.round((cur.zoom ?? 1) * 100) / 100} min={1} max={1.4} step={0.01}
          onChange={(v) => patchPhoto({ zoom: v })} />

        <TweakSection label="Frame" />
        {camera?.flow &&
        <TweakRadio label="Size" value={cur.size}
          options={[
            { value: "full", label: "Full height" },
            { value: "half", label: "Half (stacked)" },
          ]}
          onChange={(v) => patchPhoto({ size: v })} />
        }
        <TweakSlider label="Frame height" value={cur.frameH ?? 100} min={40} max={100} unit="%"
          onChange={(v) => patchPhoto({ frameH: v })} />
        <TweakSlider label="Frame width" value={Math.round(cur.ar * 100) / 100} min={0.5} max={1.8} step={0.01}
          onChange={(v) => patchPhoto({ ar: v })} />

        <TweakButton label="Reset this photo" secondary onClick={resetPhoto} />
        <TweakButton label="Copy all edits" onClick={copyAllEdits} />
      </div>
    </div>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
function EducationItem({ entry, indent, style }) {
  return (
    <div className="about-education__item" style={style}>
      <div className="about-education__row">
        {entry.logo &&
        <div className="about-education__logo">
          <img
            src={entry.logo}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </div>
        }
        <h3 className="about-education__degree">{entry.degree}</h3>
      </div>
      <Mono className="about-education__school">
        {entry.issued ? `${entry.school} · ${entry.issued}` : entry.school}
      </Mono>
      {entry.courses?.length > 0 &&
      <ul
        className="about-education__courses"
        style={indent ? { paddingLeft: indent } : undefined}
      >
        {entry.courses.map((course) =>
        <li key={course}>{course}</li>
        )}
      </ul>
      }
    </div>);
}

function CertFilterBtn({ active, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={active ? "about-cert-filter about-cert-filter--active" : "about-cert-filter"}
      style={{
        all: "unset",
        cursor: "pointer",
        fontFamily: "var(--font-meta)",
        fontSize: "0.6rem",
        letterSpacing: "var(--meta-tracking)",
        textTransform: "var(--meta-transform)",
        padding: "5px 9px",
        borderRadius: "6px",
        border: `1px solid ${active ? "var(--accent)" : "var(--line-soft)"}`,
        background: active ? "oklch(0.97 var(--tone-c) var(--tone-h))" : "transparent",
        color: active ? "var(--ink)" : "var(--ink-3)",
        transition: "border-color .2s ease, color .2s ease, background .2s ease"
      }}
    >{label}</button>);
}

const MOBILE_CERT_LIMIT = 6;

function CertificationsSection() {
  const [certs, setCerts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loadError, setLoadError] = useState(false);
  const isMobile = useIsMobile();
  const [showAllCerts, setShowAllCerts] = useState(false);
  const certsRootRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetch("certifications.json")
      .then((res) => {
        if (!res.ok) throw new Error("not found");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data) && data.length) {
          setCerts(data.map((c) => ({
            courses: [],
            category: c.category || inferCertCategory(c.degree),
            ...c,
            logo: certLogoForSchool(c.school, c.logo)
          })));
          setLoadError(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => { cancelled = true; };
  }, []);

  const filterCounts = useMemo(() => {
    const counts = { all: certs.length, data: 0, code: 0, ux: 0 };
    for (const c of certs) {
      if (c.category === "data") counts.data += 1;
      if (c.category === "code") counts.code += 1;
      if (c.category === "ux") counts.ux += 1;
    }
    return counts;
  }, [certs]);

  const filteredCerts = useMemo(() => {
    if (filter === "all") return certs;
    return certs.filter((c) => c.category === filter);
  }, [certs, filter]);

  // Mobile: a long single page, so only the first few certifications show until "Show all".
  const certsCollapsed = isMobile && !showAllCerts && filteredCerts.length > MOBILE_CERT_LIMIT;
  const visibleCerts = certsCollapsed ? filteredCerts.slice(0, MOBILE_CERT_LIMIT) : filteredCerts;
  const toggleShowAllCerts = () => {
    if (showAllCerts) {
      const root = certsRootRef.current;
      if (root && root.getBoundingClientRect().top < 0) {
        root.scrollIntoView({ block: "start", behavior: "auto" });
      }
    }
    setShowAllCerts((v) => !v);
  };

  return (
    <div ref={certsRootRef} className="about-certifications" style={{
      display: "flex",
      flexDirection: "column",
      minHeight: 0,
      height: "100%"
    }}>
      <div className="about-certifications__head" style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: "12px",
        marginBottom: "clamp(14px, 2.5vw, 18px)",
        flexWrap: "wrap",
        flexShrink: 0
      }}>
        <Mono style={{ color: "var(--ink-3)" }}>
          Certifications{filteredCerts.length > 0 ?
          ` (${filteredCerts.length}${filter !== "all" ? ` · ${CERT_FILTERS.find((f) => f.id === filter)?.label}` : ""})` :
          ""}
        </Mono>
        <a
          href={CERTIFICATIONS_LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <Mono style={{ color: "var(--ink-2)" }}>LinkedIn →</Mono>
        </a>
      </div>

      {certs.length > 0 &&
      <div className="about-certifications__filters" style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "6px",
        marginBottom: "clamp(12px, 2vw, 16px)",
        flexShrink: 0
      }}>
        {CERT_FILTERS.map((f) =>
        <CertFilterBtn
          key={f.id}
          label={`${f.label} (${filterCounts[f.id] ?? 0})`}
          active={filter === f.id}
          onClick={(e) => {
            setFilter(f.id);
            // Mobile: the chip row scrolls sideways; bring a partly hidden chip fully into view.
            if (isMobile) e.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
          }}
        />
        )}
      </div>
      }

      {loadError && certs.length === 0 &&
      <p style={{
        margin: 0,
        fontSize: "0.88rem",
        lineHeight: 1.5,
        color: "var(--ink-2)"
      }}>
        Could not load certifications.json. Use a local server or check the file path.
      </p>
      }

      {certs.length === 0 && !loadError &&
      <p style={{
        margin: 0,
        fontSize: "0.88rem",
        lineHeight: 1.5,
        color: "var(--ink-2)"
      }}>Loading certifications…</p>
      }

      {filteredCerts.length === 0 && certs.length > 0 &&
      <p style={{
        margin: 0,
        fontSize: "0.88rem",
        lineHeight: 1.5,
        color: "var(--ink-2)"
      }}>No certifications in this category.</p>
      }

      {filteredCerts.length > 0 &&
      <div
        key={isMobile ? filter : undefined}
        className="about-certifications__scroll"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          display: "grid",
          gap: "clamp(16px, 2.5vw, 20px)",
          paddingRight: "6px",
          overscrollBehavior: "contain"
        }}
      >
        {visibleCerts.map((entry) =>
        <EducationItem key={entry.degree} entry={entry} />
        )}
      </div>
      }

      {isMobile && filteredCerts.length > MOBILE_CERT_LIMIT &&
      <button
        type="button"
        className="about-cert-more"
        aria-expanded={!certsCollapsed}
        onClick={toggleShowAllCerts}
      >
        {certsCollapsed ? `Show all (${filteredCerts.length})` : "Show fewer"}
        <span className="about-cert-more__icon" aria-hidden="true">{certsCollapsed ? "+" : "−"}</span>
      </button>
      }

      {isMobile &&
      <a
        className="about-linkedin"
        href={CERTIFICATIONS_LINKEDIN}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="about-linkedin__label">Verify certifications on LinkedIn</span>
        <span className="about-linkedin__arrow" aria-hidden="true">→</span>
      </a>
      }
    </div>);
}

function useFitColumnText(contentRef, containerRef, { minPx = 11, maxPxCap = 140, maxPxRatio = 0.52, minMaxPx = 36, fillRatio = 1, enabled = true } = {}) {
  useEffect(() => {
    const content = contentRef.current;
    const box = containerRef.current;
    if (!content || !box) return;
    // Mobile: columns stack and grow with their content, so fixed fluid sizes from CSS apply instead.
    if (!enabled) {
      content.style.fontSize = "";
      return;
    }

    const fit = () => {
      const limit = box.clientHeight * fillRatio;
      if (limit < 8) return;

      const maxPx = Math.min(maxPxCap, Math.max(minMaxPx, limit * maxPxRatio));

      let lo = minPx;
      let hi = Math.ceil(maxPx);
      let best = minPx;

      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        content.style.fontSize = `${mid}px`;
        if (content.scrollHeight <= limit) {
          best = mid;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }

      let size = best;
      content.style.fontSize = `${size}px`;
      while (size + 0.5 <= maxPx) {
        content.style.fontSize = `${size + 0.5}px`;
        if (content.scrollHeight <= limit) size += 0.5;
        else {
          content.style.fontSize = `${size}px`;
          break;
        }
      }
    };

    const scheduleFit = () => requestAnimationFrame(fit);
    const ro = new ResizeObserver(scheduleFit);
    ro.observe(box);
    window.addEventListener("resize", scheduleFit);
    scheduleFit();
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) scheduleFit();
    });
    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener("resize", scheduleFit);
      content.style.fontSize = "";
    };
  }, [contentRef, containerRef, minPx, maxPxCap, maxPxRatio, minMaxPx, fillRatio, enabled]);
}

// Mobile About: one-shot in-view reveal for rows (title, bio, section labels, entries).
// Picks up rows mounted later (filter change, "Show all") and staggers rows entering together.
const ABOUT_REVEAL_SELECTOR = [
  ".about-page__title",
  ".about-view__bio",
  ".about-view__education-block > span",
  ".about-view__professional-certs > span",
  ".about-education__item",
  ".about-certifications__head",
  ".about-certifications__filters",
  ".about-cert-more",
  ".about-linkedin"
].join(",");

function useAboutMobileReveal(rootRef, enabled) {
  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root || typeof IntersectionObserver === "undefined") return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    root.classList.add("about-reveal-on");
    const timers = new Set();
    const io = new IntersectionObserver((entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      entering.forEach((e, i) => {
        const el = e.target;
        el.style.transitionDelay = `${Math.min(i, 8) * 55}ms`;
        el.classList.add("is-in");
        io.unobserve(el);
        const t = setTimeout(() => {
          timers.delete(t);
          el.style.transitionDelay = "";
        }, 1300);
        timers.add(t);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });

    const scan = () => {
      root.querySelectorAll(ABOUT_REVEAL_SELECTOR).forEach((el) => {
        if (el.dataset.aboutReveal) return;
        el.dataset.aboutReveal = "1";
        io.observe(el);
      });
    };
    // Rows removed by a filter change / "Show fewer" are unobserved; new rows are picked up.
    const unobserveRemoved = (node) => {
      if (node.nodeType !== 1) return;
      if (node.dataset.aboutReveal) io.unobserve(node);
      node.querySelectorAll("[data-about-reveal]").forEach((el) => io.unobserve(el));
    };
    scan();
    const mo = new MutationObserver((records) => {
      records.forEach((r) => r.removedNodes.forEach(unobserveRemoved));
      scan();
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
      io.disconnect();
      mo.disconnect();
      root.classList.remove("about-reveal-on");
      root.querySelectorAll("[data-about-reveal]").forEach((el) => {
        delete el.dataset.aboutReveal;
        el.classList.remove("is-in");
        el.style.transitionDelay = "";
      });
    };
  }, [rootRef, enabled]);
}

function AboutView() {
  const bioRef = useRef(null);
  const bioWrapRef = useRef(null);
  const educationBoxRef = useRef(null);
  const educationContentRef = useRef(null);
  const aboutPageRef = useRef(null);
  const isMobile = useIsMobile();
  useFitColumnText(bioRef, bioWrapRef, {
    fillRatio: 0.68,
    maxPxCap: 88,
    maxPxRatio: 0.36,
    minMaxPx: 26,
    enabled: !isMobile
  });
  useFitColumnText(educationContentRef, educationBoxRef, {
    minPx: 7,
    maxPxCap: 20,
    maxPxRatio: 0.125,
    minMaxPx: 10,
    enabled: !isMobile
  });
  useAboutMobileReveal(aboutPageRef, isMobile);

  // Desktop: single-viewport columns with internal scroll. Mobile: the page scrolls naturally.
  useDesktopViewScrollLock();

  return (
    <main ref={aboutPageRef} className="about-page" style={{
      boxSizing: "border-box",
      height: "calc(100vh - var(--site-header-h))",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      width: "100%",
      padding: "clamp(12px, 1.8vh, 20px) var(--content-pad-x) clamp(16px, 2.5vh, 28px)",
      maxWidth: "var(--content-maxw)",
      margin: "0 auto"
    }}>
      <div className="about-view" style={{
        flex: 1,
        minHeight: 0,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.65fr) minmax(220px, 1fr) minmax(260px, 1fr)",
        columnGap: "var(--about-col-gap)",
        alignItems: "stretch"
      }}>
        <div className="about-view__bio-col">
          <h2 className="about-page__title">About</h2>
          <div ref={bioWrapRef} className="about-view__bio-wrap">
          <p ref={bioRef} className="about-view__bio">
            I&rsquo;m Franco, a Fraud Prevention Analyst.
            <br /><br />
            I have studied AI, digitalization and how modern businesses are built, but also appreciate the importance of experience design in everything&nbsp;I&nbsp;do.
            <br /><br />
            I also love learning a lot of new stuff.
          </p>
          </div>
        </div>
        <aside className="about-view__education" style={{
          borderLeft: "1px solid var(--line-soft)",
          paddingLeft: "clamp(20px, 3vw, 32px)"
        }}>
          <div ref={educationBoxRef} className="about-view__education-box">
            <div ref={educationContentRef} className="about-view__education-fit">
              <section className="about-view__education-block">
                <Mono className="about-education__section-label">Education</Mono>
                <div className="about-education">
                  {EDUCATION.map((entry) =>
                  <EducationItem
                    key={entry.degree}
                    entry={entry}
                    indent={entry.logo ? "var(--edu-text-indent)" : undefined}
                  />
                  )}
                </div>
              </section>
              <section className="about-view__professional-certs">
                <Mono className="about-education__section-label">Professional certifications</Mono>
                <div className="about-education">
                  {PROFESSIONAL_CERTIFICATIONS.map((entry) =>
                  <EducationItem
                    key={entry.degree}
                    entry={entry}
                    indent={entry.logo ? "var(--edu-text-indent)" : undefined}
                  />
                  )}
                </div>
              </section>
            </div>
          </div>
        </aside>
        <aside className="about-view__certs" style={{
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          borderLeft: "1px solid var(--line-soft)",
          paddingLeft: "clamp(20px, 3vw, 32px)"
        }}>
          <CertificationsSection />
        </aside>
      </div>
    </main>);

}

/* ============================================================
   FOOTER
   ============================================================ */
function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.065 2.065 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function Footer({ current = null, onNavigate }) {
  /* mobile only: a small site nav, since the landing has no header */
  const isMobile = useIsMobile();
  const showNav = isMobile && typeof onNavigate === "function";
  return (
    <footer className="site-footer" style={{
      padding: "40px var(--pad-x)", borderTop: "1px solid var(--line)",
      display: "flex", flexWrap: "wrap", gap: "16px",
      alignItems: "center", justifyContent: "space-between"
    }}>
      {showNav &&
        <nav className="site-footer__nav" aria-label="Site">
          {NAV.map((item) => {
            const active = current === item;
            return (
              <button
                key={item}
                type="button"
                className={"site-footer__nav-link" + (active ? " is-active" : "")}
                aria-current={active ? "page" : undefined}
                onClick={() => active
                  ? window.scrollTo({ top: 0, behavior: "smooth" })
                  : onNavigate(item)}>
                {NAV_LABELS[item] || item}
              </button>);
          })}
        </nav>}
      <Mono>Franco Galluzzo</Mono>
      <div style={{ display: "flex", gap: "22px", flexWrap: "wrap", alignItems: "center" }}>
        <a
          className="site-footer__link"
          href={LINKEDIN_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: "var(--ink-2)"
          }}
        >
          <LinkedInIcon />
          <Mono style={{ color: "inherit" }}>LinkedIn</Mono>
        </a>
      </div>
    </footer>);

}

/* ============================================================
   APP
   ============================================================ */
/* deep link #/project/<slug>: read before the first paint so the landing never flashes */
const projectFromLocationHash = () => {
  if (typeof window === "undefined") return null;
  const h = window.location.hash || "";
  if (!h.startsWith("#/project/")) return null;
  let slug = h.slice("#/project/".length);
  try { slug = decodeURIComponent(slug); } catch (e) {}
  slug = slug.replace(/\/+$/, "");
  return PROJECTS.find((p) => p.slug === slug) || null;
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [view, setView] = useState("Projects");
  const [activeProject, setActiveProject] = useState(projectFromLocationHash);
  const isMobileFooter = useIsMobile(); /* About gets the footer below 1024px */
  const [cameraIndex, setCameraIndex] = useState(0);
  const [galleryByCamera, setGalleryByCamera] = useState(() =>
    Object.fromEntries(PHOTO_CAMERAS.map((c) => [c.id, c.images])));
  const [selectedPhotoSrc, setSelectedPhotoSrc] = useState(CAMARITA_IMAGES[0]);
  const activeCamera = PHOTO_CAMERAS[cameraIndex];
  const galleryImages = galleryByCamera[activeCamera.id];
  const setGalleryImages = useCallback((next) => {
    setGalleryByCamera((prev) => ({ ...prev, [activeCamera.id]: next }));
  }, [activeCamera.id]);
  const changeCamera = useCallback((i) => {
    setCameraIndex(i);
    setSelectedPhotoSrc(galleryByCamera[PHOTO_CAMERAS[i].id][0]);
  }, [galleryByCamera]);
  const [photoEdits, setPhotoEdits] = useState({});
  const [photoPickMode, setPhotoPickMode] = useState(false);
  const [photoGalleryStyle, setPhotoGalleryStyle] = useState(PHOTO_GALLERY_STYLE_DEFAULTS);
  const viewRef = useRef(view);
  viewRef.current = view;

  const photoGroups = useMemo(
    () => buildCameraGroups(activeCamera, galleryImages, photoEdits),
    [activeCamera, galleryImages, photoEdits]
  );
  /* drag-to-reorder in Edit mode: put `src` just before/after `targetSrc` */
  const movePhotoTo = useCallback((src, targetSrc, after) => {
    setGalleryByCamera((prev) => {
      const list = prev[activeCamera.id];
      if (src === targetSrc || !list.includes(src) || !list.includes(targetSrc)) return prev;
      const next = list.filter((s) => s !== src);
      next.splice(next.indexOf(targetSrc) + (after ? 1 : 0), 0, src);
      return { ...prev, [activeCamera.id]: next };
    });
    setSelectedPhotoSrc(src);
  }, [activeCamera.id]);
  const photoList = useMemo(
    () => flattenPhotoList(photoGroups),
    [photoGroups]
  );

  // page-transition state: null when idle, otherwise { label, phase }
  const [transition, setTransition] = useState(null);
  const transitionBusy = useRef(false);
  /* Optional landing spot for the next transition: a function returning the document Y to show
     once the new view has rendered (used on mobile to come back to the opened project card). */
  const landingScrollRef = useRef(null);
  const restoreScrollYRef = useRef(null);
  /* a popstate that arrived mid-transition is replayed once the transition ends */
  const pendingPopRef = useRef(false);
  const onPopRef = useRef(null);

  const runTransition = useCallback((label, apply, fontStyle) => {
    if (transitionBusy.current) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getLandingY = landingScrollRef.current;
    landingScrollRef.current = null;

    if (reduce) {
      apply();
      window.scrollTo({ top: 0, behavior: "auto" });
      if (getLandingY) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          window.scrollTo({ top: Math.max(0, Math.round(getLandingY() || 0)), behavior: "auto" });
        }));
      }
      return;
    }

    transitionBusy.current = true;
    const COVER = 560; // panel rises to cover the screen
    const HOLD = 110; // brief beat on the destination name
    const REVEAL = 620; // panel lifts away to reveal the new page

    setTransition({ label, phase: "cover", fontStyle });

    setTimeout(() => {
      apply();
      // Reset body.top to 0 while panel still covers screen so the reveal
      // always starts with the new page at the top, not the previous scroll offset.
      document.body.style.top = "0";
      window.scrollTo({ top: 0, behavior: "auto" });
      if (getLandingY) {
        // Still under the panel: once the new view has rendered, shift the (fixed) body so the
        // reveal already shows the landing spot; the unlock below then scrolls there for real.
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const y = Math.max(0, Math.round(getLandingY() || 0));
          restoreScrollYRef.current = y;
          if (document.body.style.position === "fixed") document.body.style.top = `-${y}px`;
          else window.scrollTo({ top: y, behavior: "auto" });
        }));
      }
      setTransition({ label, phase: "reveal", fontStyle });

      setTimeout(() => {
        setTransition(null);
        transitionBusy.current = false;
        if (pendingPopRef.current) {
          pendingPopRef.current = false;
          // let the unlock (body position/scroll restore) commit before replaying
          setTimeout(() => onPopRef.current && onPopRef.current(), 30);
        }
      }, REVEAL);
    }, COVER + HOLD);
  }, []);

  const VIEW_LABELS = { Projects: "Home", Photography: "Photos", About: "About" };

  const setViewAndTop = useCallback((v) => {
    if (v === view && !activeProject) return;
    if (transitionBusy.current) return;
    if (activeProject && (window.location.hash || "").startsWith("#/project/")) {
      if (projectEntryPushed.current && window.history.state && window.history.state.project) {
        // leave our own project entry first; the popstate handler performs the view change
        pendingViewRef.current = v;
        window.history.back();
        return;
      }
      try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
      projectEntryPushed.current = false;
    }
    runTransition(VIEW_LABELS[v] || v, () => {
      setActiveProject(null);
      setView(v);
    });
  }, [view, activeProject, runTransition]);

  const PROJECT_FONTS = {
    simul:   { fontFamily: '"Lora", Georgia, serif', fontWeight: 700, fontStyle: "normal" },
    fovere:  { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontStyle: "normal" },
    sportaz: { fontFamily: '"Montserrat", system-ui, sans-serif', fontWeight: 700, fontStyle: "italic" },
  };

  /* ---- Project history: #/project/<slug> entries so swipe-back / browser back close a project ---- */
  const PROJECT_HASH = "#/project/";
  const projectFromHash = projectFromLocationHash;
  const activeProjectRef = useRef(activeProject);
  activeProjectRef.current = activeProject;
  const projectEntryPushed = useRef(false);
  const pendingViewRef = useRef(null); /* header nav from a pushed project entry: view to show after Back */

  const openProject = useCallback((slug, fromHistory = false) => {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project || transitionBusy.current) return;
    if (project.detailHero) {
      // warm the banner so it is decoded by the time the panel lifts
      try {
        const pre = new Image();
        pre.decoding = "async";
        pre.src = encodeAssetPath(window.matchMedia(MQ_MOBILE).matches ? projectWebSrc(project.detailHero) : project.detailHero);
      } catch (e) {}
    }
    if (!fromHistory) {
      try {
        window.history.pushState({ project: slug }, "", PROJECT_HASH + slug);
        projectEntryPushed.current = true;
      } catch (e) {}
    }
    runTransition(project.title, () => {
      setActiveProject(project);
      setView("Projects");
    }, PROJECT_FONTS[slug] || null);
  }, [runTransition]);

  /* the actual close (transition back home); on mobile land on the card that was open */
  const closeProjectNow = useCallback(() => {
    if (transitionBusy.current) return; // never leave a landing spot behind for another transition
    const slug = activeProjectRef.current?.slug;
    if (slug && window.matchMedia(MQ_MOBILE).matches) {
      landingScrollRef.current = () => {
        const card = document.querySelector(`#work .project-media-wrap[data-project="${slug}"]`);
        const target = card?.closest("article") || card || document.getElementById("work");
        if (!target) return 0;
        const header = document.querySelector(".site-header");
        const pos = header ? getComputedStyle(header).position : "";
        const offset = (pos === "fixed" || pos === "sticky" ? header.offsetHeight : 0) + 24;
        // offsetTop chain: unaffected by the in-view reveal transform still on the card
        let top = 0;
        for (let el = target; el; el = el.offsetParent) top += el.offsetTop;
        return top - offset;
      };
    }
    runTransition("Home", () => {
      setActiveProject(null);
    });
  }, [runTransition]);

  /* in-page back buttons: pop our own history entry so the stack stays consistent */
  const closeProject = useCallback(() => {
    if (transitionBusy.current) return;
    if (projectEntryPushed.current && window.history.state && window.history.state.project) {
      window.history.back(); // popstate closes the project
      return;
    }
    if ((window.location.hash || "").startsWith(PROJECT_HASH)) {
      try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
    }
    closeProjectNow();
  }, [closeProjectNow]);

  /* popstate: only acts when the project in the URL differs from what is shown, so other
     entries (e.g. the photo lightbox's pushState) pass through untouched. */
  onPopRef.current = () => {
    if (transitionBusy.current) {
      pendingPopRef.current = true;
      return;
    }
    const target = projectFromHash();
    const current = activeProjectRef.current;
    const pendingView = pendingViewRef.current;
    if (pendingView && !target) {
      pendingViewRef.current = null;
      projectEntryPushed.current = false;
      runTransition(VIEW_LABELS[pendingView] || pendingView, () => {
        setActiveProject(null);
        setView(pendingView);
      });
      return;
    }
    if (target) {
      if (!current || current.slug !== target.slug) openProject(target.slug, true);
      return;
    }
    if (current) {
      projectEntryPushed.current = false;
      closeProjectNow();
    }
  };

  useEffect(() => {
    const onPop = () => onPopRef.current && onPopRef.current();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /* once: own the scroll position on Back (the transitions decide where to land),
     and drop an unknown #/project/<x> deep link */
  useEffect(() => {
    try {
      if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
      if ((window.location.hash || "").startsWith(PROJECT_HASH) && !projectFromHash()) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch (e) {}
  }, []);

  const showHeader = view !== "Projects" || activeProject !== null;
  const isPageTransitioning = transition !== null;

  /* Prevent scrollbar flicker / layout shift during page transitions.
     We intentionally leave html overflow untouched so scrollbar-gutter:stable
     keeps the gutter width reserved at all times — no layout shift when the
     panel lifts away. body position:fixed is enough to stop scrolling, and the
     full-viewport transition panel hides any visual during the swap. */
  useEffect(() => {
    if (!isPageTransitioning) return;

    const root = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;

    root.classList.add("page-transition-active");

    const prev = {
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width
    };

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      root.classList.remove("page-transition-active");
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.left = prev.bodyLeft;
      body.style.right = prev.bodyRight;
      body.style.width = prev.bodyWidth;
      // Mobile (< 1024px): About/Photography scroll as one natural page, so no body lock.
      body.style.overflow =
        (viewRef.current === "Photography" || viewRef.current === "About") &&
        !window.matchMedia(MQ_MOBILE).matches ? "hidden" : "";
      window.scrollTo({ top: restoreScrollYRef.current || 0, behavior: "auto" });
      restoreScrollYRef.current = null;
    };
  }, [isPageTransitioning]);

  // apply tweaks to CSS variables
  useEffect(() => {
    const root = document.documentElement.style;
    const fp = FONT_PAIRS[t.fontPair] || FONT_PAIRS.humanist;
    root.setProperty("--font-display", fp.display);
    root.setProperty("--font-body", fp.body);
    root.setProperty("--font-meta", fp.meta);
    root.setProperty("--meta-tracking", fp.tracking);
    root.setProperty("--meta-transform", fp.transform);

    const gt = GRAY_TONES[t.grayTone] || GRAY_TONES.neutral;
    root.setProperty("--tone-h", gt.h);
    root.setProperty("--tone-c", gt.c);

    const d = DENSITY[t.density] || DENSITY.comfortable;
    root.setProperty("--pad-x", d.padX);
    root.setProperty("--section-y", d.sectionY);
    root.setProperty("--gap", d.gap);
    root.setProperty("--hero-size", d.hero);
    document.body.style.fontSize = d.fs;

    root.setProperty("--accent", t.accent);
  }, [t.fontPair, t.grayTone, t.density, t.accent]);

  return (
    <div>
      {transition &&
      <div
        className={`page-transition page-transition--${transition.phase}`}
        aria-hidden="true">

        <div className="page-transition__panel">
          <span
            className="page-transition__label"
            style={transition.fontStyle || undefined}>
            {transition.label}
          </span>
        </div>
      </div>
      }
      {showHeader && <SiteHeader view={view} setView={setViewAndTop} />}
      <div key={view + (activeProject ? activeProject.slug : "") + t.layout} className="view-fade">
        {view === "Projects" && activeProject &&
        <ProjectDetailView project={activeProject} onBack={closeProject} />
        }
        {view === "Projects" && !activeProject &&
        <React.Fragment>
            <Hero layout={t.layout} setView={setViewAndTop} />
            <ProjectsView layout={t.layout} onOpenProject={openProject} />
          </React.Fragment>
        }
        {view === "Photography" &&
        <PhotographyView
          photoGroups={photoGroups}
          photoEdits={photoEdits}
          selectedPhotoSrc={selectedPhotoSrc}
          photoPickMode={photoPickMode}
          onSelectPhoto={setSelectedPhotoSrc}
          onMovePhoto={movePhotoTo}
          photoGalleryStyle={photoGalleryStyle}
          cameraIndex={cameraIndex}
          onCameraChange={changeCamera}
        />
        }
        {view === "About" && <AboutView />}
      </div>

      {view !== "Photography" && (view !== "About" || isMobileFooter) &&
        <Footer current={activeProject ? null : view} onNavigate={setViewAndTop} />}

      {view === "Photography" &&
      <PhotoModeToggle photoPickMode={photoPickMode} setPhotoPickMode={setPhotoPickMode} />
      }

      {view === "Photography" && photoPickMode &&
      <PhotoEditorPanel
        camera={activeCamera}
        galleryImages={galleryImages}
        setGalleryImages={setGalleryImages}
        photoList={photoList}
        photoEdits={photoEdits}
        setPhotoEdits={setPhotoEdits}
        photoPickMode={photoPickMode}
        setPhotoPickMode={setPhotoPickMode}
        selectedPhotoSrc={selectedPhotoSrc}
        setSelectedPhotoSrc={setSelectedPhotoSrc}
        photoGalleryStyle={photoGalleryStyle}
        setPhotoGalleryStyle={setPhotoGalleryStyle}
      />
      }

      <TweaksPanel>
        <TweakSection label="Type" />
        <TweakSelect label="Font pairing" value={t.fontPair}
        options={[
        { value: "humanist", label: "Warm humanist" },
        { value: "neutral", label: "Plain grotesk" },
        { value: "technical", label: "A little technical" }]
        }
        onChange={(v) => setTweak("fontPair", v)} />

        <TweakSection label="Layout" />
        <TweakSelect label="Direction" value={t.layout}
        options={[
        { value: "minimal", label: "Minimal" },
        { value: "editorial", label: "Editorial index" },
        { value: "statement", label: "Big statement" }]
        }
        onChange={(v) => setTweak("layout", v)} />
        <TweakRadio label="Density" value={t.density}
        options={["compact", "comfortable", "airy"]}
        onChange={(v) => setTweak("density", v)} />

        <TweakSection label="Tone" />
        <TweakColor label="Accent" value={t.accent}
        options={["#F59425", "#111111", "#5B6B82", "#B4452F"]}
        onChange={(v) => setTweak("accent", v)} />
        <TweakRadio label="Grays" value={t.grayTone}
        options={["cool", "neutral", "warm"]}
        onChange={(v) => setTweak("grayTone", v)} />
      </TweaksPanel>
    </div>);

}

/* view fade-in */
const DEFAULT_PHOTO_FRAME_VARS = photoGalleryStyleVars(PHOTO_GALLERY_STYLE_DEFAULTS);
const styleEl = document.createElement("style");
styleEl.textContent = `
  :root {
    --project-block-w: 560px;
    --project-media-h: clamp(220px, 28vw, 390px);
    --project-detail-banner-max-h: clamp(120px, 18vw, 200px);
    --site-header-h: 56px;
    --content-pad-x: clamp(20px, 3vw, 48px);
    --content-maxw: min(100%, 1520px);
    --about-col-gap: clamp(20px, 3vw, 48px);
    --photo-header-h: 60px;
    --photo-nav-h: 48px;
    --photo-strip-base: clamp(14px, 2.2vh, 28px);
    --photo-frame-shadow: ${DEFAULT_PHOTO_FRAME_VARS["--photo-frame-shadow"]};
    --photo-frame-shadow-pad: ${DEFAULT_PHOTO_FRAME_VARS["--photo-frame-shadow-pad"]};
    --photo-strip-py: var(--photo-strip-base);
    --photo-chrome: calc(var(--photo-header-h) + var(--photo-nav-h));
    --photo-view-h: calc(100vh - var(--photo-chrome) - 2 * var(--photo-strip-py));
  }
  html, body {
    overflow-x: clip;
  }
  html {
    scrollbar-gutter: stable;
  }
  html.page-transition-active {
    background-color: oklch(0.97 var(--tone-c) var(--tone-h));
  }
  html.page-transition-active body {
    overflow: hidden !important;
  }
  .project-card-layout--detail-banner {
    width: 100%;
  }
  .project-media-wrap {
    box-shadow: var(--photo-frame-shadow, 0 2px 6px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.14));
  }
  .project-media-wrap--banner .project-media--banner {
    max-height: var(--project-detail-banner-max-h);
    width: 100%;
    height: auto;
  }
  .fovere-detail__hero {
    margin: 0;
    line-height: 0;
  }
  .fovere-detail__intro {
    margin-bottom: clamp(24px, 4vw, 40px);
    width: 100%;
    box-sizing: border-box;
  }
  .fovere-detail__blurb {
    width: 100%;
    max-width: none;
  }
  .fovere-detail__hero .project-media-wrap--banner {
    border-radius: 14px;
  }
  .fovere-cta {
    --fovere-teal: #0e7c86;
    padding: clamp(16px, 3vw, 36px) var(--pad-x) 0;
    max-width: var(--maxw);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: clamp(20px, 3vw, 30px);
  }
  .fovere-cta__line {
    margin: 0;
    max-width: 580px;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: clamp(1.2rem, 2.4vw, 1.6rem);
    letter-spacing: -0.02em;
    line-height: 1.3;
    color: var(--ink);
  }
  .fovere-cta__btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 16px;
    padding: 12px 20px 12px 13px;
    border-radius: 18px;
    text-decoration: none;
    color: var(--ink);
    background:
      linear-gradient(180deg, oklch(1 0 0) 0%, oklch(0.985 var(--tone-c) var(--tone-h)) 100%);
    border: 1px solid var(--line);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                border-color 0.35s ease;
    overflow: hidden;
  }
  .fovere-cta__btn::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(120deg, transparent 30%, color-mix(in oklab, var(--fovere-teal) 55%, transparent) 50%, transparent 70%);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
            mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.35s ease;
    pointer-events: none;
  }
  .fovere-cta__btn:hover {
    transform: translateY(-3px);
    border-color: color-mix(in oklab, var(--fovere-teal) 40%, var(--line));
  }
  .fovere-cta__btn:hover::before { opacity: 1; }
  .fovere-cta__icon-wrap {
    position: relative;
    width: 52px;
    height: 52px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
  }
  .fovere-cta__icon {
    position: relative;
    z-index: 1;
    width: 52px;
    height: 52px;
    border-radius: 13px;
    display: block;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .fovere-cta__sheen {
    position: absolute;
    z-index: 2;
    top: 0;
    left: 0;
    width: 52px;
    height: 52px;
    border-radius: 13px;
    overflow: hidden;
    pointer-events: none;
  }
  .fovere-cta__sheen::after {
    content: "";
    position: absolute;
    top: -60%;
    left: -120%;
    width: 60%;
    height: 220%;
    background: linear-gradient(100deg, transparent, oklch(1 0 0 / 0.75), transparent);
    transform: rotate(8deg);
    animation: fovereSheen 4.5s ease-in-out infinite;
  }
  .fovere-cta__btn:hover .fovere-cta__icon {
    transform: scale(1.08) rotate(-4deg);
  }
  .fovere-cta__text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.15;
  }
  .fovere-cta__kicker {
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink-2);
  }
  .fovere-cta__store {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--ink);
  }
  .fovere-cta__arrow {
    color: var(--fovere-teal);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .fovere-cta__btn:hover .fovere-cta__arrow {
    transform: translateX(4px);
  }
  @keyframes fovereSheen {
    0% { left: -120%; }
    22% { left: 140%; }
    100% { left: 140%; }
  }
  @media (prefers-reduced-motion: reduce) {
    .fovere-cta__sheen::after { animation: none; }
  }
  .fovere-story__phone--cutout {
    margin: 0 auto;
  }

  .project-story--alternating {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 0 var(--pad-x);
  }
  .project-story__row {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    column-gap: clamp(32px, 6vw, 96px);
    align-items: center;
    min-height: min(84vh, 760px);
    padding: clamp(36px, 6vh, 72px) 0;
  }
  .project-story__crop {
    width: 100%;
    aspect-ratio: 4 / 3;
    max-height: min(46vh, 420px);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.14);
  }
  .project-story__crop img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center;
    border-radius: 14px;
  }
  .project-story__copy {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .photography-view {
    --photo-strip-py: max(var(--photo-strip-base), var(--photo-frame-shadow-pad, 0px));
    --photo-view-h: calc(100vh - var(--photo-chrome) - 2 * var(--photo-strip-py));
  }
  .view-fade { animation: viewFade .42s cubic-bezier(.2,.7,.2,1); }
  @keyframes viewFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

  /* ============ PAGE TRANSITION (sweeping panel) ============ */
  .page-transition {
    position: fixed;
    inset: 0;
    z-index: 2000;
    overflow: hidden;
    pointer-events: all;
    overscroll-behavior: none;
  }
  .page-transition__panel {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background:
      radial-gradient(120% 80% at 50% 100%, oklch(0.90 var(--tone-c) var(--tone-h)) 0%, transparent 60%),
      oklch(0.97 var(--tone-c) var(--tone-h));
    will-change: transform;
  }
  /* leading accent edge that rides the panel up */
  .page-transition__panel::before,
  .page-transition__panel::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--accent);
    box-shadow: 0 0 18px 1px var(--accent);
  }
  .page-transition__panel::before { top: 0; }
  .page-transition__panel::after  { bottom: 0; }
  .page-transition__label {
    font-family: var(--font-display);
    font-weight: 600;
    letter-spacing: -0.02em;
    font-size: clamp(2.4rem, 8vw, 6rem);
    line-height: 1;
    color: oklch(0.12 var(--tone-c) var(--tone-h));
    will-change: transform, opacity;
  }
  .page-transition__label::after {
    content: ".";
    color: var(--accent);
  }

  /* --- cover phase: panel rises from the bottom to hide the screen --- */
  .page-transition--cover .page-transition__panel {
    transform: translateY(100%);
    animation: ptCover .56s cubic-bezier(.76,0,.24,1) forwards;
  }
  .page-transition--cover .page-transition__label {
    opacity: 0;
    animation: ptLabelIn .42s cubic-bezier(.2,.7,.2,1) .26s forwards;
  }
  @keyframes ptCover {
    from { transform: translateY(100%); }
    to   { transform: translateY(0); }
  }
  @keyframes ptLabelIn {
    from { opacity: 0; transform: translateY(26px); filter: blur(6px); }
    to   { opacity: 1; transform: translateY(0); filter: blur(0); }
  }

  /* --- reveal phase: panel lifts away off the top, unveiling the new page --- */
  .page-transition--reveal .page-transition__panel {
    transform: translateY(0);
    animation: ptReveal .62s cubic-bezier(.76,0,.24,1) forwards;
  }
  .page-transition--reveal .page-transition__label {
    opacity: 1;
    animation: ptLabelOut .34s cubic-bezier(.55,0,1,.45) forwards;
  }
  @keyframes ptReveal {
    from { transform: translateY(0); }
    to   { transform: translateY(-100%); }
  }
  @keyframes ptLabelOut {
    from { opacity: 1; transform: translateY(0); }
    to   { opacity: 0; transform: translateY(-30px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .view-fade { animation: none; }
  }
  .big-link {
    width: fit-content;
    max-width: 100%;
    color: var(--ink);
    transition: color 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .big-link:hover,
  .big-link:focus-visible {
    color: var(--accent);
  }

  .landing-top__photos .big-link,
  .landing-top__about .big-link,
  .landing-top__projects .big-link {
    cursor: none !important;
  }

  .nav-icon-cursor {
    position: fixed;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 9999;
    opacity: 0;
    will-change: transform, opacity;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .nav-icon-cursor__icon {
    font-size: 36px;
    line-height: 1;
    filter: drop-shadow(0 2px 6px rgba(0,0,0,0.35));
    user-select: none;
  }

  /* reactive dot grid behind the landing (DotGridBackground); the shell is positioned
     so the hero content always paints above the canvas */
  .landing-dotgrid {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    pointer-events: none;
  }
  .landing-hero__shell {
    position: relative;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    flex: 1;
    min-height: 0;
    box-sizing: border-box;
    padding: var(--header-body-gap) var(--pad-x) clamp(24px, 3vh, 40px);
  }
  .landing-hero__inner {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }
  .landing-hero__name-fit {
    position: absolute;
    left: var(--pad-x);
    right: var(--pad-x);
    bottom: clamp(24px, 3vh, 40px);
    width: auto;
    min-width: 0;
    overflow: visible;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    pointer-events: none;
  }
  .landing-hero__name-fit .name-display {
    pointer-events: auto;
  }
  .landing-hero__name-fit .name-display {
    width: max-content;
    max-width: none;
    margin-inline: auto;
    text-align: center;
    overflow: visible;
  }
  .name-display {
    font-family: var(--font-display);
    font-weight: 700;
    font-synthesis: none;
    line-height: 1;
    overflow: visible;
  }
  .name-display__char {
    display: inline-block;
    font-weight: inherit;
    line-height: 1;
    cursor: default;
    transition: font-weight 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .name-display__char:hover {
    font-weight: 900;
  }

  @media (prefers-reduced-motion: reduce) {
    .big-link { transition-duration: 0.15s; }
    .name-display__char { transition-duration: 0.12s; }
  }
  .landing-top__graph {
    height: clamp(2.4rem, 6.2vw, 6rem);
  }
  .landing-top__nav {
    grid-column: 1;
    grid-row: 1 / 4;
    display: flex;
    flex-direction: column;
    gap: clamp(2px, 0.4vw, 8px);
    align-self: end;
  }
  .landing-top__side {
    grid-column: 2;
    grid-row: 1 / 4;
  }
  .landing-top {
    min-width: 0;
  }
  .landing-top__tagline-headline,
  .landing-top__tagline-body {
    max-width: min(34ch, 100%);
    overflow-wrap: break-word;
  }
  .landing-top__tagline-headline {
    min-height: 2.6em;
  }
  @media (max-width: 1100px) {
    .landing-top {
      grid-template-columns: 1fr !important;
      row-gap: 20px !important;
    }
    .landing-top__nav {
      grid-column: 1 !important;
      grid-row: 1 !important;
      align-self: start !important;
    }
    .landing-top__side { display: contents; }
    .landing-top__graph { grid-column: 1 !important; grid-row: 2 !important; }
    .landing-top__tagline-headline { grid-column: 1 !important; grid-row: 3 !important; }
    .landing-top__tagline-body { grid-column: 1 !important; grid-row: 4 !important; }
  }
  @media (max-width: 720px) {
    .hero-editorial { grid-template-columns: 1fr !important; }
    .project-card-layout { justify-content: flex-start !important; }
    .project-card__block { width: 100% !important; max-width: 100% !important; }
    .projects-featured {
      grid-template-columns: 1fr !important;
      row-gap: clamp(28px, 5vw, 40px) !important;
    }
    .projects-featured__aside { position: static !important; }
    .projects-featured__blurb { max-width: none !important; }
    .fovere-story { grid-template-columns: 1fr !important; column-gap: 0 !important; }
    .fovere-story__sticky { display: none !important; }
    .fovere-story__step {
      min-height: 0 !important;
      opacity: 1 !important;
      padding: clamp(40px, 9vw, 72px) 0 !important;
    }
    .fovere-story__step-img,
    .fovere-story__cutout-img.fovere-story__step-img {
      display: block !important;
      height: auto !important;
      width: auto !important;
      max-height: 72vh !important;
      max-width: 100% !important;
      margin: 0 auto clamp(20px, 5vw, 32px) !important;
      filter: drop-shadow(0 24px 48px rgba(0,0,0,0.16));
    }
    .fovere-story__step .fovere-story__cutout-img {
      position: static !important;
      transform: none !important;
      opacity: 1 !important;
    }
    .project-story__row {
      grid-template-columns: 1fr !important;
      row-gap: clamp(20px, 5vw, 32px) !important;
      min-height: 0 !important;
      padding: clamp(40px, 9vw, 72px) 0 !important;
    }
    .project-story__row--flip .project-story__copy {
      order: 2;
    }
    .project-story__row--flip .project-story__crop--inline {
      order: 1;
    }
    .project-story__crop {
      max-height: none !important;
      width: 100% !important;
    }
    .about-page {
      height: calc(100dvh - var(--site-header-h)) !important;
      overflow: hidden !important;
    }
    .project-media-wrap { border-radius: 16px !important; }
    .about-view {
      grid-template-columns: 1fr !important;
      grid-template-rows: minmax(0, 34vh) minmax(0, 26vh) minmax(0, 1fr) !important;
      row-gap: clamp(16px, 2.5vh, 24px) !important;
    }
    .about-view__education,
    .about-view__certs {
      border-left: none !important;
      padding-left: 0 !important;
      padding-top: clamp(6px, 1vh, 10px) !important;
      border-top: 1px solid var(--line-soft);
    }
    .about-view__certs {
      min-height: 0 !important;
    }
  }
  .about-page__title {
    margin: 0;
    flex-shrink: 0;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: clamp(1.3rem, 2.4vw, 1.8rem);
    letter-spacing: -0.01em;
  }
  .about-view__bio-wrap {
    flex: 1;
    min-height: 0;
    overflow: hidden;
    padding-top: clamp(28px, 5vh, 56px);
  }
  .about-view__education,
  .about-view__certs {
    padding-top: clamp(4px, 0.6vh, 8px);
    min-height: 0;
  }
  .about-view > * {
    min-height: 0;
  }
  .about-view__bio-col {
    min-height: 0;
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .about-certifications {
    min-height: 0;
    height: 100%;
  }
  .about-view__bio {
    margin: 0;
    font-size: clamp(0.75rem, min(2vw, 3vh), 2.25rem);
    line-height: 1.48;
    letter-spacing: -0.01em;
  }
  .about-view__education {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }
  .about-view__education-box {
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  .about-view__education-fit {
    --edu-logo: 2.75em;
    --edu-text-indent: calc(var(--edu-logo) + 0.75em);
    font-size: 0.875rem;
    display: flex;
    flex-direction: column;
    gap: 1.85em;
  }
  .about-view__education-block {
    display: flex;
    flex-direction: column;
    gap: 1.15em;
  }
  .about-view__professional-certs {
    padding-top: 1.35em;
    border-top: 1px solid var(--line-soft);
    display: flex;
    flex-direction: column;
    gap: 1.15em;
  }
  .about-education__section-label {
    display: block;
    color: var(--ink-3);
  }
  .about-view__education-fit .about-education {
    display: grid;
    gap: 1.35em;
  }
  .about-education__row {
    display: flex;
    align-items: center;
    gap: clamp(12px, 2vw, 16px);
  }
  .about-education__logo {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px;
    border-radius: 10px;
    border: 1px solid var(--line-soft);
    background: oklch(0.985 var(--tone-c) var(--tone-h));
    box-sizing: border-box;
  }
  .about-education__logo img {
    display: block;
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
  }
  .about-view__education-fit .about-education__logo {
    width: var(--edu-logo);
    height: var(--edu-logo);
  }
  .about-certifications__scroll .about-education__logo {
    width: 44px;
    height: 44px;
  }
  .about-education__degree {
    margin: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-display);
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.35;
  }
  .about-view__education-fit .about-education__degree {
    font-size: 1.05em;
  }
  .about-certifications__scroll .about-education__degree {
    font-size: clamp(0.95rem, 1.6vw, 1.1rem);
  }
  .about-education__school {
    display: block;
    margin-top: 0.5em;
    color: var(--ink-3);
    text-transform: none;
    letter-spacing: 0.02em;
    line-height: 1.45;
    white-space: normal;
  }
  .about-education__courses {
    margin: 0.85em 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.4em;
  }
  .about-certifications__scroll .about-education__item:has(.about-education__logo) .about-education__courses {
    padding-left: calc(44px + clamp(12px, 2vw, 16px));
  }
  .about-education__courses li {
    line-height: 1.45;
    color: var(--ink-2);
  }
  .about-view__education-fit .about-education__courses li {
    font-size: 0.88em;
  }
  .about-certifications__scroll .about-education__courses li {
    font-size: 0.88rem;
  }
  @media (max-height: 820px) {
    .about-page {
      padding-top: clamp(10px, 1.5vh, 16px) !important;
      padding-bottom: clamp(12px, 2vh, 20px) !important;
    }
    .about-page__title {
      margin: 0 !important;
    }
    .about-view__bio-wrap {
      padding-top: clamp(16px, 3vh, 32px);
    }
    .about-view__bio {
      line-height: 1.45;
    }
  }
  @media (max-height: 680px) {
    .about-view__bio {
      line-height: 1.4;
    }
  }
  .about-page .about-certifications__head {
    flex-shrink: 0;
  }
  .about-certifications__scroll {
    scrollbar-width: thin;
    scrollbar-color: var(--line) transparent;
    -webkit-overflow-scrolling: touch;
  }
  .about-certifications__scroll::-webkit-scrollbar { width: 6px; }
  .about-certifications__scroll::-webkit-scrollbar-thumb {
    background: var(--line);
    border-radius: 3px;
  }
  @media (min-width: 721px) {
    .projects-featured__card {
      min-height: calc(58svh - 48px);
      align-content: start;
    }
    .projects-featured__list {
      padding-bottom: clamp(24px, 6vh, 72px);
    }
  }
  .projects-featured__blurb {
    animation: featured-blurb-in .35s ease;
  }
  @keyframes featured-blurb-in {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .photo-hscroll::-webkit-scrollbar { display: none; }
  .photography-view .photo-hscroll {
    min-height: 0;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
  }
  .photo-camera-intro__img {
    pointer-events: none;
    user-select: none;
  }
  .photo-strip-set {
    display: flex;
    flex-shrink: 0;
    align-items: stretch;
    gap: clamp(24px, 3.5vw, 52px);
  }
  .photo-strip-set--out {
    opacity: 0;
    transform: translateY(calc(var(--dir) * -48px)) scale(.97);
    transition: transform .26s cubic-bezier(.4, 0, 1, 1), opacity .22s ease;
    pointer-events: none;
  }
  .photo-strip-set--in {
    animation: photoSetIn .52s cubic-bezier(.2, .7, .2, 1) both;
  }
  @keyframes photoSetIn {
    from { opacity: 0; transform: translateY(calc(var(--dir) * 48px)) scale(.97); }
    to { opacity: 1; transform: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .photo-strip-set--out, .photo-strip-set--in { animation: none; transition: none; opacity: 1; transform: none; }
  }
  .photo-camera-picker {
    --cam-w: min(20vw, 240px, 30vh);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .photo-camera-picker__stage {
    position: relative;
    width: var(--cam-w);
    height: calc(var(--cam-w) * 1.65);
  }
  .photo-camera-picker__item {
    position: absolute;
    left: 50%;
    top: 50%;
    width: var(--cam-w);
    margin: 0;
    transform: translate(-50%, calc(-50% + var(--d) * var(--cam-w) * 0.64)) scale(var(--s));
    transition: transform .5s cubic-bezier(.2, .7, .2, 1), opacity .35s ease;
  }
  .photo-camera-picker__btn {
    all: unset;
    display: block;
    width: 100%;
    cursor: pointer;
  }
  .photo-camera-picker__item.is-active .photo-camera-picker__btn { cursor: default; }
  .photo-camera-picker__btn img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }
  .photo-camera-picker__btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
  .photo-camera-picker__caption {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin: 2px 0 0;
    white-space: nowrap;
    line-height: 1;
    transition: opacity .3s ease;
  }
  .photo-camera-arrow {
    all: unset;
    box-sizing: border-box;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--ink-2);
    cursor: pointer;
    transition: color .2s ease, border-color .2s ease, opacity .2s ease;
  }
  .photo-camera-arrow:hover:not(:disabled) { color: var(--ink); border-color: var(--ink-3); }
  .photo-camera-arrow:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .photo-camera-arrow:disabled { opacity: .25; cursor: default; }
  .photo-nav-item { transition: color .2s ease; }
  .photo-nav-item:hover { color: var(--ink) !important; }
  .photo-frame {
    display: block;
    overflow: visible;
    border-radius: var(--photo-frame-radius, 6px);
    box-shadow: var(--photo-frame-shadow, 0 2px 6px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.14));
  }
  .photo-frame__media {
    border-radius: inherit;
    overflow: hidden;
  }
  .photography-view--smooth-eye .photo-frame { cursor: none; }
  .photography-view--smooth-eye .photo-frame img { cursor: none; }
  .photo-eye-cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: 48px;
    height: 48px;
    pointer-events: none;
    z-index: 40;
    opacity: 0;
    will-change: transform, opacity;
  }
  .project-arrow-cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: clamp(72px, 7vw, 104px);
    height: clamp(72px, 7vw, 104px);
    pointer-events: none;
    z-index: 60;
    opacity: 0;
    will-change: transform, opacity;
  }
  .project-arrow-cursor svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .project-arrow-cursor__emoji {
    font-size: 52px;
    line-height: 1;
    display: block;
    text-align: center;
    user-select: none;
    filter: drop-shadow(0 2px 6px rgba(0,0,0,0.4));
  }
  @media (hover: none) {
    .project-arrow-cursor { display: none; }
    .project-media-wrap:not(.project-media-wrap--banner) { cursor: pointer !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    .project-arrow-cursor { transition: none; }
  }
  .photo-eye-cursor svg {
    display: block;
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.45));
  }
  .photo-frame--selected {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  /* Edit mode drag-to-reorder */
  .photo-frame--dragging { opacity: .3; }
  body.photo-dragging, body.photo-dragging * { cursor: grabbing !important; user-select: none; }
  .photo-drag-ghost {
    position: fixed; left: 0; top: 0; z-index: 9999; pointer-events: none;
    border-radius: 6px; overflow: hidden; opacity: .92;
    box-shadow: 0 14px 34px rgba(0, 0, 0, .3);
  }
  .photo-drag-ghost img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .photo-drop-line {
    position: fixed; z-index: 9998; width: 4px; border-radius: 4px; display: none;
    background: var(--accent); pointer-events: none;
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 25%, transparent);
  }
  .photo-frame:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  .photo-editor-panel {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 2147483645;
    width: 280px;
    max-height: calc(100vh - 32px);
    display: flex;
    flex-direction: column;
    background: rgba(250, 249, 247, .92);
    color: #29261b;
    -webkit-backdrop-filter: blur(24px) saturate(160%);
    backdrop-filter: blur(24px) saturate(160%);
    border: .5px solid rgba(255, 255, 255, .6);
    border-radius: 14px;
    box-shadow: 0 1px 0 rgba(255, 255, 255, .5) inset, 0 12px 40px rgba(0, 0, 0, .18);
    font: 11.5px/1.4 ui-sans-serif, system-ui, -apple-system, sans-serif;
    overflow: hidden;
  }
  .photo-editor-panel__hd {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 8px 10px 14px;
    user-select: none;
  }
  .photo-editor-panel__hd b {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .01em;
  }
  .photo-editor-panel__body {
    padding: 2px 14px 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    overflow-y: auto;
    overflow-x: hidden;
    min-height: 0;
    max-height: calc(100vh - 120px);
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: rgba(0, 0, 0, .15) transparent;
  }
  .photo-editor-panel__body .twk-slider {
    pointer-events: auto;
    touch-action: none;
  }
  .photo-editor-panel__row-btns {
    display: flex;
    gap: 8px;
  }
  .photo-editor-panel__row-btns .twk-btn {
    flex: 1;
  }
  .photo-editor-panel__hint {
    margin: 0;
    font-size: 10px;
    line-height: 1.45;
    color: rgba(41, 38, 27, .55);
  }
  .photo-mode-toggle {
    position: fixed;
    left: 16px;
    bottom: 16px;
    z-index: 2147483645;
    display: flex;
    background: rgba(250, 249, 247, .92);
    border: .5px solid rgba(0, 0, 0, .1);
    border-radius: 999px;
    padding: 3px;
    gap: 2px;
    -webkit-backdrop-filter: blur(24px) saturate(160%);
    backdrop-filter: blur(24px) saturate(160%);
    box-shadow: 0 4px 20px rgba(0, 0, 0, .12);
  }
  .photo-mode-btn {
    appearance: none;
    border: none;
    background: transparent;
    color: rgba(41, 38, 27, .45);
    font: 600 11.5px/1 ui-sans-serif, system-ui, -apple-system, sans-serif;
    cursor: pointer;
    border-radius: 999px;
    padding: 7px 13px;
    display: flex;
    align-items: center;
    gap: 5px;
    transition: background .18s ease, color .18s ease;
  }
  .photo-mode-btn--active {
    background: #fff;
    color: #29261b;
    box-shadow: 0 1px 4px rgba(0,0,0,.1);
  }
  .photo-mode-btn:hover:not(.photo-mode-btn--active) {
    color: rgba(41, 38, 27, .8);
  }
  .photo-editor-toggle {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 2147483645;
    appearance: none;
    border: .5px solid rgba(0, 0, 0, .1);
    border-radius: 999px;
    padding: 10px 16px;
    background: rgba(250, 249, 247, .92);
    color: #29261b;
    font: 600 12px/1 ui-sans-serif, system-ui, -apple-system, sans-serif;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0, 0, 0, .12);
  }
  .photo-editor-toggle:hover {
    background: #fff;
  }
  .photo-lightbox {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.82);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: zoom-out;
    animation: lightboxIn .22s cubic-bezier(.2,.7,.2,1);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
  }
  @keyframes lightboxIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  .photo-lightbox__img {
    max-width: 92vw;
    max-height: 90vh;
    width: auto;
    height: auto;
    object-fit: contain;
    display: block;
    border-radius: 3px;
    box-shadow: 0 24px 80px rgba(0,0,0,0.55);
    cursor: default;
    animation: lightboxImgIn .28s cubic-bezier(.2,.7,.2,1);
  }
  @keyframes lightboxImgIn {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }
  .photo-lightbox__close {
    position: absolute;
    top: 20px;
    right: 24px;
    appearance: none;
    border: none;
    background: rgba(255,255,255,0.12);
    color: #fff;
    font-size: 18px;
    line-height: 1;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background .18s ease;
    z-index: 1;
  }
  .photo-lightbox__close:hover {
    background: rgba(255,255,255,0.22);
  }
  @media (max-height: 900px) {
    :root {
      --header-body-gap: clamp(40px, 5vh, 56px);
      --landing-text-name-gap: clamp(28px, 4vh, 48px);
    }
  }
  @media (max-height: 720px) {
    :root {
      --header-body-gap: clamp(32px, 4vh, 44px);
      --landing-text-name-gap: clamp(20px, 3vh, 32px);
    }
  }
  @media (max-width: 480px) {
    :root {
      --header-body-gap: 40px;
      --landing-text-name-gap: 32px;
    }
    .site-header__inner > button,
    .site-header__inner nav button {
      min-height: 44px !important;
      display: inline-flex !important;
      align-items: center !important;
    }
    .about-page {
      height: calc(100dvh - var(--site-header-h)) !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch;
    }
    .about-view {
      display: flex !important;
      flex-direction: column !important;
      height: auto !important;
      min-height: 0 !important;
    }
    .about-view__bio-col,
    .about-view__bio-wrap {
      overflow: visible !important;
      height: auto !important;
      min-height: 0 !important;
    }
    .about-view__bio {
      font-size: clamp(1.05rem, 4.2vw, 1.2rem) !important;
    }
    .about-view__education,
    .about-view__education-box {
      overflow: visible !important;
      height: auto !important;
      min-height: 0 !important;
    }
    .about-view__education-fit {
      font-size: 0.875rem !important;
    }
    .about-certifications__scroll {
      max-height: 280px !important;
    }
    .photography-view {
      height: calc(100dvh - var(--photo-header-h)) !important;
    }
    .photo-camera-picker {
      --cam-w: min(36vw, 180px, 30vh);
    }
    .fovere-story__step-img,
    .fovere-story__cutout-img.fovere-story__step-img {
      max-height: 58vh !important;
    }
  }

  /* ---- Bike game (landing line Easter egg) ---- */
  .bike-game-overlay {
    position: fixed;
    inset: 0;
    z-index: 9000;
    background: var(--bg);
    overflow: hidden;
    will-change: clip-path;
    transition: clip-path 0.52s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .bike-game { position: absolute; inset: 0; }
  .bike-game__canvas {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: none;
  }
  .bike-game__hud {
    position: absolute;
    top: clamp(16px, 3vw, 34px);
    left: clamp(16px, 4vw, 48px);
    display: flex;
    flex-direction: column;
    gap: 2px;
    pointer-events: none;
    font-family: var(--font-body);
    color: var(--ink);
  }
  .bike-game__score {
    font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .bike-game__score small { font-size: 0.4em; font-weight: 600; color: var(--ink-2); }
  .bike-game__best {
    font-size: clamp(0.7rem, 1.4vw, 0.9rem);
    color: var(--ink-3);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .bike-game__exit-btn {
    position: absolute;
    top: clamp(14px, 2.6vw, 28px);
    right: clamp(14px, 3.4vw, 40px);
    width: clamp(38px, 5vw, 52px);
    height: clamp(38px, 5vw, 52px);
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    color: var(--ink);
    font-size: clamp(1.3rem, 2.6vw, 1.8rem);
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
  }
  .bike-game__exit-btn:hover { color: var(--accent); border-color: var(--accent); transform: rotate(90deg); }
  .bike-game__controls {
    position: absolute;
    bottom: clamp(18px, 4vw, 44px);
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: clamp(14px, 3vw, 28px);
    padding: 0 clamp(16px, 4vw, 48px);
  }
  .bike-game__ctrl {
    flex: 0 0 auto;
    min-width: clamp(120px, 20vw, 200px);
    padding: clamp(14px, 1.8vw, 22px) clamp(20px, 3vw, 36px);
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    color: var(--ink);
    font-family: var(--font-body);
    font-weight: 800;
    letter-spacing: 0.12em;
    font-size: clamp(0.85rem, 1.6vw, 1.05rem);
    cursor: pointer;
    user-select: none;
    touch-action: none;
    transition: background 0.12s ease, color 0.12s ease, transform 0.08s ease;
  }
  .bike-game__ctrl:active { transform: translateY(2px); }
  .bike-game__ctrl--gas:active { background: var(--accent); color: #fff; border-color: var(--accent); }
  .bike-game__ctrl--brake:active { background: var(--ink); color: var(--bg); border-color: var(--ink); }
  .bike-game__hint {
    position: absolute;
    bottom: clamp(96px, 13vw, 130px);
    left: 0; right: 0;
    margin: 0;
    text-align: center;
    font-family: var(--font-body);
    font-size: clamp(0.72rem, 1.4vw, 0.92rem);
    color: var(--ink-3);
    pointer-events: none;
  }
  .bike-game__hint b { color: var(--ink-2); font-weight: 700; }
  .bike-game__over {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    background: color-mix(in oklch, var(--bg) 78%, transparent);
    backdrop-filter: blur(3px);
    font-family: var(--font-body);
    color: var(--ink);
    animation: bikeOverIn 0.3s ease both;
  }
  @keyframes bikeOverIn { from { opacity: 0; } to { opacity: 1; } }
  .bike-game__over-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2.2rem, 7vw, 5rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    color: var(--accent);
  }
  .bike-game__over-score { margin: 8px 0 0; font-size: clamp(1.4rem, 3vw, 2.2rem); font-weight: 800; }
  .bike-game__over-best {
    margin: 0 0 18px;
    font-size: clamp(0.8rem, 1.6vw, 1rem);
    color: var(--ink-3);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .bike-game__over-actions { display: flex; gap: 12px; }
  .bike-game__btn {
    padding: 12px 26px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    color: var(--ink);
    font-family: var(--font-body);
    font-weight: 700;
    font-size: clamp(0.85rem, 1.6vw, 1rem);
    cursor: pointer;
    transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;
  }
  .bike-game__btn:hover { color: var(--accent); border-color: var(--accent); }
  .bike-game__btn--primary { background: var(--accent); color: #fff; border-color: var(--accent); }
  .bike-game__btn--primary:hover { color: #fff; filter: brightness(1.06); }
  @media (prefers-reduced-motion: reduce) {
    .bike-game-overlay { transition-duration: 0.01s; }
  }
`;
/* Insert before the mobile stylesheets so css/mobile-*.css win at equal specificity. */
const firstMobileSheet = document.querySelector('link[href^="css/mobile-"]');
if (firstMobileSheet) document.head.insertBefore(styleEl, firstMobileSheet);
else document.head.appendChild(styleEl);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);