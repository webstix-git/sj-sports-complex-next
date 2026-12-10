"use client";

import React, { useState } from "react";

export type SiteAmenity = {
  id: number;
  label: string;
  blurb: string;
  points: { x: number; y: number }[];
};

/**
 * Percentage coordinates relative to the clean site plan image,
 * aligned to the client's numbered key map.
 */
export const siteAmenities: SiteAmenity[] = [
  {
    id: 1,
    label: "Rocket Football Fields",
    blurb: "Full-size and practice turf fields for Rocket Football and multi-use play.",
    points: [
      { x: 57, y: 48 },
      { x: 61, y: 78 },
      { x: 69, y: 80 },
      { x: 75, y: 80 },
      { x: 81, y: 79 },
    ],
  },
  {
    id: 2,
    label: "Baseball Fields",
    blurb: "Regulation baseball diamonds for youth leagues and community games.",
    points: [
      { x: 19, y: 32 },
      { x: 19, y: 54 },
    ],
  },
  {
    id: 3,
    label: "Dedicated Softball Field",
    blurb: "A field designed specifically for softball play and scheduling.",
    points: [{ x: 39, y: 60 }],
  },
  {
    id: 4,
    label: "Miracle League Field",
    blurb: "An accessible field so athletes of every ability can take the field.",
    points: [{ x: 39, y: 40 }],
  },
  {
    id: 5,
    label: "Indoor Batting Cages",
    blurb: "Year-round indoor cages for practice, clinics, and training.",
    points: [{ x: 39, y: 82 }],
  },
  {
    id: 6,
    label: "Locker Rooms",
    blurb: "Team-ready locker room space for athletes and coaches.",
    points: [{ x: 50, y: 61 }],
  },
  {
    id: 7,
    label: "Concession Stand",
    blurb: "A central concession hub for game days and community events.",
    points: [{ x: 51, y: 53 }],
  },
  {
    id: 8,
    label: "Playground",
    blurb: "A play area for siblings and families between practices and games.",
    points: [{ x: 46, y: 48 }],
  },
  {
    id: 9,
    label: "Splash Pad",
    blurb: "A family splash pad near the plaza for cool-downs and play.",
    points: [{ x: 47, y: 40 }],
  },
  {
    id: 10,
    label: "1.5-Mile Walking Path",
    blurb: "A looping path that connects the park for walking, jogging, and access.",
    points: [
      { x: 16, y: 16 },
      { x: 57, y: 30 },
      { x: 37, y: 88 },
      { x: 87, y: 71 },
    ],
  },
  {
    id: 11,
    label: "Fitness Stations",
    blurb: "Workout stops placed along the walking path for community fitness.",
    points: [
      { x: 22, y: 7 },
      { x: 40, y: 29 },
      { x: 14, y: 68 },
      { x: 34, y: 74 },
      { x: 64, y: 58 },
      { x: 85, y: 85 },
    ],
  },
  {
    id: 12,
    label: "Parking Areas",
    blurb: "On-site parking lots sized for busy practice and game nights.",
    points: [
      { x: 47, y: 74 },
      { x: 73, y: 68 },
    ],
  },
];

type InteractiveSitePlanProps = {
  mapSrc?: string;
  mapAlt?: string;
};

export default function InteractiveSitePlan({
  mapSrc = "/images/brochure/plan-site-interactive.jpg",
  mapAlt = "Aerial site plan of Hanson Family Sports Park with interactive amenity markers",
}: InteractiveSitePlanProps) {
  const [activeId, setActiveId] = useState<number | null>(1);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const highlightId = hoveredId ?? activeId;

  const selectAmenity = (id: number) => {
    setActiveId((prev) => (prev === id ? prev : id));
  };

  return (
    <div className="sj-siteplan">
      <div className="sj-siteplan-head">
        <div
          style={{
            fontSize: "12px",
            fontWeight: 900,
            letterSpacing: ".22em",
            textTransform: "uppercase",
            color: "#00214D",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          Explore the Plan
        </div>
        <h3
          style={{
            margin: "12px 0 0",
            fontWeight: 900,
            fontStyle: "italic",
            textTransform: "uppercase",
            fontSize: "clamp(24px, 3.2vw, 36px)",
            lineHeight: "calc(1em + 8px)",
            letterSpacing: "-.02em",
            color: "#00214D",
          }}
        >
          Hanson Family Sports Park
        </h3>
        <p
          style={{
            margin: "12px 0 0",
            fontSize: "16px",
            lineHeight: "calc(1em + 10px)",
            maxWidth: "640px",
            textWrap: "pretty",
          }}
        >
          Tap a number on the map or in the key to explore each amenity.
        </p>
      </div>

      <div className="sj-siteplan-layout">
        <div
          className="sj-siteplan-stage"
          onMouseLeave={() => setHoveredId(null)}
        >
          <img
            className="sj-siteplan-image"
            src={mapSrc}
            alt={mapAlt}
            draggable={false}
          />

          {siteAmenities.map((amenity) =>
            amenity.points.map((point, pointIdx) => {
              const isActive = highlightId === amenity.id;
              return (
                <button
                  key={`${amenity.id}-${pointIdx}`}
                  type="button"
                  className={`sj-siteplan-pin sj-siteplan-pin-${amenity.id}${isActive ? " is-active" : ""}`}
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                  data-amenity-id={amenity.id}
                  data-amenity-label={amenity.label}
                  data-point-index={pointIdx}
                  data-x={point.x}
                  data-y={point.y}
                  aria-label={`${amenity.id}. ${amenity.label}`}
                  aria-pressed={activeId === amenity.id}
                  onMouseEnter={() => setHoveredId(amenity.id)}
                  onFocus={() => setHoveredId(amenity.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => selectAmenity(amenity.id)}
                >
                  <span>{amenity.id}</span>
                </button>
              );
            })
          )}
        </div>

        <ol className="sj-siteplan-legend" aria-label="Site plan key">
          {siteAmenities.map((amenity) => {
            const isActive = highlightId === amenity.id;
            return (
              <li key={amenity.id}>
                <button
                  type="button"
                  className={`sj-siteplan-legend-item${isActive ? " is-active" : ""}`}
                  aria-current={activeId === amenity.id ? "true" : undefined}
                  onMouseEnter={() => setHoveredId(amenity.id)}
                  onFocus={() => setHoveredId(amenity.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => selectAmenity(amenity.id)}
                >
                  <span className="sj-siteplan-legend-num" aria-hidden="true">
                    {amenity.id}
                  </span>
                  <span className="sj-siteplan-legend-text">
                    <strong>{amenity.label}</strong>
                    <span>{amenity.blurb}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
