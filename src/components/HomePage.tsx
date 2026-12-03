"use client";

import React, { FormEvent, useEffect, useRef, useState } from "react";
import SiteChrome from "@/components/SiteChrome";

function ScoreboardCount({
  value,
  size = "lg",
}: {
  value: number;
  size?: "lg" | "sm";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const [tick, setTick] = useState(false);
  const rafRef = useRef(0);
  const timeoutRef = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stop = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      rafRef.current = 0;
      timeoutRef.current = 0;
    };

    const run = () => {
      stop();
      setDisplay(0);
      setTick(false);

      if (reduced || value <= 0) {
        setDisplay(value);
        return;
      }

      // Slow enough that each digit change reads clearly; replays on scroll-in.
      const duration = Math.max(2200, value * 320);
      const start = performance.now();
      let last = -1;

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 2.2);
        const next = Math.round(eased * value);
        if (next !== last) {
          last = next;
          setDisplay(next);
          setTick(true);
        }
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setDisplay(value);
          rafRef.current = 0;
        }
      };

      // Brief beat on 0 so the restart is noticeable when re-entering.
      timeoutRef.current = window.setTimeout(() => {
        rafRef.current = requestAnimationFrame(step);
      }, 180);
    };

    const reset = () => {
      stop();
      setDisplay(0);
      setTick(false);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible) run();
        else reset();
      },
      { threshold: 0.4, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      stop();
      io.disconnect();
    };
  }, [value]);

  useEffect(() => {
    if (!tick) return;
    const id = window.setTimeout(() => setTick(false), 160);
    return () => window.clearTimeout(id);
  }, [tick]);

  const isLg = size === "lg";

  return (
    <span
      ref={ref}
      className={`sj-score-digit${tick ? " is-tick" : ""}${isLg ? " is-lg" : ""}`}
      aria-label={String(value)}
    >
      <span className="sj-score-digit-value">{display}</span>
    </span>
  );
}

