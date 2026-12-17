"use client";

import React from "react";
import type { ProjectItem } from "@/data/projects";
import { withBasePath } from "@/lib/paths";

export function ProjectVisual({
  project,
  rounded = false,
}: {
  project: ProjectItem;
  rounded?: boolean;
}) {
  const frameClass = rounded
    ? "relative h-32 w-full overflow-hidden rounded-[8px] bg-[var(--bg-subtle)]"
    : "relative h-32 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]";

  const svgFrameClass = rounded
    ? "relative flex h-32 w-full items-center justify-center overflow-hidden rounded-[8px] bg-[var(--bg-subtle)] px-4"
    : "relative flex h-32 w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4";

  if (project.imagePath) {
    return (
      <div className={frameClass}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(project.imagePath)}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={svgFrameClass}>
      {/* Subtle Notion grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(var(--border-strong) 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px",
        }}
      />

      {project.visualType === "rf-cnn" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <path
            d="M8 52 Q24 52 32 44 T56 54 T78 18 T102 60 T126 24 T150 50 T174 36 T198 52 L232 52"
            fill="none"
            stroke="var(--accent-blue)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="66" y="12" width="44" height="54" rx="4" fill="var(--accent-red)" fillOpacity="0.1" stroke="var(--accent-red)" strokeDasharray="3 2" strokeWidth="1" />
          <text x="71" y="23" fontSize="7" fontFamily="monospace" fill="var(--accent-red)">
            RFI SPIKE
          </text>
          <text x="10" y="72" fontSize="7" fontFamily="monospace" fill="var(--ink-muted)">
            1D-CNN · Spectrum Classification
          </text>
        </svg>
      )}

      {project.visualType === "overwatch" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <circle cx="52" cy="40" r="24" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
          <circle cx="52" cy="40" r="14" fill="none" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="52" y1="40" x2="70" y2="26" stroke="var(--accent-blue)" strokeWidth="1.8" />
          <circle cx="65" cy="31" r="3" fill="var(--accent-red)" />
          <rect x="96" y="18" width="132" height="11" rx="3" fill="var(--bg)" stroke="var(--border)" />
          <rect x="96" y="34" width="102" height="11" rx="3" fill="var(--tag-blue-bg)" />
          <rect x="96" y="50" width="118" height="11" rx="3" fill="var(--bg)" stroke="var(--border)" />
          <text x="102" y="42" fontSize="7" fontFamily="monospace" fill="var(--tag-blue-fg)">
            SEDIC 2026 · TOP 10
          </text>
        </svg>
      )}

      {project.visualType === "telco" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <polyline
            points="16,58 54,48 92,52 130,30 168,36 206,18 224,22"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          {[
            [54, 48],
            [130, 30],
            [206, 18],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="var(--accent-blue)" />
          ))}
          <text x="16" y="20" fontSize="7.5" fontFamily="monospace" fill="var(--ink-muted)">
            TELCOPULSE · PREDICTIVE TELEMETRY
          </text>
        </svg>
      )}

      {project.visualType === "flood" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <path d="M16 44 Q64 26 118 42 T224 38" fill="none" stroke="var(--accent-blue)" strokeWidth="1.8" />
          <path d="M16 56 Q64 38 118 54 T224 50" fill="none" stroke="var(--accent-blue)" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="148" y="14" width="74" height="18" rx="3" fill="var(--tag-green-bg)" />
          <text x="155" y="26" fontSize="7" fontFamily="monospace" fill="var(--tag-green-fg)">
            AI4SDGs · R2
          </text>
          <text x="16" y="72" fontSize="7" fontFamily="monospace" fill="var(--ink-muted)">
            SATELLITE FLOOD RESILIENCE
          </text>
        </svg>
      )}

      {project.visualType === "uniscout" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <rect x="16" y="14" width="208" height="52" rx="5" fill="var(--bg)" stroke="var(--border-strong)" />
          <rect x="26" y="24" width="58" height="32" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <rect x="92" y="24" width="58" height="32" rx="3" fill="var(--tag-blue-bg)" />
          <rect x="158" y="24" width="56" height="32" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="102" y="42" fontSize="7" fontFamily="monospace" fill="var(--tag-blue-fg)">
            EVENTS
          </text>
        </svg>
      )}

      {project.visualType === "recall" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <rect x="76" y="18" width="96" height="48" rx="6" fill="var(--bg-hover)" stroke="var(--border)" />
          <rect x="68" y="12" width="96" height="48" rx="6" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <text x="84" y="34" fontSize="8" fontFamily="monospace" fill="var(--ink)">
            active recall
          </text>
          <text x="84" y="47" fontSize="7" fontFamily="monospace" fill="var(--accent-blue)">
            Flutter · Firestore
          </text>
        </svg>
      )}

      {project.visualType === "run2you" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          <circle cx="42" cy="44" r="6" fill="var(--accent-blue)" />
          <path d="M52 44 C95 44, 105 24, 152 24 C178 24, 184 44, 198 44" fill="none" stroke="var(--ink)" strokeDasharray="4 3" strokeWidth="1.6" />
          <circle cx="204" cy="44" r="6" fill="var(--accent-red)" />
          <text x="72" y="64" fontSize="7" fontFamily="monospace" fill="var(--ink-muted)">
            CAMPUS RUNNER DISPATCH
          </text>
        </svg>
      )}

      {project.visualType === "retail" && (
        <svg viewBox="0 0 240 80" className="relative z-10 h-20 w-full max-w-[230px]">
          {[
            { x: 38, h: 24 },
            { x: 68, h: 38 },
            { x: 98, h: 30 },
            { x: 128, h: 48 },
            { x: 158, h: 42 },
            { x: 188, h: 54 },
          ].map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={66 - b.h}
              width="18"
              height={b.h}
              rx="2"
              fill={i === 5 ? "var(--accent-blue)" : "var(--border-strong)"}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
