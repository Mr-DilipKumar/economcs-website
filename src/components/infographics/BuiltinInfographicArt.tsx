"use client";

import React from "react";
import type { BuiltinArtId } from "@/types/infographic";

export function BuiltinInfographicArt({
  artId,
  className = "h-full w-full",
}: {
  artId: BuiltinArtId;
  className?: string;
}) {
  switch (artId) {
    case "islm-mundell":
      return (
        <svg
          viewBox="0 0 640 380"
          className={className}
          role="img"
          aria-label="IS-LM and Mundell-Fleming diagram"
        >
          <rect width="640" height="380" rx="14" fill="#0f172a" />
          {/* Left Panel: IS-LM */}
          <rect x="20" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="36" y="46" fill="#e2e8f0" fontSize="14" fontWeight="700">
            IS–LM Equilibrium &amp; Ranges
          </text>
          {/* Axes */}
          <line x1="56" y1="74" x2="56" y2="320" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="320" x2="290" y2="320" stroke="#94a3b8" strokeWidth="2" />
          <text x="38" y="84" fill="#94a3b8" fontSize="12" fontWeight="700">r</text>
          <text x="278" y="338" fill="#94a3b8" fontSize="12" fontWeight="700">Y</text>
          {/* LM curve with flat Liquidity Trap + Intermediate + Vertical Classical */}
          <path
            d="M 66 290 L 135 290 Q 195 288 238 190 L 238 92"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <text x="72" y="280" fill="#5eead4" fontSize="11" fontWeight="700">
            Liquidity Trap (Fiscal 100%)
          </text>
          <text x="195" y="114" fill="#5eead4" fontSize="11" fontWeight="700">
            LM (Classical)
          </text>
          {/* IS curve & shift */}
          <line x1="88" y1="115" x2="225" y2="275" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />
          <line
            x1="126"
            y1="95"
            x2="262"
            y2="255"
            stroke="#a5b4fc"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <text x="90" y="110" fill="#a5b4fc" fontSize="12" fontWeight="700">IS</text>
          <text x="150" y="102" fill="#c7d2fe" fontSize="11" fontWeight="700">IS&apos; (G↑)</text>

          {/* Right Panel: Mundell-Fleming Matrix */}
          <rect x="330" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="346" y="46" fill="#e2e8f0" fontSize="14" fontWeight="700">
            Mundell–Fleming (Perfect Mobility)
          </text>
          <rect x="346" y="72" width="258" height="58" rx="8" fill="#064e3b" stroke="#10b981" />
          <text x="360" y="96" fill="#ecfdf5" fontSize="12" fontWeight="700">
            FIXED PEG: Fiscal Policy Wins
          </text>
          <text x="360" y="116" fill="#a7f3d0" fontSize="11">
            G↑ → r pressure → FX inflow → M↑ → Y↑↑
          </text>

          <rect x="346" y="142" width="258" height="58" rx="8" fill="#4c1d24" stroke="#f43f5e" />
          <text x="360" y="166" fill="#fff1f2" fontSize="12" fontWeight="700">
            FIXED PEG: Monetary Ineffective
          </text>
          <text x="360" y="186" fill="#fecdd3" fontSize="11">
            M↑ → outflows → RBI sells FX → M falls back
          </text>

          <rect x="346" y="212" width="258" height="58" rx="8" fill="#312e81" stroke="#818cf8" />
          <text x="360" y="236" fill="#eef2ff" fontSize="12" fontWeight="700">
            FLOATING RATE: Monetary Wins
          </text>
          <text x="360" y="256" fill="#c7d2fe" fontSize="11">
            M↑ → r↓ → FX depreciates → NX↑ → Y↑↑
          </text>

          <rect x="346" y="282" width="258" height="58" rx="8" fill="#451a03" stroke="#f59e0b" />
          <text x="360" y="306" fill="#fffbeb" fontSize="12" fontWeight="700">
            FLOATING RATE: Fiscal Crowded Out
          </text>
          <text x="360" y="326" fill="#fde68a" fontSize="11">
            G↑ → capital inflow → e appreciates → NX↓
          </text>
        </svg>
      );

    case "market-structures":
      return (
        <svg
          viewBox="0 0 640 380"
          className={className}
          role="img"
          aria-label="Monopoly DWL vs Monopolistic Competition Excess Capacity"
        >
          <rect width="640" height="380" rx="14" fill="#0f172a" />
          {/* Left: Monopoly & DWL */}
          <rect x="20" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="36" y="46" fill="#e2e8f0" fontSize="14" fontWeight="700">
            Monopoly: MR = MC &amp; Deadweight Loss
          </text>
          <line x1="56" y1="74" x2="56" y2="320" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="320" x2="290" y2="320" stroke="#94a3b8" strokeWidth="2" />
          {/* DWL triangle */}
          <polygon points="150,152 150,248 212,216" fill="#f43f5e" fillOpacity="0.45" stroke="#fb7185" />
          {/* Demand & MR */}
          <line x1="72" y1="90" x2="274" y2="292" stroke="#60a5fa" strokeWidth="3" />
          <line x1="72" y1="90" x2="188" y2="320" stroke="#a78bfa" strokeWidth="3" />
          {/* MC */}
          <path d="M 76 268 Q 165 256 268 174" fill="none" stroke="#34d399" strokeWidth="3" />
          {/* Monopoly price & quantity guides */}
          <line x1="150" y1="152" x2="150" y2="320" stroke="#cbd5e1" strokeDasharray="4 4" />
          <line x1="56" y1="152" x2="150" y2="152" stroke="#cbd5e1" strokeDasharray="4 4" />
          <circle cx="150" cy="248" r="4" fill="#facc15" />
          <text x="172" y="218" fill="#fecdd3" fontSize="11" fontWeight="700">DWL</text>
          <text x="36" y="156" fill="#f8fafc" fontSize="11" fontWeight="700">Pm</text>
          <text x="142" y="338" fill="#f8fafc" fontSize="11" fontWeight="700">Qm</text>
          <text x="206" y="338" fill="#34d399" fontSize="11" fontWeight="700">Qc</text>
          <text x="255" y="274" fill="#93c5fd" fontSize="11" fontWeight="700">AR</text>
          <text x="174" y="308" fill="#c4b5fd" fontSize="11" fontWeight="700">MR</text>

          {/* Right: Oligopoly Output Comparison */}
          <rect x="330" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="346" y="46" fill="#e2e8f0" fontSize="14" fontWeight="700">
            Output Ladder (As % of Competitive Qc)
          </text>
          {[
            { label: "Monopoly / Cartel", pct: "50%", w: 120, color: "#f43f5e", y: 92 },
            { label: "Cournot Duopoly", pct: "67%", w: 160, color: "#f59e0b", y: 152 },
            { label: "Stackelberg (Leader+Follower)", pct: "75%", w: 180, color: "#818cf8", y: 212 },
            { label: "Bertrand / Perfect Comp.", pct: "100%", w: 240, color: "#10b981", y: 272 },
          ].map((row) => (
            <g key={row.label}>
              <text x="348" y={row.y - 6} fill="#cbd5e1" fontSize="12" fontWeight="600">
                {row.label} ({row.pct})
              </text>
              <rect x="348" y={row.y} width="240" height="24" rx="6" fill="#0f172a" />
              <rect x="348" y={row.y} width={row.w} height="24" rx="6" fill={row.color} />
            </g>
          ))}
        </svg>
      );

    case "cost-curves":
      return (
        <svg
          viewBox="0 0 640 380"
          className={className}
          role="img"
          aria-label="Short-run MC, ATC, AVC, AFC curves and Shutdown/Break-even"
        >
          <rect width="640" height="380" rx="14" fill="#0f172a" />
          <rect x="24" y="20" width="592" height="340" rx="12" fill="#1e293b" stroke="#334155" />
          <text x="44" y="48" fill="#f8fafc" fontSize="15" fontWeight="700">
            Short-Run Cost Geometry &amp; Competitive Supply Thresholds
          </text>
          <line x1="74" y1="74" x2="74" y2="322" stroke="#94a3b8" strokeWidth="2" />
          <line x1="74" y1="322" x2="585" y2="322" stroke="#94a3b8" strokeWidth="2" />
          {/* AFC falling smoothly */}
          <path d="M 96 168 Q 145 275 540 308" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 4" />
          <text x="544" y="311" fill="#94a3b8" fontSize="12" fontWeight="700">AFC</text>
          {/* AVC U-shape */}
          <path d="M 108 262 Q 250 288 515 162" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="520" y="164" fill="#38bdf8" fontSize="12" fontWeight="700">AVC</text>
          {/* ATC U-shape */}
          <path d="M 118 118 Q 285 248 535 128" fill="none" stroke="#818cf8" strokeWidth="3.5" />
          <text x="540" y="130" fill="#a5b4fc" fontSize="12" fontWeight="700">ATC</text>
          {/* MC swoosh cutting min AVC and min ATC */}
          <path d="M 122 288 Q 202 308 258 258 T 402 84" fill="none" stroke="#10b981" strokeWidth="4" />
          <text x="408" y="90" fill="#34d399" fontSize="13" fontWeight="700">SMC = Supply</text>
          {/* Annotated Points */}
          <circle cx="258" cy="258" r="5.5" fill="#f59e0b" />
          <text x="176" y="250" fill="#fde68a" fontSize="11" fontWeight="700">
            Shutdown (P = min AVC)
          </text>
          <circle cx="318" cy="196" r="5.5" fill="#10b981" />
          <text x="236" y="182" fill="#a7f3d0" fontSize="11" fontWeight="700">
            Break-Even (P = min ATC)
          </text>
        </svg>
      );

    case "growth-solow":
      return (
        <svg
          viewBox="0 0 640 380"
          className={className}
          role="img"
          aria-label="Solow Growth Steady State and Golden Rule Diagram"
        >
          <rect width="640" height="380" rx="14" fill="#0f172a" />
          <rect x="20" y="20" width="350" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="36" y="46" fill="#f8fafc" fontSize="14" fontWeight="700">
            Solow Diagram &amp; Golden Rule
          </text>
          <line x1="56" y1="74" x2="56" y2="320" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="320" x2="345" y2="320" stroke="#94a3b8" strokeWidth="2" />
          {/* Output f(k) */}
          <path d="M 56 320 Q 150 135 335 100" fill="none" stroke="#60a5fa" strokeWidth="3.5" />
          <text x="304" y="92" fill="#93c5fd" fontSize="12" fontWeight="700">f(k)</text>
          {/* Saving sf(k) */}
          <path d="M 56 320 Q 150 225 335 202" fill="none" stroke="#10b981" strokeWidth="3.5" />
          <text x="304" y="196" fill="#6ee7b7" fontSize="12" fontWeight="700">s f(k)</text>
          {/* Break-even line (n+g+delta)k */}
          <line x1="56" y1="320" x2="320" y2="165" stroke="#f59e0b" strokeWidth="3" />
          <text x="275" y="156" fill="#fde68a" fontSize="11" fontWeight="700">(n+g+δ)k</text>
          {/* Steady state vertical */}
          <circle cx="232" cy="216" r="5.5" fill="#facc15" />
          <line x1="232" y1="126" x2="232" y2="320" stroke="#cbd5e1" strokeDasharray="4 4" />
          <text x="226" y="338" fill="#f8fafc" fontSize="12" fontWeight="700">k*</text>
          <text x="238" y="172" fill="#bfdbfe" fontSize="11" fontWeight="700">c*</text>

          {/* Right box: Key formulas */}
          <rect x="386" y="20" width="234" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="402" y="46" fill="#f8fafc" fontSize="14" fontWeight="700">
            Growth Formula Cheat Sheet
          </text>
          {[
            { head: "Harrod–Domar Warranted", body: "gw = s / v (fixed K/Y ratio)", bg: "#312e81" },
            { head: "Solow Steady State", body: "s·f(k*) = (n + g + δ)·k*", bg: "#064e3b" },
            { head: "Golden Rule Condition", body: "MPK = f'(k*) = n + g + δ", bg: "#451a03" },
            { head: "Growth Accounting", body: "gY = gA + α·gK + (1−α)·gL", bg: "#3f1d38" },
          ].map((card, i) => (
            <g key={card.head}>
              <rect x="402" y={70 + i * 68} width="202" height="54" rx="8" fill={card.bg} />
              <text x="414" y={92 + i * 68} fill="#f8fafc" fontSize="12" fontWeight="700">
                {card.head}
              </text>
              <text x="414" y={111 + i * 68} fill="#e2e8f0" fontSize="11">
                {card.body}
              </text>
            </g>
          ))}
        </svg>
      );

    case "deficits-rbi":
      return (
        <svg
          viewBox="0 0 640 380"
          className={className}
          role="img"
          aria-label="Union Budget Deficits and RBI LAF Corridor"
        >
          <rect width="640" height="380" rx="14" fill="#0f172a" />
          <rect x="20" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="36" y="46" fill="#f8fafc" fontSize="14" fontWeight="700">
            Union Budget Deficits
          </text>
          <rect x="36" y="72" width="258" height="72" rx="8" fill="#1e3a8a" stroke="#60a5fa" />
          <text x="48" y="96" fill="#eff6ff" fontSize="12" fontWeight="700">Revenue Deficit (RD)</text>
          <text x="48" y="116" fill="#bfdbfe" fontSize="11">Revenue Exp − Revenue Receipts</text>
          <text x="48" y="133" fill="#93c5fd" fontSize="10">Effective RD = RD − Capital Creation Grants</text>

          <rect x="36" y="160" width="258" height="78" rx="8" fill="#064e3b" stroke="#10b981" />
          <text x="48" y="186" fill="#ecfdf5" fontSize="12" fontWeight="700">Fiscal Deficit (FD)</text>
          <text x="48" y="206" fill="#a7f3d0" fontSize="11">Total Exp − (Rev Rec + Non-Debt Cap)</text>
          <text x="48" y="224" fill="#6ee7b7" fontSize="10">= Net Total Borrowing Requirement</text>

          <rect x="36" y="254" width="258" height="78" rx="8" fill="#4c1d24" stroke="#f43f5e" />
          <text x="48" y="280" fill="#fff1f2" fontSize="12" fontWeight="700">Primary Deficit (PD)</text>
          <text x="48" y="300" fill="#fecdd3" fontSize="11">Fiscal Deficit − Interest Payments</text>
          <text x="48" y="318" fill="#fda4af" fontSize="10">PD = 0 ⇒ borrowing solely pays past interest</text>

          <rect x="330" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="346" y="46" fill="#f8fafc" fontSize="14" fontWeight="700">
            RBI LAF Policy Rate Corridor
          </text>
          <rect x="350" y="82" width="250" height="58" rx="8" fill="#7c2d12" stroke="#fb923c" />
          <text x="364" y="106" fill="#fff7ed" fontSize="12" fontWeight="700">MSF / Bank Rate (Ceiling)</text>
          <text x="364" y="125" fill="#fed7aa" fontSize="11">Repo + 25 bps (Overnight emergency loans)</text>

          <rect x="350" y="162" width="250" height="62" rx="8" fill="#312e81" stroke="#818cf8" />
          <text x="364" y="188" fill="#eef2ff" fontSize="13" fontWeight="700">Policy Repo Rate (Anchor)</text>
          <text x="364" y="208" fill="#c7d2fe" fontSize="11">6-Member MPC Benchmark Anchor</text>

          <rect x="350" y="246" width="250" height="58" rx="8" fill="#064e3b" stroke="#34d399" />
          <text x="364" y="270" fill="#ecfdf5" fontSize="12" fontWeight="700">SDF Rate (Corridor Floor)</text>
          <text x="364" y="289" fill="#a7f3d0" fontSize="11">Repo − 25 bps (No collateral required)</text>
        </svg>
      );

    case "public-externalities":
    default:
      return (
        <svg
          viewBox="0 0 640 380"
          className={className}
          role="img"
          aria-label="Public Goods 2x2 Matrix and Negative Externality Pigouvian Tax"
        >
          <rect width="640" height="380" rx="14" fill="#0f172a" />
          {/* Left 2x2 Matrix */}
          <rect x="20" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="36" y="46" fill="#f8fafc" fontSize="14" fontWeight="700">
            4 Types of Economic Goods
          </text>
          <rect x="36" y="72" width="122" height="126" rx="8" fill="#1e3a8a" stroke="#60a5fa" />
          <text x="48" y="96" fill="#fff" fontSize="12" fontWeight="700">Private Goods</text>
          <text x="48" y="116" fill="#bfdbfe" fontSize="10.5">Rival + Excludable</text>
          <text x="48" y="136" fill="#dbeafe" fontSize="10">Horizontal ∑ Demand</text>

          <rect x="172" y="72" width="122" height="126" rx="8" fill="#7c2d12" stroke="#fb923c" />
          <text x="184" y="96" fill="#fff" fontSize="12" fontWeight="700">Common-Pool</text>
          <text x="184" y="116" fill="#fed7aa" fontSize="10.5">Rival + Non-Exclud.</text>
          <text x="184" y="136" fill="#ffedd5" fontSize="10">Overuse / Tragedy</text>

          <rect x="36" y="214" width="122" height="126" rx="8" fill="#4c1d95" stroke="#a78bfa" />
          <text x="48" y="238" fill="#fff" fontSize="12" fontWeight="700">Club Goods</text>
          <text x="48" y="258" fill="#ddd6fe" fontSize="10.5">Non-Rival + Exclud.</text>
          <text x="48" y="278" fill="#ede9fe" fontSize="10">Toll roads / Streaming</text>

          <rect x="172" y="214" width="122" height="126" rx="8" fill="#064e3b" stroke="#34d399" />
          <text x="184" y="238" fill="#fff" fontSize="12" fontWeight="700">Public Goods</text>
          <text x="184" y="258" fill="#a7f3d0" fontSize="10.5">Non-Rival + Non-Ex.</text>
          <text x="184" y="278" fill="#d1fae5" fontSize="10">Vertical ∑ MRS = MC</text>

          {/* Right: Pigouvian Externality Chart */}
          <rect x="330" y="20" width="290" height="340" rx="10" fill="#1e293b" stroke="#334155" />
          <text x="346" y="46" fill="#f8fafc" fontSize="14" fontWeight="700">
            Pigouvian Tax &amp; Tax Incidence
          </text>
          <line x1="366" y1="74" x2="366" y2="275" stroke="#94a3b8" strokeWidth="2" />
          <line x1="366" y1="275" x2="592" y2="275" stroke="#94a3b8" strokeWidth="2" />
          {/* Demand / SMB */}
          <line x1="382" y1="95" x2="575" y2="255" stroke="#60a5fa" strokeWidth="3" />
          <text x="536" y="212" fill="#93c5fd" fontSize="11" fontWeight="700">D = SMB</text>
          {/* MPC and MSC */}
          <line x1="382" y1="248" x2="575" y2="132" stroke="#34d399" strokeWidth="3" />
          <text x="546" y="132" fill="#6ee7b7" fontSize="11" fontWeight="700">MPC</text>
          <line x1="382" y1="196" x2="545" y2="96" stroke="#f43f5e" strokeWidth="3" />
          <text x="528" y="88" fill="#fda4af" fontSize="11" fontWeight="700">MSC = MPC + MD</text>
          {/* Efficient tax arrow */}
          <line x1="455" y1="152" x2="455" y2="204" stroke="#facc15" strokeWidth="3" />
          <text x="462" y="176" fill="#fde047" fontSize="11" fontWeight="700">t* = MD</text>
          <rect x="346" y="294" width="258" height="48" rx="8" fill="#0f172a" stroke="#334155" />
          <text x="358" y="314" fill="#f8fafc" fontSize="11.5" fontWeight="700">
            Tax Burden Split Rule:
          </text>
          <text x="358" y="331" fill="#cbd5e1" fontSize="11">
            Buyer / Seller share = Es / |Ed| (Inelastic pays more!)
          </text>
        </svg>
      );
  }
}