export default function HomePage() {
  const [sent, setSent] = useState(false);
  const [lightbox, setLightbox] = useState<{ items: { src: string; alt: string }[]; index: number } | null>(null);
  const [galleryCategory, setGalleryCategory] = useState<"park" | "photos">("park");
  const heroBgRef = useRef<HTMLDivElement>(null);

  const mission = [
    { n: "1", h: "Room for every player", t: "Local programs won’t have to cap sign-ups because they’ve run out of fields." },
    { n: "2", h: "Fees families can manage", t: "When field costs stay low for leagues, registration stays affordable at home." },
    { n: "3", h: "Fields coaches want to use", t: "Good, dependable practice space makes volunteering an easier yes." },
    { n: "4", h: "Designed for athletes with disabilities", t: "Accessible fields and dugouts, planned in from the very first drawing." },
    { n: "5", h: "A park that belongs to St. Joseph", t: "Welcoming to everyone, and shaped by the people who live here." },
  ];

  const planImages = [
    {
      src: "/images/brochure/plan-plaza.jpg",
      alt: "Rendering of the Hanson Family Sports Park plaza, playground, and splash pad",
    },
    {
      src: "/images/brochure/plan-field.jpg",
      alt: "Rendering of a rocket football field at Hanson Family Sports Park",
    },
    {
      src: "/images/brochure/plan-site.jpg",
      alt: "Aerial site plan for Hanson Family Sports Park",
    },
  ];

  const campaignImpact = [
    {
      n: "1",
      h: "More young people get to play",
      t: "By expanding access to high-quality athletic facilities, the park will ensure that more young people have the opportunity to participate in organized sports and experience the lessons of teamwork, discipline, and leadership.",
    },
    {
      n: "2",
      h: "A place for every ability",
      t: "Beyond youth athletics, the park will serve as a gathering place where families connect and neighbors build community. Its accessible design, including a Miracle League field, will ensure children of all abilities can play and belong.",
    },
    {
      n: "3",
      h: "A stronger St. Joseph",
      t: "The complex will also attract regional tournaments and visitors, generating economic activity for local businesses while enhancing St. Joseph’s reputation as a vibrant, family-focused destination and a community committed to investing in its future.",
    },
  ];

  const parkStats = [
    { n: 9, l: ["Athletic", "fields"] as const },
    { n: 5, l: ["Football", "fields"] as const },
    { n: 4, l: ["Baseball & softball", "diamonds"] as const },
    { n: 1, l: ["Miracle League", "field"] as const },
  ];

  const featureGroups = [
    {
      title: "Fields",
      sub: "9 total",
      items: [
        { q: "2", t: "Baseball Fields" },
        { q: "2", t: "Softball Fields*" },
        { q: "1", t: "Rocket Football Game Field" },
        { q: "1", t: "Rocket Football Practice Field" },
        { q: "3", t: "Flag Football Fields" },
      ],
    },
    {
      title: "Facilities",
      sub: "Behind the scenes",
      items: [
        { t: "Locker Rooms" },
        { t: "Medical Room" },
        { t: "Indoor Batting Cages" },
        { t: "Concession Stands" },
      ],
    },
    {
      title: "Community",
      sub: "For families",
      items: [
        { t: "Accessible Playground and Splash Pad" },
        { t: "1.5-Mile Walking and Fitness Trail" },
        { t: "Pavilion" },
        { t: "Sufficient Parking" },
      ],
    },
  ];

  const campaignTeam = [
    { i: "NS", n: "Nicole Schmitt", r: "Board Chair" },
    { i: "PK", n: "Paul Knapp", r: "Campaign Chair" },
    { i: "MF", n: "Michael Fernandez", r: "Campaign Chair" },
    { i: "SC", n: "Scott Crawford", r: "Cabinet Member" },
    { i: "JC", n: "Jennifer Cole", r: "Cabinet Member" },
    { i: "JA", n: "Joey Andrews", r: "Cabinet Member" },
    { i: "HB", n: "Hilda Banyon", r: "Cabinet Member" },
    { i: "MS", n: "Marcy Simpson", r: "Cabinet Member" },
    { i: "ML", n: "Marla Schneider", r: "Cabinet Member" },
    { i: "GE", n: "Grayson Ege", r: "Cabinet Member" },
    { i: "AK", n: "Allie Knapp", r: "Cabinet Member" },
    { i: "AB", n: "Angela Bell", r: "Cabinet Member" },
    { i: "KZ", n: "Kellie Zehm", r: "Cabinet Member" },
    { i: "MT", n: "Michelle Taylor", r: "Cabinet Member" },
    { i: "JB", n: "James Barber", r: "Cabinet Member" },
    { i: "DV", n: "DJ Vermilyer", r: "Cabinet Member" },
    { i: "RC", n: "Ryan Cheevers", r: "Marketing Director" },
    { i: "SS", n: "Sydney Schroeder", r: "Campaign Coordinator" },
  ];

  const faqs = [
    {
      q: "What is St. Joseph Youth Sports Foundation?",
      a: "A 501(c)(3) nonprofit founded in 2021 to plan, fundraise for, and build a public youth sports park in St. Joseph Charter Township, Michigan.",
    },
    {
      q: "Where is the park?",
      a: "Planned for the corner of Maiden Lane & Hollywood Road in St. Joseph Charter Township, MI. Mailing address: 1816 Nash Dr., St. Joseph, MI 49085.",
    },
    {
      q: "What sports will the park support?",
      a: "Rocket Football, Flag Football, Baseball, and Softball for ages 5 to 18 and every skill level. One of the two softball fields will be a designated Miracle League field with composite turf for wheelchair accessibility.",
    },
    {
      q: "What is being built?",
      a: "Nearly 40 acres with 9 athletic fields (including a Miracle League field), locker rooms, medical room, indoor batting cages, concessions, an accessible playground and splash pad, a 1.5-mile walking and fitness trail, a pavilion, and parking.",
    },
    {
      q: "Is the park accessible?",
      a: "Yes. Accessible fields and dugouts are designed in from the first drawings, including a Miracle League field with special composite turf for wheelchair accessibility. When SJYSF started, there was no accessible field or dugout within 55 miles of the community.",
    },
    {
      q: "Who maintains the park when it is finished?",
      a: "St. Joseph Charter Township will maintain it as a public park. SJYSF will continue to oversee it and raise funds for future improvements.",
    },
    {
      q: "What is the Build. Play. Belong. campaign raising?",
      a: "Phase One total cost is $4,460,000. After the $1,570,000 land donation and $381,668 already raised, the remaining need is $2,508,332, including a $1,500,000 township land acquisition grant and a $1,008,332 community campaign.",
    },
    {
      q: "How do I contact the Foundation?",
      a: "Call 269-414-6048, email sjyouthsports@gmail.com, message Facebook or Instagram, or use the contact form on this website.",
    },
    {
      q: "Who is on the campaign team?",
      a: "Nicole Schmitt (Board Chair); Paul Knapp and Michael Fernandez (Campaign Chairs); cabinet members Scott Crawford, Jennifer Cole, Joey Andrews, Hilda Banyon, Marcy Simpson, Marla Schneider, Grayson Ege, Allie Knapp, Angela Bell, Kellie Zehm, Michelle Taylor, James Barber, and DJ Vermilyer; Ryan Cheevers (Marketing Director); and Sydney Schroeder (Campaign Coordinator).",
    },
  ];

  const notSent = !sent;
  const parkMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Maiden+Ln+%26+Hollywood+Rd,+St.+Joseph,+MI";
  const mailMapsUrl = "https://maps.app.goo.gl/r6NhCR8BDQaojjdL6";
  const parkDirectionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=Maiden+Ln+and+Hollywood+Rd,+St.+Joseph,+MI";

  const parkLightbox = [
    { src: "/images/img-1.jpg", alt: "Rendering of the rocket football field and park" },
    { src: "/images/img-3.jpg", alt: "Aerial rendering of the baseball and softball fields" },
  ];

  const parkGalleryItems = [
    { src: "/images/brochure/plan-site.jpg", alt: "Aerial site plan rendering of Hanson Family Sports Park" },
    { src: "/images/brochure/plan-plaza.jpg", alt: "Rendering of the park plaza, playground, and splash pad" },
    { src: "/images/brochure/plan-field.jpg", alt: "Rendering of a rocket football field at the park" },
    { src: "/images/img-1.jpg", alt: "Rendering of the rocket football field and park amenities" },
    { src: "/images/img-3.jpg", alt: "Aerial rendering of the baseball and softball fields" },
    { src: "/images/gallery/gallery-09.jpg", alt: "Night rendering of Hanson Family Sports Park" },
    { src: "/images/img-4.jpg", alt: "Night aerial rendering of the full sports complex" },
  ];

  const photoGalleryItems = [
    { src: "/images/gallery/gallery-01.jpg", alt: "SJ Bears cornhole boards on the grass" },
    { src: "/images/gallery/gallery-02.jpg", alt: "Community members with a cornhole board" },
    { src: "/images/gallery/gallery-03.jpg", alt: "SJ Bears tailgate gear and cooler setup" },
    { src: "/images/gallery/gallery-04.jpg", alt: "Young athletes flexing after flag football" },
    { src: "/images/gallery/gallery-05.jpg", alt: "Flag football player running with the ball" },
    { src: "/images/gallery/gallery-06.jpg", alt: "Kids in action during a flag football game" },
    { src: "/images/gallery/gallery-07.jpg", alt: "Players reaching for a pass on the field" },
    { src: "/images/gallery/gallery-08.jpg", alt: "Softball player connecting at the plate" },
    { src: "/images/gallery/gallery-10.jpg", alt: "Baseball team celebrating around a championship trophy" },
    { src: "/images/gallery/gallery-11.jpg", alt: "Young Bears player holding a helmet at Michigan Stadium" },
    { src: "/images/gallery/gallery-12.jpg", alt: "Flag football catch under a blue sky" },
    { src: "/images/gallery/gallery-13.jpg", alt: "Two players matching up in flag football" },
    { src: "/images/gallery/gallery-14.jpg", alt: "Young athlete throwing a football" },
    { src: "/images/gallery/gallery-15.jpg", alt: "Open-field flag football chase" },
    { src: "/images/gallery/gallery-16.jpg", alt: "Players racing for the football" },
    { src: "/images/gallery/gallery-17.jpg", alt: "Softball All-Stars team with trophies" },
    { src: "/images/gallery/gallery-18.jpg", alt: "Saint Joseph baseball and softball team photo" },
    { src: "/images/gallery/gallery-19.jpg", alt: "Swing for a Cure softball team on the field" },
    { src: "/images/gallery/gallery-20.jpg", alt: "Saint Joseph baseball team in yellow jerseys" },
    { src: "/images/gallery/gallery-21.jpg", alt: "Blues baseball team with Great Lakes Championships banner" },
  ];

  const galleryItems = galleryCategory === "park" ? parkGalleryItems : photoGalleryItems;
  const galleryLightbox = galleryItems;

  const openLightbox = (items: { src: string; alt: string }[], index: number) => {
    setLightbox({ items, index });
  };

  const stepLightbox = (dir: -1 | 1) => {
    setLightbox((current) => {
      if (!current || current.items.length < 2) return current;
      const next = (current.index + dir + current.items.length) % current.items.length;
      return { ...current, index: next };
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const hb = heroBgRef.current;
      if (hb && hb.parentElement) {
        const r = hb.parentElement.getBoundingClientRect();
        hb.style.transform = `translate3d(0,${-r.top * 0.35}px,0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    tick();
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true } as AddEventListenerOptions);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SiteChrome home>
      <section
        id="top"
        data-screen-label="Hero"
        className="sj-hero"
        style={{
          position: 'relative',
          background: '#00214D',
          color: '#fff',
          overflow: 'hidden',
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'flex-end',
          borderRadius: '0 0 48px 48px',
          boxSizing: 'border-box',
          paddingTop: 'var(--sj-hero-safe-top, 188px)',
        }}
      >
        <div ref={heroBgRef} style={{position: 'absolute', left: '0', right: '0', top: '-14%', bottom: '-14%', willChange: 'transform'}}>
          <img
            src="/images/img-7.jpg"
            alt="Hero action photo"
            className="sj-hero-bg-img"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '72% center', display: 'block' }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(100deg,rgba(0,33,77,.97) 0%,rgba(0,33,77,.9) 42%,rgba(0,33,77,.45) 58%,rgba(0,33,77,.12) 78%),linear-gradient(0deg,rgba(0,33,77,.88) 0%,rgba(0,33,77,0) 42%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 2px,transparent 2px 160px)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="sj-section-pad sj-hero-copy"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '1280px',
            margin: '0 auto',
            padding: 'var(--sj-hero-pad-top, 220px) 28px 0',
            pointerEvents: 'none',
          }}
        >
          <div className="sj-hero-copy-inner">
            <div
              style={{
                fontSize: '12px',
                fontWeight: 900,
                letterSpacing: '.18em',
                textTransform: 'uppercase',
                color: '#E7BA22',
              }}
            >
              St. Joseph, Michigan
            </div>
            <h1
              className="sj-hero-title"
              style={{
                fontWeight: 900,
                fontStyle: 'italic',
                textTransform: 'uppercase',
                fontSize: 'clamp(38px,6.4vw,96px)',
                lineHeight: 0.9,
                letterSpacing: '-.035em',
                margin: '26px 0 0',
              }}
            >
              <span style={{ display: 'block' }}>Build.</span>
              <span style={{ display: 'block', color: '#E7BA22' }}>Play.</span>
              <span style={{ display: 'block' }}>Belong.</span>
            </h1>
            <p
              style={{
                fontSize: 'clamp(17px,1.5vw,20px)',
                lineHeight: 1.55,
                color: '#E4E9F2',
                maxWidth: '680px',
                margin: '28px 0 0',
                whiteSpace: 'pre-line',
              }}
            >
              {`Bringing football, baseball, softball, and more together.
A place for St. Joseph kids to play, grow, and thrive.`}
            </p>
            <div
              style={{
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
                marginTop: '34px',
                pointerEvents: 'auto',
              }}
            >
              <a
                href="#vision"
                style={{
                  display: 'inline-block',
                  background: '#E7BA22',
                  color: '#00214D',
                  padding: '18px 34px',
                  transform: 'skewX(-12deg)',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '15px',
                  letterSpacing: '.08em',
                  textTransform: 'uppercase',
                }}
                data-hover='{"background": "#fff", "color": "#00214D"}'
              >
                <span style={{ display: 'inline-block', transform: 'skewX(12deg)' }}>
                  See the Plan
                </span>
              </a>
            </div>
          </div>
          <div className="sj-hero-spacer" style={{ height: 'clamp(56px,8vh,96px)' }} />
        </div>
      </section>

      <section
        id="vision"
        data-screen-label="Vision"
        className="sj-section-y sj-campaign"
        style={{ position: "relative", color: "#1A1F21" }}
      >
        <div className="sj-section-pad" style={{ maxWidth: "1280px", margin: "0 auto", padding: "110px 28px 0" }}>
          <div style={{ fontSize: "12px", fontWeight: 900, letterSpacing: ".22em", textTransform: "uppercase", color: "#00214D", display: "flex", alignItems: "center", gap: "12px" }}>
            Vision
          </div>

          <div className="sj-campaign-grid">
            <div className="sj-campaign-copy">
              <div className="sj-campaign-intro">
                <h2 style={{ fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", fontSize: "clamp(32px,4.6vw,56px)", lineHeight: "calc(1em + 10px)", letterSpacing: "-.02em", margin: 0, color: "#00214D" }}>
                  Building a home
                  <br />
                  for youth sports.
                </h2>
                <p style={{ fontSize: "17px", lineHeight: "calc(1em + 10px)", margin: "20px 0 0", maxWidth: "720px", textWrap: "pretty" }}>
                  The St. Joseph Youth Sports Foundation was born out of a simple realization: our community’s youth programs were outgrowing the spaces available to them. Families faced overcrowded parking, inconsistent practice schedules, and limited access to quality facilities. Even more concerning, there were no fully accessible fields within 55 miles for children with disabilities.
                </p>
                <p style={{ fontSize: "17px", lineHeight: "calc(1em + 10px)", margin: "14px 0 0", maxWidth: "720px", textWrap: "pretty" }}>
                  In 2021, we established the Foundation as a 501(c)(3) nonprofit dedicated to creating a solution: a state-of-the-art, inclusive sports complex designed for all families. Our vision includes football, baseball, and softball fields, indoor batting cages, and community spaces, all built with accessibility at the forefront.
                </p>
                <p style={{ fontSize: "17px", lineHeight: "calc(1em + 10px)", margin: "14px 0 0", maxWidth: "720px", textWrap: "pretty" }}>
                  At the heart of this project is our mission: every child deserves the opportunity to play. By expanding field space, keeping costs affordable, and creating a welcoming environment, we aim to remove barriers and ensure no child is left on the sidelines.
                </p>
              </div>

              <h3 style={{ margin: "36px 0 0", fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", fontSize: "clamp(22px,2.4vw,30px)", lineHeight: "calc(1em + 8px)", color: "#00214D" }}>
                The budget
              </h3>

              <div className="sj-campaign-budget" aria-label="Campaign budget summary">
                <div>
                  <span>Phase One Total Cost</span>
                  <strong>$4,460,000</strong>
                </div>
                <div>
                  <span>Minus: Land Donation</span>
                  <strong>$1,570,000</strong>
                </div>
                <div>
                  <span>Minus: Gifts Raised to Date</span>
                  <strong>$381,668</strong>
                </div>
                <div className="is-total">
                  <span>Total</span>
                  <strong>$2,508,332</strong>
                </div>
                <div>
                  <span>Township Land Acquisition Grant</span>
                  <strong>$1,500,000</strong>
                </div>
                <div>
                  <span>Community Campaign</span>
                  <strong>$1,008,332</strong>
                </div>
              </div>

              <div className="sj-campaign-actions">
                <a
                  href="#contact"
                  style={{
                    display: "inline-block",
                    background: "#E7BA22",
                    color: "#00214D",
                    padding: "16px 30px",
                    transform: "skewX(-12deg)",
                    borderRadius: "10px",
                    fontWeight: 900,
                    fontSize: "14px",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                  }}
                  data-hover='{"background": "#00214D", "color": "#E7BA22"}'
                >
                  <span style={{ display: "inline-block", transform: "skewX(12deg)" }}>Donate Now</span>
                </a>
                <a
                  href="#park"
                  style={{
                    display: "inline-block",
                    border: "2px solid #00214D",
                    color: "#00214D",
                    padding: "14px 26px",
                    transform: "skewX(-12deg)",
                    borderRadius: "10px",
                    fontWeight: 900,
                    fontSize: "14px",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                  }}
                  data-hover='{"background": "#00214D", "color": "#E7BA22", "borderColor": "#00214D"}'
                >
                  <span style={{ display: "inline-block", transform: "skewX(12deg)" }}>See the Plan</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              className="sj-campaign-feature"
              onClick={() => openLightbox(planImages, 2)}
              aria-label="View larger aerial site plan for Hanson Family Sports Park"
            >
              <img src={planImages[2].src} alt={planImages[2].alt} />
              <span>Pictures of the plan</span>
            </button>
          </div>

          <div className="sj-campaign-plans">
            {planImages.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                className="sj-campaign-plan"
                onClick={() => openLightbox(planImages, idx)}
                aria-label={`View larger: ${img.alt}`}
              >
                <img src={img.src} alt={img.alt} />
              </button>
            ))}
          </div>
        </div>

        <div className="sj-campaign-impact">
          <div className="sj-section-pad" style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 28px" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, letterSpacing: ".22em", textTransform: "uppercase", color: "#00214D", display: "flex", alignItems: "center", gap: "12px" }}>
              Build. Play. Belong.
            </div>
            <div className="sj-campaign-impact-grid">
              <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                <h3 style={{ fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", fontSize: "clamp(32px,4.6vw,56px)", lineHeight: "calc(1em + 10px)", letterSpacing: "-.02em", margin: 0, color: "#00214D" }}>
                  The Impact
                </h3>
                <p style={{ fontSize: "17px", lineHeight: "calc(1em + 10px)", margin: "20px 0 0", maxWidth: "720px", textWrap: "pretty" }}>
                  The Hanson Family Sports Park will create lasting benefits for children, families, and the entire St. Joseph community.
                </p>
                <div style={{ display: "flex", flexDirection: "column", marginTop: "36px" }}>
                  {campaignImpact.map((item, idx) => (
                    <div
                      key={item.h}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "52px minmax(0,1fr)",
                        gap: "18px",
                        padding: idx === 0 ? "0 0 20px" : "20px 0",
                        borderBottom: "1px solid #C9CED6",
                        alignItems: "start",
                      }}
                    >
                      <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#00214D", color: "#E7BA22", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontStyle: "italic", fontSize: "18px", lineHeight: 1, marginTop: "2px" }}>
                        {item.n}
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <h4 style={{ margin: 0, fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", fontSize: "19px", lineHeight: "calc(1em + 10px)", color: "#00214D" }}>
                          {item.h}
                        </h4>
                        <p style={{ margin: 0, fontSize: "16px", lineHeight: "calc(1em + 10px)", textWrap: "pretty" }}>
                          {item.t}
                        </p>
                      </div>
                    </div>
                  ))}
                  <a
                    href="#contact"
                    style={{
                      display: "inline-block",
                      alignSelf: "start",
                      marginTop: "28px",
                      background: "#E7BA22",
                      color: "#00214D",
                      padding: "16px 30px",
                      transform: "skewX(-12deg)",
                      borderRadius: "10px",
                      fontWeight: 900,
                      fontSize: "14px",
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                    }}
                    data-hover='{"background": "#00214D", "color": "#E7BA22"}'
                  >
                    <span style={{ display: "inline-block", transform: "skewX(12deg)" }}>Donate Now</span>
                  </a>
                </div>
              </div>
              <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: "18px", overflow: "hidden", borderBottom: "6px solid #E7BA22", boxShadow: "16px 16px 0 #00214D" }}>
                <img
                  src="/images/brochure/team-huddle.jpg"
                  alt="Bears Elite youth football team huddling with their coach"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" data-screen-label="About" className="sj-section-pad sj-section-y" hidden style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "110px 28px" }}>
        <div style={{ display: "block" }}>
          <div style={{ position: "relative", maxWidth: "820px" }}>
            <div style={{ position: "relative", fontSize: "12px", fontWeight: "900", letterSpacing: ".22em", textTransform: "uppercase", color: "#00214D", display: "flex", alignItems: "center", gap: "12px" }}>
              About the Foundation
            </div>
            <h2 style={{ position: "relative", fontWeight: "900", fontStyle: "italic", textTransform: "uppercase", fontSize: "clamp(32px,4.6vw,64px)", lineHeight: "calc(1em + 10px)", letterSpacing: "-.02em", margin: "16px 0 0", color: "#00214D" }}>
              Building a home
              <br />
              for youth sports.
            </h2>
            <p style={{ fontSize: "19px", lineHeight: "calc(1em + 10px)", margin: "20px 0 0", maxWidth: "620px", textWrap: "pretty" }}>
              St. Joseph Youth Sports Foundation is working toward a simple promise: a family’s budget or a child’s physical ability should never decide who gets to play.
            </p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))", gap: "56px", marginTop: "64px", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {mission.map((m, mIdx) => (
              <React.Fragment key={mIdx}>
                <div style={{ display: "grid", gridTemplateColumns: "52px minmax(0,1fr)", gap: "18px", padding: mIdx === 0 ? "0 0 20px" : "20px 0", borderBottom: "1px solid #D4D0C4", alignItems: "start" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#00214D", color: "#E7BA22", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontStyle: "italic", fontSize: "18px", lineHeight: "1", marginTop: "2px" }}>
                    {m.n}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <h3 style={{ margin: "0", fontWeight: "900", fontStyle: "italic", textTransform: "uppercase", fontSize: "19px", lineHeight: "calc(1em + 10px)", color: "#00214D" }}>
                      {m.h}
                    </h3>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "calc(1em + 10px)", textWrap: "pretty" }}>
                      {m.t}
                    </p>
                  </div>
                </div>
              </React.Fragment>
            ))}
            <a
              href="#park"
              style={{
                display: "inline-block",
                alignSelf: "start",
                marginTop: "28px",
                background: "#E7BA22",
                color: "#00214D",
                padding: "16px 30px",
                transform: "skewX(-12deg)",
                borderRadius: "10px",
                fontWeight: 900,
                fontSize: "14px",
                letterSpacing: ".08em",
                textTransform: "uppercase",
              }}
              data-hover='{"background": "#00214D", "color": "#E7BA22"}'
            >
              <span style={{ display: "inline-block", transform: "skewX(12deg)" }}>
                See the Plan
              </span>
            </a>
          </div>
          <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: "18px", overflow: "hidden", borderBottom: "6px solid #E7BA22", boxShadow: "16px 16px 0 #00214D" }}>
            <img src="/images/img-about.jpg" alt="Kids playing flag football" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
          </div>
        </div>
      </section>
      <section id="story" data-screen-label="Our Story" style={{position: 'relative', background: '#00214D', color: '#fff', overflow: 'hidden'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,460px),1fr))'}}>
          <div style={{position: 'relative', minHeight: '560px'}}>
            <img src="/images/img-12.jpg" alt="Families on the sidelines photo" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div style={{position: 'absolute', inset: '0', background: 'linear-gradient(0deg,rgba(0,33,77,.92) 0%,rgba(0,33,77,0) 55%)', pointerEvents: 'none'}}>
            </div>
            <div style={{position: 'absolute', left: '32px', right: '32px', bottom: '32px', pointerEvents: 'none'}}>
              <div style={{fontWeight: '900', fontStyle: 'italic', fontSize: 'clamp(72px,9vw,128px)', lineHeight: '1', color: '#E7BA22', letterSpacing: '-.03em'}}>
                2021
              </div>
              <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.2em', textTransform: 'uppercase', marginTop: '6px'}}>
                The year SJYSF was founded
              </div>
            </div>
          </div>
          <div style={{padding: '96px clamp(28px,5vw,80px)'}}>
            <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#E7BA22', display: 'flex', alignItems: 'center', gap: '12px'}}>
              Our Story
            </div>
            <h2 style={{fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(34px,4vw,54px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', margin: '16px 0 36px'}}>
              Where It All
              <br />
              Began.
            </h2>
            <div className="sj-story-video">
              <iframe
                src="https://www.youtube.com/embed/M_XnO_lXDUs?rel=0&modestbranding=1"
                title="Fly-over video of the park"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <span className="sj-story-video-label">Fly-over video</span>
            </div>
            {[
              {
                label: 'The problem',
                title: 'Too many kids, not enough fields',
                body: 'Like a lot of St. Joseph parents, we spent our evenings circling crowded lots, chasing practice times that changed week to week and making do at fields with few amenities. Our Flag and Rocket Football programs needed a home, and baseball and softball needed more room to grow.',
                src: '/icons/story/football-field.png',
              },
              {
                label: 'What we found',
                title: 'No accessible field for 55 miles',
                body: 'When we talked with local youth sports organizations, we heard the same thing again and again: programs were growing faster than the fields could handle. We also learned there isn’t a single accessible field or dugout within 55 miles of our community.',
                src: '/icons/story/accessibility.png',
              },
              {
                label: 'What we did',
                title: 'We started building it ourselves',
                body: 'In 2021 we founded the St. Joseph Youth Sports Foundation, a 501(c)(3) nonprofit that leads the planning, fundraising and construction of the park. Once it’s complete, St. Joseph Charter Township will maintain it as a public park, and SJYSF will continue to oversee it and raise funds for future improvements.',
                src: '/icons/story/construction.png',
              },
            ].map((row) => (
              <div className="sj-story-row" key={row.label}>
                <span
                  aria-label={row.label}
                  title={row.label}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '2px solid #E7BA22',
                    background: 'rgba(231,186,34,.18)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={row.src}
                    alt=""
                    aria-hidden="true"
                    width={36}
                    height={36}
                    style={{ width: '36px', height: '36px', display: 'block', objectFit: 'contain' }}
                  />
                </span>
                <div>
                  <h3 style={{margin: '0', fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: '22px', lineHeight: 'calc(1em + 10px)'}}>
                    {row.title}
                  </h3>
                  <p style={{margin: '8px 0 0', fontSize: '16px', lineHeight: 'calc(1em + 10px)', color: '#D9E1EE', textWrap: 'pretty'}}>
                    {row.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="testimonials" className="sj-testimonials" data-screen-label="Testimonials">
          <div className="sj-section-pad" style={{position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto', padding: '88px 28px'}}>
            {[
              {
                quote:
                  'Back-to-back state championships started with the opportunity to play. This park will create that opportunity for future generations.',
                name: 'Lainie Dorow',
                role: 'Quarterback, St. Joseph Bears Flag Football Michigan High School State Champions (2025 & 2026)',
                img: '/images/testimonials/lainie-dorow.png',
                align: 'left' as const,
              },
              {
                quote:
                  'Youth sports have given our boys so much. The Hanson Family Sports Park will help ensure future generations have those same opportunities.',
                name: 'Andrea Smith',
                role: 'St. Joseph Youth Football Parent',
                img: '/images/testimonials/andrea-smith.png',
                align: 'right' as const,
              },
            ].map((t) => (
              <blockquote key={t.name} className={`sj-testimonial sj-testimonial-${t.align}`}>
                <div className="sj-testimonial-copy">
                  <p className="sj-testimonial-quote">
                    <span className="sj-testimonial-mark" aria-hidden="true">
                      “
                    </span>
                    {t.quote}
                    <span className="sj-testimonial-mark" aria-hidden="true">
                      ”
                    </span>
                  </p>
                  <footer className="sj-testimonial-meta">
                    <cite className="sj-testimonial-name">{t.name}</cite>
                    <span className="sj-testimonial-role">{t.role}</span>
                  </footer>
                </div>
                <div className="sj-testimonial-photo">
                  <img src={t.img} alt={t.name} width={148} height={148} />
                </div>
              </blockquote>
            ))}
          </div>
        </div>
        <div className="sj-team-band" style={{position: 'relative', color: '#1A1F21', padding: '80px 0', overflow: 'hidden'}}>
          <div className="sj-section-pad" style={{position: 'relative', zIndex: 1, maxWidth: '1280px', margin: '0 auto', padding: '0 28px'}}>
            <div style={{maxWidth: '560px'}}>
              <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#00214D'}}>
                Build. Play. Belong.
              </div>
              <h3 style={{margin: '14px 0 0', fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(30px,3.4vw,46px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', color: '#00214D'}}>
                Campaign Team
              </h3>
              <p style={{margin: '16px 0 0', fontSize: '17px', lineHeight: 'calc(1em + 10px)', maxWidth: '480px'}}>
                Board chair, campaign chairs, cabinet members, and campaign staff leading the Build. Play. Belong. effort. Have a question for the team? Reach us here.
              </p>
              <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px'}}>
                <a href="tel:2694146048" style={{display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '16px', fontWeight: '800', color: '#00214D', width: 'fit-content'}} data-hover='{"color": "#1A1F21"}'>
                  <span style={{width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(231,186,34,.18)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00214D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                  </span>
                  269-414-6048
                </a>
                <a href="mailto:sjyouthsports@gmail.com" style={{display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '16px', fontWeight: '800', color: '#00214D', width: 'fit-content'}} data-hover='{"color": "#1A1F21"}'>
                  <span style={{width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(231,186,34,.18)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00214D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 6-10 7L2 6" />
                    </svg>
                  </span>
                  sjyouthsports@gmail.com
                </a>
              </div>
            </div>

            <div className="sj-team-grid">
              {campaignTeam.map((b) => (
                <article key={b.n} className="sj-team-member">
                  <div className="sj-team-photo" aria-hidden="true">
                    <span>{b.i}</span>
                  </div>
                  <div className="sj-team-meta">
                    <h4>{b.n}</h4>
                    <p>{b.r}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="miracle" data-screen-label="Miracle League" className="sj-section-y sj-miracle" style={{position: 'relative', color: '#00214D', padding: '100px 0', borderTop: '6px solid #E7BA22', overflow: 'hidden'}}>
        <div className="sj-section-pad" style={{position: 'relative', zIndex: 1, maxWidth: '1280px', margin: '0 auto', padding: '0 28px'}}>
          <div className="sj-miracle-layout">
            <div className="sj-miracle-copy">
              <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#00214D', display: 'flex', alignItems: 'center', gap: '12px'}}>
                Miracle League
              </div>
              <h2 style={{fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(34px,4.4vw,60px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', margin: '16px 0 0', color: '#00214D'}}>
                <span style={{display: 'block', color: '#00214D'}}>Every kid</span>
                <span style={{display: 'block', color: '#E7BA22'}}>gets to play.</span>
              </h2>
              <p style={{margin: '18px 0 0', maxWidth: '540px', fontSize: '18px', lineHeight: 'calc(1em + 10px)', color: '#00214D'}}>
                Ability should never keep a kid off the field. One of our softball diamonds will be a designated Miracle League field with special composite turf for wheelchair accessibility, so athletes of every ability can step up to the plate right here in St. Joseph.
              </p>
              <ul className="sj-miracle-points">
                <li>One softball field doubles as the Miracle League diamond</li>
                <li>Composite turf designed for wheelchair accessibility</li>
                <li>Miracle League of St. Joseph, a network member since October 2022</li>
              </ul>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px'}}>
                <a
                  href="#contact"
                  style={{display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#E7BA22', color: '#00214D', padding: '14px 26px', transform: 'skewX(-12deg)', borderRadius: '10px', fontWeight: '900', fontSize: '13px', letterSpacing: '.08em', textTransform: 'uppercase'}}
                  data-hover='{"background": "#00214D", "color": "#fff"}'
                >
                  <span style={{display: 'inline-block', transform: 'skewX(12deg)'}}>
                    Ask about Miracle League
                  </span>
                </a>
                <a
                  href="tel:2694146048"
                  style={{display: 'inline-flex', alignItems: 'center', gap: '10px', border: '2px solid #00214D', color: '#00214D', padding: '16px 28px', transform: 'skewX(-12deg)', borderRadius: '10px', fontWeight: '900', fontSize: '14px', letterSpacing: '.08em', textTransform: 'uppercase'}}
                  data-hover='{"background": "#00214D", "borderColor": "#00214D", "color": "#fff"}'
                >
                  <span style={{display: 'inline-flex', alignItems: 'center', gap: '10px', transform: 'skewX(12deg)'}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                    </svg>
                    269-414-6048
                  </span>
                </a>
              </div>
            </div>
            <div className="sj-miracle-aside">
              <div className="sj-miracle-logo-card">
                <div className="sj-miracle-logo-frame">
                  <img
                    src="/images/miracle-league-logo.png"
                    alt="The Miracle League St. Joseph logo"
                    width={363}
                    height={352}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="park" data-screen-label="Facilities & Amenities" className="sj-fixed-bg sj-section-y" style={{position: 'relative', backgroundColor: '#0F2A12', backgroundImage: 'url(/images/img-15.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', color: '#fff', padding: '0 0 110px', overflow: 'hidden', marginTop: '0', borderTop: '6px solid #E7BA22'}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(8,18,10,.82) 0%,rgba(8,18,10,.68) 45%,rgba(8,18,10,.88) 100%)', pointerEvents: 'none'}} aria-hidden="true" />
        <div className="sj-section-pad" style={{position: 'relative', maxWidth: '1280px', margin: '0 auto', padding: '90px 28px 0'}}>
          <div>
            <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#E7BA22', display: 'flex', alignItems: 'center', gap: '12px'}}>
              The Park
            </div>
            <h2 className="sj-park-headline" style={{fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(32px,4.6vw,64px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', margin: '16px 0 0', maxWidth: '11em'}}>
              <span className="sj-park-headline-line">Nearly 40 acres.</span>{' '}
              <span className="sj-park-headline-line" style={{ color: '#E7BA22' }}>Built for game day.</span>
            </h2>
            <p style={{fontSize: '18px', lineHeight: 'calc(1em + 10px)', color: '#FFFFFF', margin: '18px 0 0', maxWidth: '620px'}}>
              Fields, facilities and family space, all planned for the corner of Maiden Lane and Hollywood Road in St. Joseph Charter Township.
            </p>
          </div>
          <div className="sj-park-scoreboards" aria-label="Park scoreboard stats">
            {parkStats.map((s) => (
              <div key={s.l.join(" ")} className="sj-park-scoreboard">
                <span className="sj-park-scoreboard-hang" aria-hidden="true" />
                <span className="sj-park-scoreboard-hang sj-park-scoreboard-hang-right" aria-hidden="true" />
                <div className="sj-park-scoreboard-face">
                  <ScoreboardCount value={s.n} size="lg" />
                  <div className="sj-park-scoreboard-label">
                    {s.l[0]}
                    <br />
                    {s.l[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '22px', marginTop: '40px', alignItems: 'start'}}>
            {featureGroups.map((g, gIdx) => (
              <React.Fragment key={gIdx}>
                <div style={{position: 'relative', background: '#000', border: '5px solid #E7BA22', borderRadius: '14px', padding: '10px', boxShadow: '0 0 0 3px #1A1F21,0 30px 60px rgba(0,0,0,.5)'}}>
                  <span style={{position: 'absolute', top: '-18px', left: '28px', width: '10px', height: '18px', background: '#3A3F42', borderRadius: '2px 2px 0 0'}}>
                  </span>
                  <span style={{position: 'absolute', top: '-18px', right: '28px', width: '10px', height: '18px', background: '#3A3F42', borderRadius: '2px 2px 0 0'}}>
                  </span>
                  <div style={{background: '#1A1F21', borderRadius: '6px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px'}}>
                    <span style={{fontWeight: '900', fontSize: '22px', textTransform: 'uppercase', letterSpacing: '.1em', color: '#fff', lineHeight: '1.2'}}>
                      {g.title}
                    </span>
                    <span style={{background: '#000', border: '1px solid #3A3F42', padding: '5px 10px', fontSize: '11px', fontWeight: '900', letterSpacing: '.18em', textTransform: 'uppercase', color: '#E7BA22', textShadow: '0 0 8px rgba(231,186,34,.6)', lineHeight: '1.2', whiteSpace: 'nowrap'}}>
                      {g.sub}
                    </span>
                  </div>
                  <div style={{marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px'}}>
                    {g.items.map((it, itIdx) => (
                      <React.Fragment key={itIdx}>
                        <div style={{display: 'grid', gridTemplateColumns: 'q' in it && it.q ? 'minmax(0,1fr) 58px' : 'minmax(0,1fr)', alignItems: 'center', gap: '12px', background: 'radial-gradient(rgba(255,255,255,.06) 1px,transparent 1.4px) 0 0/6px 6px,#0B0D0E', borderRadius: '4px', padding: 'q' in it && it.q ? '8px 8px 8px 14px' : '12px 14px'}}>
                          <span style={{fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '.05em', lineHeight: '1.3', color: '#fff'}}>
                            {it.t}
                          </span>
                          {'q' in it && it.q ? <ScoreboardCount value={Number(it.q)} size="sm" /> : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="sj-park-media">
            <div className="sj-park-media-hero sj-park-video">
              <iframe
                src="https://www.youtube.com/embed/M_XnO_lXDUs?rel=0&modestbranding=1"
                title="Fly-over video of the park"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <span className="sj-park-video-label">Fly-over video</span>
            </div>
            <div className="sj-park-side">
              <button
                type="button"
                className="sj-park-side-item"
                onClick={() => openLightbox(parkLightbox, 0)}
                aria-label="View larger rendering of the rocket football field and park"
              >
                <img src="/images/img-1.jpg" alt="Rendering of the rocket football field and park" />
              </button>
              <button
                type="button"
                className="sj-park-side-item"
                onClick={() => openLightbox(parkLightbox, 1)}
                aria-label="View larger aerial rendering of the baseball and softball fields"
              >
                <img src="/images/img-3.jpg" alt="Aerial rendering of the baseball and softball fields" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="gallery" data-screen-label="Gallery" className="sj-section-y" style={{background: '#00214D', color: '#fff', padding: '100px 0'}}>
        <div className="sj-section-pad" style={{maxWidth: '1280px', margin: '0 auto', padding: '0 28px'}}>
          <div>
            <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#E7BA22', display: 'flex', alignItems: 'center', gap: '12px'}}>
              Gallery
            </div>
            <h2 style={{fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(38px,4.6vw,64px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', margin: '16px 0 0'}}>
              From the
              <span style={{color: '#E7BA22'}}>
                sidelines
              </span>
            </h2>
            <p style={{margin: '14px 0 0', maxWidth: '560px', fontSize: '16px', lineHeight: 'calc(1em + 10px)', color: '#D9E1EE'}}>
              Park renderings of the plan, plus photos from our community and game days.
            </p>
            <div className="sj-gallery-tabs" role="tablist" aria-label="Gallery categories">
              <button
                type="button"
                role="tab"
                aria-selected={galleryCategory === "park"}
                className={`sj-gallery-tab${galleryCategory === "park" ? " is-active" : ""}`}
                onClick={() => setGalleryCategory("park")}
              >
                <span style={{ display: "inline-block", transform: "skewX(12deg)" }}>Park</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={galleryCategory === "photos"}
                className={`sj-gallery-tab${galleryCategory === "photos" ? " is-active" : ""}`}
                onClick={() => setGalleryCategory("photos")}
              >
                <span style={{ display: "inline-block", transform: "skewX(12deg)" }}>Gallery</span>
              </button>
            </div>
          </div>
          <div className="sj-gallery-grid" role="tabpanel">
            {galleryItems.map((g, gIdx) => (
              <button
                key={g.src}
                type="button"
                className="sj-gallery-item"
                onClick={() => openLightbox(galleryLightbox, gIdx)}
                aria-label={`View larger: ${g.alt}`}
              >
                <img src={g.src} alt={g.alt} />
              </button>
            ))}
          </div>
        </div>
      </section>
      <section id="location" data-screen-label="Location & Google Maps" className="sj-fixed-bg sj-section-y" style={{position: 'relative', backgroundColor: '#1F5A22', backgroundImage: 'url(/images/img-location-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', color: '#fff', overflow: 'hidden', padding: '80px 0'}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,33,77,.48) 0%,rgba(0,33,77,.36) 45%,rgba(0,33,77,.52) 100%)', pointerEvents: 'none'}} aria-hidden="true" />
        <div className="sj-section-pad" style={{position: 'relative', zIndex: 1, maxWidth: '1280px', margin: '0 auto', padding: '0 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: '24px', alignItems: 'stretch'}}>
          <div style={{display: 'flex', alignItems: 'center', minWidth: '0'}}>
            <div style={{background: '#00214D', borderRadius: '18px', padding: '36px 34px 30px', borderBottom: '6px solid #E7BA22', boxShadow: '0 30px 70px rgba(0,0,0,.45)', position: 'relative', zIndex: '1'}}>
              <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#E7BA22'}}>
                Find Us
              </div>
              <h2 style={{fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(32px,3.6vw,48px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', margin: '12px 0 22px'}}>
                Coming to{" "}
                <span style={{color: '#E7BA22'}}>
                  Maiden Lane.
                </span>
              </h2>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start', padding: '16px 0', borderTop: '1px solid rgba(255,255,255,.14)'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 22V4">
                    </path>
                    <path d="M4 4h13l-2 4 2 4H4">
                    </path>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.2em', textTransform: 'uppercase', color: '#E7BA22', lineHeight: '1.4'}}>
                    Park Site
                  </div>
                  <a href={parkMapsUrl} target="_blank" rel="noopener noreferrer" style={{display: 'block', marginTop: '4px', fontSize: '17px', fontWeight: '800', lineHeight: '1.4', color: '#fff'}} data-hover='{"color": "#E7BA22"}'>
                    {'Corner of Maiden Lane & Hollywood Roads'}
                  </a>
                  <a href={parkMapsUrl} target="_blank" rel="noopener noreferrer" style={{display: 'block', marginTop: '2px', fontSize: '14px', color: '#C9D3E3', lineHeight: '1.5'}} data-hover='{"color": "#E7BA22"}'>
                    St. Joseph Charter Township, MI
                  </a>
                </div>
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start', padding: '16px 0', borderTop: '1px solid rgba(255,255,255,.14)'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z">
                    </path>
                    <circle cx="12" cy="10" r="3">
                    </circle>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.2em', textTransform: 'uppercase', color: '#E7BA22', lineHeight: '1.4'}}>
                    Site Size
                  </div>
                  <div style={{marginTop: '4px', fontSize: '17px', fontWeight: '800', lineHeight: '1.4'}}>
                    Nearly 40 acres
                  </div>
                  <div style={{marginTop: '2px', fontSize: '14px', color: '#C9D3E3', lineHeight: '1.5'}}>
                    Will become a St. Joseph Charter Township park
                  </div>
                </div>
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start', padding: '16px 0', borderTop: '1px solid rgba(255,255,255,.14)'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2">
                    </rect>
                    <path d="m22 6-10 7L2 6">
                    </path>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.2em', textTransform: 'uppercase', color: '#E7BA22', lineHeight: '1.4'}}>
                    Mailing Address
                  </div>
                  <a href={mailMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open mailing address in Google Maps" style={{display: 'block', marginTop: '4px', fontSize: '17px', fontWeight: '800', lineHeight: '1.45', color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px'}} data-hover='{"color": "#E7BA22"}'>
                    1816 Nash Dr.
                    <br />
                    St. Joseph, MI 49085
                  </a>
                </div>
              </div>
              <div className="sj-amenities">
                {[
                  { src: '/icons/parking.png', label: ['Ample', 'Parking'] },
                  { src: '/icons/spectator.png', label: ['Spectator', 'Areas'] },
                  { src: '/icons/restroom.png', label: ['Restrooms', '& Concessions'] },
                  { src: '/icons/accessible.png', label: ['Accessible', 'Facility'] },
                ].map((item) => (
                  <div key={item.src} style={{display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,.06)', borderRadius: '12px', padding: '14px 16px'}}>
                    <span style={{width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(231,186,34,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}} aria-hidden="true">
                      <img
                        src={item.src}
                        alt=""
                        width={30}
                        height={30}
                        style={{
                          display: 'block',
                          width: '30px',
                          height: '30px',
                          objectFit: 'contain',
                          filter: 'brightness(0) saturate(100%) invert(79%) sepia(61%) saturate(746%) hue-rotate(359deg) brightness(97%) contrast(92%)',
                        }}
                      />
                    </span>
                    <span style={{fontSize: '16px', fontWeight: '900', lineHeight: '1.25', color: '#fff', textTransform: 'uppercase', letterSpacing: '.02em'}}>
                      {item.label[0]}
                      <br />
                      {item.label[1]}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '22px'}}>
                <a href={parkDirectionsUrl} target="_blank" rel="noopener noreferrer" style={{display: 'inline-block', background: '#E7BA22', color: '#00214D', padding: '16px 30px', transform: 'skewX(-12deg)', borderRadius: '10px', fontWeight: '900', fontSize: '14px', letterSpacing: '.08em', textTransform: 'uppercase'}} data-hover='{"background": "#fff", "color": "#00214D"}'>
                  <span style={{display: 'inline-block', transform: 'skewX(12deg)'}}>
                    Get Directions
                  </span>
                </a>
                <a href="tel:2694146048" style={{display: 'inline-block', background: '#fff', color: '#00214D', padding: '16px 30px', transform: 'skewX(-12deg)', borderRadius: '10px', fontWeight: '900', fontSize: '14px', letterSpacing: '.08em', textTransform: 'uppercase'}} data-hover='{"background": "#E7BA22", "color": "#00214D"}'>
                  <span style={{display: 'inline-flex', alignItems: 'center', gap: '10px', transform: 'skewX(12deg)'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                    </svg>
                    269-414-6048
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div style={{position: 'relative', minHeight: '420px', minWidth: '0', borderRadius: '18px', overflow: 'hidden', border: '6px solid #E7BA22'}}>
            <iframe title="SJ Sports Park location" src="https://maps.google.com/maps?q=Maiden%20Ln%20%26%20Hollywood%20Rd%2C%20St.%20Joseph%2C%20MI&z=14&output=embed" style={{position: 'absolute', inset: '0', border: '0', width: '100%', height: '100%', display: 'block', filter: 'grayscale(.35) contrast(1.05)'}} loading="lazy">
            </iframe>
          </div>
        </div>
      </section>
      <section id="faq" data-screen-label="FAQ" className="sj-section-y" style={{ color: "#1A1F21", padding: "110px 0" }}>
        <div className="sj-section-pad" style={{ maxWidth: "920px", margin: "0 auto", padding: "0 28px" }}>
          <div style={{ fontSize: "12px", fontWeight: 900, letterSpacing: ".22em", textTransform: "uppercase", color: "#00214D" }}>
            FAQ
          </div>
          <h2 style={{ fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", fontSize: "clamp(34px,4vw,54px)", lineHeight: "calc(1em + 10px)", letterSpacing: "-.02em", margin: "16px 0 0", color: "#00214D" }}>
            Common questions
          </h2>
          <p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "calc(1em + 10px)", maxWidth: "620px" }}>
            Straight answers about the Foundation, the park, and the Build. Play. Belong. campaign.
          </p>
          <div className="sj-faq-list">
            {faqs.map((item) => (
              <div key={item.q} className="sj-faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" data-screen-label="Contact" className="sj-section-y" style={{background: '#fff', padding: '110px 0'}}>
        <div className="sj-section-pad" style={{maxWidth: '1280px', margin: '0 auto', padding: '0 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: '48px'}}>
          <div>
            <div style={{fontSize: '12px', fontWeight: '900', letterSpacing: '.22em', textTransform: 'uppercase', color: '#00214D', display: 'flex', alignItems: 'center', gap: '12px'}}>
              Contact
            </div>
            <h2 style={{fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(34px,4vw,54px)', lineHeight: 'calc(1em + 10px)', letterSpacing: '-.02em', margin: '16px 0 0', color: '#00214D'}}>
              Let’s talk.
            </h2>
            <p style={{fontSize: '17px', lineHeight: 'calc(1em + 10px)', margin: '18px 0 32px', maxWidth: '480px'}}>
              Want to sponsor, volunteer or just learn more about the park? Reach out and someone from our board will be in touch.
            </p>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,270px),1fr))', gap: '26px 24px'}}>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z">
                    </path>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.18em', textTransform: 'uppercase', color: '#5A6880', lineHeight: '1.4'}}>
                    Phone
                  </div>
                  <a href="tel:2694146048" style={{display: 'block', marginTop: '4px', fontSize: '18px', fontWeight: '800', color: '#00214D', lineHeight: '1.4'}} data-hover='{"color": "#1A1F21"}'>
                    269-414-6048
                  </a>
                </div>
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2">
                    </rect>
                    <path d="m22 6-10 7L2 6">
                    </path>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.18em', textTransform: 'uppercase', color: '#5A6880', lineHeight: '1.4'}}>
                    Email
                  </div>
                  <a href="mailto:sjyouthsports@gmail.com" className="sj-nowrap-safe" style={{display: 'block', marginTop: '4px', fontSize: '15px', fontWeight: '800', color: '#00214D', lineHeight: '1.4', whiteSpace: 'nowrap', wordBreak: 'break-word'}} data-hover='{"color": "#1A1F21"}'>
                    sjyouthsports@gmail.com
                  </a>
                </div>
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z">
                    </path>
                    <circle cx="12" cy="10" r="3">
                    </circle>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.18em', textTransform: 'uppercase', color: '#5A6880', lineHeight: '1.4'}}>
                    Mailing Address
                  </div>
                  <a href={mailMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open mailing address in Google Maps" style={{display: 'block', marginTop: '4px', fontSize: '16px', fontWeight: '600', lineHeight: '1.5', color: '#00214D', textDecoration: 'underline', textUnderlineOffset: '3px'}} data-hover='{"color": "#1A1F21"}'>
                    1816 Nash Dr.
                    <br />
                    St. Joseph, MI 49085
                  </a>
                </div>
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 22V4">
                    </path>
                    <path d="M4 4h13l-2 4 2 4H4">
                    </path>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.18em', textTransform: 'uppercase', color: '#5A6880', lineHeight: '1.4'}}>
                    Park Site
                  </div>
                  <a href={parkMapsUrl} target="_blank" rel="noopener noreferrer" style={{display: 'block', marginTop: '4px', fontSize: '16px', fontWeight: '600', lineHeight: '1.5', color: '#00214D'}} data-hover='{"color": "#1A1F21"}'>
                    {'Maiden Lane & Hollywood Rd.'}
                    <br />
                    St. Joseph Charter Township
                  </a>
                </div>
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', gap: '14px', alignItems: 'start'}}>
                <span style={{width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(231,186,34,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E7BA22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10">
                    </circle>
                    <path d="M12 6v6l4 2">
                    </path>
                  </svg>
                </span>
                <div>
                  <div style={{fontSize: '11px', fontWeight: '900', letterSpacing: '.18em', textTransform: 'uppercase', color: '#5A6880', lineHeight: '1.4'}}>
                    Hours
                  </div>
                  <div style={{marginTop: '4px', fontSize: '16px', fontWeight: '600', lineHeight: '1.5'}}>
                    Mon–Fri, 9 AM – 5 PM
                    <br />
                    Messages answered within 2 business days
                  </div>
                </div>
              </div>
            </div>
          </div>
          <form onSubmit={submit} className="sj-contact-form" style={{background: '#00214D', color: '#fff', display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '6px solid #E7BA22'}}>
            <div style={{fontWeight: '900', fontStyle: 'italic', fontSize: '28px', textTransform: 'uppercase'}}>
              Contact Us
            </div>
            {sent ? (
              <div style={{padding: '40px 0', fontSize: '18px', fontWeight: '700', lineHeight: '1.5', color: '#E7BA22'}}>
                Got it, thank you! We’ll be in touch soon.
              </div>
            ) : null}
            {notSent ? (
              <>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '14px'}}>
                  <input placeholder="Name" required style={{background: '#E8EDF3', border: '1px solid #C5CEDA', padding: '15px 16px', color: '#00214D', font: 'inherit', fontSize: '15px'}} />
                  <input placeholder="Email" type="email" required style={{background: '#E8EDF3', border: '1px solid #C5CEDA', padding: '15px 16px', color: '#00214D', font: 'inherit', fontSize: '15px'}} />
                </div>
                <select style={{background: '#E8EDF3', border: '1px solid #C5CEDA', padding: '15px 16px', color: '#00214D', font: 'inherit', fontSize: '15px'}}>
                  <option>
                    General question
                  </option>
                  <option>
                    Sponsorship
                  </option>
                  <option>
                    Facility rentals
                  </option>
                  <option>
                    Tournaments
                  </option>
                  <option>
                    Miracle League
                  </option>
                </select>
                <textarea placeholder="Message" rows={5} style={{background: '#E8EDF3', border: '1px solid #C5CEDA', padding: '15px 16px', color: '#00214D', font: 'inherit', fontSize: '15px', resize: 'vertical'}} />
                <button type="submit" style={{alignSelf: 'start', background: '#E7BA22', color: '#00214D', border: '0', padding: '17px 32px', transform: 'skewX(-12deg)', borderRadius: '10px', font: 'inherit', fontWeight: '900', fontSize: '14px', letterSpacing: '.08em', textTransform: 'uppercase', cursor: 'pointer'}} data-hover='{"background": "#fff"}'>
                  <span style={{display: 'inline-block', transform: 'skewX(12deg)'}}>
                    Send Message
                  </span>
                </button>
              </>
            ) : null}
          </form>
        </div>
      </section>
      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.items[lightbox.index]?.alt || "Image preview"}
          onClick={() => setLightbox(null)}
          style={{position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,12,28,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', cursor: 'zoom-out'}}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              maxWidth: 'min(1200px, 96vw)',
              maxHeight: '88vh',
            }}
          >
            {lightbox.items.length > 1 ? (
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous image"
                style={{flexShrink: 0, width: '44px', height: '44px', borderRadius: '50%', border: '0', background: '#E7BA22', color: '#00214D', fontSize: '26px', fontWeight: 900, cursor: 'pointer', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}
              >
                ‹
              </button>
            ) : null}
            <div style={{position: 'relative', maxWidth: '100%', maxHeight: '88vh', lineHeight: 0}}>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close image preview"
                style={{position: 'absolute', top: '10px', right: '10px', width: '40px', height: '40px', borderRadius: '50%', border: '0', background: '#E7BA22', color: '#00214D', fontSize: '24px', fontWeight: 900, cursor: 'pointer', lineHeight: 1, zIndex: 2}}
              >
                ×
              </button>
              <img
                src={lightbox.items[lightbox.index].src}
                alt={lightbox.items[lightbox.index].alt}
                style={{display: 'block', maxWidth: 'min(1080px, calc(96vw - 120px))', maxHeight: '88vh', width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '12px', boxShadow: '0 24px 80px rgba(0,0,0,.55)'}}
              />
            </div>
            {lightbox.items.length > 1 ? (
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next image"
                style={{flexShrink: 0, width: '44px', height: '44px', borderRadius: '50%', border: '0', background: '#E7BA22', color: '#00214D', fontSize: '26px', fontWeight: 900, cursor: 'pointer', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}
              >
                ›
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </SiteChrome>
  );
}
