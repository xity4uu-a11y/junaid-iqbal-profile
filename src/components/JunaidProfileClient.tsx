"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  Copy,
  Landmark,
  Linkedin,
  Mail,
  Music,
  Play,
  Radio,
  Tv,
} from "lucide-react";

interface Episode {
  id: string;
  show: string;
  episode: string;
  title: string;
  angle: string;
  notes: string[];
}

const EPISODES: Episode[] = [
  {
    id: "cWqhO4R8nqo",
    show: "The Pakistan Experience",
    episode: "EP #412",
    title: "Why Investing in Pakistan Is Difficult — And How to Fix It",
    angle: "Macro Reality × Operator Playbook",
    notes: [
      "Breaks down why capital flees policy inconsistency rather than lack of local talent.",
      "Draws direct lessons from scaling Careem in Pakistan vs. regional GCC markets.",
      "Makes the case for brand-building, exports, and sober institutional reform.",
    ],
  },
  {
    id: "m3XBxbX43wk",
    show: "Thought Behind Things (TBT)",
    episode: "EP #357",
    title: "Can Pakistan's Economy Be Fixed? Ft. Junaid Iqbal",
    angle: "CNBC Roots × Shark Tank Lens",
    notes: [
      "Traces the arc from financial journalism and CNBC Pakistan into investment banking.",
      "Separates structural fiscal math from television politics and noise.",
      "Explains what makes an early-stage Pakistani founder investable in hard macro cycles.",
    ],
  },
  {
    id: "-CdEAIfIOWQ",
    show: "Talha Ahad Podcast",
    episode: "EP #166",
    title: "From Careem to Shark Tank — Pakistan's Startup Dilemma",
    angle: "Venture Capital × Local Product",
    notes: [
      "Compares venture-backed consumer tech against cash-flowing traditional businesses.",
      "Behind-the-scenes takeaways from evaluating founders on Shark Tank Pakistan.",
      "Why unit economics and local distribution outlast global pitch-deck trends.",
    ],
  },
  {
    id: "HZ3JG_YpacE",
    show: "Raftaar Now × Farhan Mallick",
    episode: "SPECIAL",
    title: "No One Will Save Pakistan — Reforms, CPEC & The Future",
    angle: "Unfiltered Structural Analysis",
    notes: [
      "Blunt diagnosis of tax-base distortion, energy costs, and delayed privatization.",
      "Why private industrial capacity and productivity must carry national growth.",
      "Calls on the business and tech class to step up with real institutional execution.",
    ],
  },
];

const THESIS_CARDS = [
  {
    id: "macro",
    label: "01 · Macro & Reform",
    headline: "Move Past Headlines. Read The Structural Balance Sheet.",
    reality:
      "Most public debate in Pakistan runs on daily political noise while ignoring core ratios: narrow tax incidence, circular energy debt, and low export complexity.",
    bottleneck:
      "Without predictable fiscal policy and formal capital markets, domestic savings stay trapped in unproductive plots instead of productive industry.",
    opportunity:
      "Platforms like Pakistan & Counting exist to put verified data in front of citizens, founders, and policymakers—because reform begins when the numbers become unavoidable.",
  },
  {
    id: "tech",
    label: "02 · Tech & Fintech",
    headline: "Distribution Beats Hype In Emerging Markets.",
    reality:
      "Scaling Careem across Pakistan and leading Careem Pay globally proved that Pakistani consumers adopt digital products fast when trust and daily utility are solved.",
    bottleneck:
      "Copy-paste Silicon Valley burn models collapse when purchasing power tightens and macro volatility hits FX.",
    opportunity:
      "At Salt Ventures, the focus across Pakistan, UAE, and Saudi Arabia is capital-efficient builders solving payments, logistics, retail, and agri-supply chains.",
  },
  {
    id: "industry",
    label: "03 · Industrial Scale",
    headline: "Bridging Venture Speed With Institutional Stewardship.",
    reality:
      "Software alone cannot carry a 240-million-person economy—energy, petrochemicals, telecom towers, and modern agriculture set the floor for everyone else.",
    bottleneck:
      "Legacy conglomerates and modern startups too often speak completely different languages.",
    opportunity:
      "Stepping into Engro Corporation as President & CEO-Designate (April 2027) represents a rare bridge between institutional industrial scale and modern technology leadership.",
  },
  {
    id: "culture",
    label: "04 · Creative Economy",
    headline: "A Country Without Culture Loses Its Soft Power.",
    reality:
      "Co-founding Salt Arts grew from a simple conviction: independent music, design, and storytelling are real economic assets, not afterthoughts.",
    bottleneck:
      "Creative talent in Pakistan routinely lacks structured production, commercial monetization, and global distribution.",
    opportunity:
      "Treating arts and media with corporate discipline builds both cultural confidence at home and brand equity for Pakistan abroad.",
  },
];

const ARC_STOPS = [
  {
    year: "2005",
    org: "CNBC Pakistan",
    role: "Launch Team & Anchor ('Power Lunch')",
    note: "Helped introduce Pakistan's first live stock-market television broadcast after B.A. Economics (Univ. of Michigan).",
  },
  {
    year: "2010s",
    org: "Elixir Securities & BMA",
    role: "Chief Executive Officer",
    note: "Co-managed ~USD 1.6B in corporate finance & privatization transactions, including the HBL stake sale. Harvard Business School exec. alumni.",
  },
  {
    year: "2016–21",
    org: "Careem & Careem Pay",
    role: "MD Pakistan · Regional KSA · Global Head Careem Pay",
    note: "Scaled ride-hailing nationwide in Pakistan before expanding leadership into Saudi Arabia and global fintech post-Uber acquisition.",
  },
  {
    year: "2021+",
    org: "Salt Ventures · Salt Arts · Caravan Media",
    role: "Founder & CEO · Shark Tank Pakistan",
    note: "Built MENAP venture arm, Pakistan & Counting economic media, Salt Arts cultural house, and joined Shark Tank Pakistan Season 1.",
  },
  {
    year: "2027",
    org: "Engro Corporation",
    role: "President & CEO-Designate (Effective April 2027)",
    note: "Serving as Advisor to CEO of Engro Holdings ahead of leading one of Pakistan's premier industrial conglomerates.",
  },
];

export function JunaidProfileClient() {
  const [activeEp, setActiveEp] = useState<Episode>(EPISODES[0]);
  const [playing, setPlaying] = useState(false);
  const [activeThesis, setActiveThesis] = useState(THESIS_CARDS[0].id);
  const [activeArc, setActiveArc] = useState(4);
  const [copied, setCopied] = useState(false);

  const thesis = THESIS_CARDS.find((t) => t.id === activeThesis) ?? THESIS_CARDS[0];
  const arcStop = ARC_STOPS[activeArc] ?? ARC_STOPS[4];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("info@caravanmedia.co");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f3ec] text-[#0b1215]">
      {/* Broadsheet Live Edition Bar */}
      <div className="border-b border-[#0b1215]/15 bg-[#0b1215] text-[#f6f3ec]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
            <span>On The Record · Official Executive Hub</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[#b4bec2]">
            <span>Engro Corp (CEO-Designate, Apr 2027)</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Salt Ventures</span>
            <span className="hidden md:inline">·</span>
            <span className="hidden md:inline">Pakistan &amp; Counting</span>
          </div>
        </div>
      </div>

      {/* Crisp Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#0b1215]/12 bg-[#f6f3ec]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#0b1215]">
              Junaid Iqbal
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#047857] sm:inline">
              / jiqbalpk
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-[#374151] md:flex">
            <a href="#hub" className="transition-colors hover:text-[#047857]">
              Official Hub
            </a>
            <a href="#broadcast" className="transition-colors hover:text-[#047857]">
              On The Record
            </a>
            <a href="#thesis" className="transition-colors hover:text-[#047857]">
              Macro → Venture
            </a>
            <a href="#arc" className="transition-colors hover:text-[#047857]">
              2005–2027 Arc
            </a>
            <a
              href="#desk"
              className="bg-[#0b1215] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f6f3ec] transition-colors hover:bg-[#047857]"
            >
              Media &amp; Desk
            </a>
          </nav>
        </div>
      </header>

      {/* ASYMMETRIC BENTO HERO — INSTANTLY UPGRADES LINKTR.EE/JIQBALPK */}
      <section id="top" className="border-b border-[#d9d2c5]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Editorial Masthead Statement */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#047857]">
                  Karachi · Dubai · Riyadh · MENAP
                </p>
                <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.02] tracking-tight text-[#0b1215] sm:text-6xl lg:text-[74px]">
                  Data over noise.
                  <br />
                  <span className="italic text-[#047857]">Institutions</span> over hype.
                </h1>
                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#374151]">
                  From anchoring Pakistan&apos;s first live stock-market broadcast on{" "}
                  <strong className="font-semibold text-[#0b1215]">CNBC Pakistan</strong> and
                  leading <strong className="font-semibold text-[#0b1215]">USD 1.6B</strong> in
                  investment banking transactions, to scaling{" "}
                  <strong className="font-semibold text-[#0b1215]">Careem &amp; Careem Pay</strong>,
                  founding <strong className="font-semibold text-[#0b1215]">Salt Ventures</strong>{" "}
                  &amp;{" "}
                  <strong className="font-semibold text-[#0b1215]">Pakistan &amp; Counting</strong>,
                  and preparing to lead{" "}
                  <strong className="font-semibold text-[#0b1215]">Engro Corporation</strong> as
                  President &amp; CEO in April 2027.
                </p>
              </div>

              {/* Quick Credentials Ticker */}
              <div className="mt-8 grid grid-cols-3 gap-px border border-[#0b1215]/15 bg-[#0b1215]/15">
                {[
                  { k: "Education", v: "U of Michigan · HBS" },
                  { k: "Capital Markets", v: "~USD 1.6B Deals" },
                  { k: "Next Mandate", v: "Engro CEO (2027)" },
                ].map((s) => (
                  <div key={s.k} className="bg-white px-4 py-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6b7280]">
                      {s.k}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#0b1215] sm:text-sm">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Bento Command Dock (Executive Replacement for Linktree) */}
            <div id="hub" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {/* Featured Real Broadcast Card */}
              <a
                href="#broadcast"
                onClick={() => {
                  setActiveEp(EPISODES[0]);
                  setPlaying(true);
                }}
                className="group relative col-span-1 overflow-hidden border border-[#0b1215] bg-[#0b1215] sm:col-span-2"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={`https://i.ytimg.com/vi/${EPISODES[0].id}/hqdefault.jpg`}
                    alt="Junaid Iqbal on The Pakistan Experience #412"
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1215] via-[#0b1215]/30 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 bg-[#b91c1c] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
                    <Radio className="h-3 w-3" />
                    Watch · #TPE 412
                  </span>
                  <span className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f3ec] text-[#0b1215] transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="font-serif text-lg leading-snug">
                      Why Investing in Pakistan Is Difficult — And How to Fix It
                    </p>
                  </div>
                </div>
              </a>

              {/* Direct Executive Dock Cards */}
              <a
                href="https://saltventures.pk"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between border border-[#d9d2c5] bg-white p-4 transition-colors hover:border-[#047857]"
              >
                <div className="flex items-center justify-between">
                  <Briefcase className="h-4 w-4 text-[#047857]" />
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6b7280] group-hover:text-[#047857]" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6b7280]">
                    Venture Capital
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-[#0b1215]">
                    Salt Ventures
                  </p>
                </div>
              </a>

              <a
                href="https://pakistanandcounting.com"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between border border-[#d9d2c5] bg-white p-4 transition-colors hover:border-[#047857]"
              >
                <div className="flex items-center justify-between">
                  <BarChart3 className="h-4 w-4 text-[#047857]" />
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6b7280] group-hover:text-[#047857]" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6b7280]">
                    Economic Media
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-[#0b1215]">
                    Pakistan &amp; Counting
                  </p>
                </div>
              </a>

              <a
                href="https://www.engro.com"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between border border-[#d9d2c5] bg-white p-4 transition-colors hover:border-[#047857]"
              >
                <div className="flex items-center justify-between">
                  <Landmark className="h-4 w-4 text-[#047857]" />
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6b7280] group-hover:text-[#047857]" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6b7280]">
                    CEO-Designate · 2027
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-[#0b1215]">
                    Engro Corporation
                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/jiqbalpk/"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between border border-[#0b1215] bg-[#047857] p-4 text-white transition-opacity hover:opacity-95"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className="h-4 w-4 text-[#d1fae5]" />
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#d1fae5]" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a7f3d0]">
                    Essays &amp; Data Briefs
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-white">
                    LinkedIn / jiqbalpk
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ON THE RECORD — REAL BROADCAST & PODCAST STUDIO */}
      <section id="broadcast" className="border-b border-[#d9d2c5] bg-[#0b1215] py-20 text-[#f6f3ec]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#34d399]">
                <Tv className="h-3.5 w-3.5" />
                <span>01 · Broadcast &amp; Long-Form Archive</span>
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-white sm:text-5xl">
                On The Record
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#9ca3af]">
              Four unedited conversations spanning macroeconomic reform, Careem&apos;s operating
              lessons, Shark Tank Pakistan, and building real institutional capacity.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Player + Operator Briefing Notes */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden border border-white/15 bg-black">
                <div className="relative aspect-video w-full">
                  {playing ? (
                    <iframe
                      key={activeEp.id}
                      src={`https://www.youtube-nocookie.com/embed/${activeEp.id}?autoplay=1&rel=0&modestbranding=1`}
                      title={activeEp.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="group relative h-full w-full text-left"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${activeEp.id}/hqdefault.jpg`}
                        alt={activeEp.title}
                        className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/50 bg-[#0b1215]/80 text-white transition-all group-hover:scale-110 group-hover:border-[#34d399] group-hover:bg-[#047857]">
                          <Play className="ml-1 h-8 w-8 fill-current" />
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#34d399]">
                          {activeEp.show} · {activeEp.episode}
                        </span>
                        <h3 className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                          {activeEp.title}
                        </h3>
                      </div>
                    </button>
                  )}
                </div>

                <div className="border-t border-white/12 bg-[#11191d] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#34d399]">
                      Key Discussion Points · {activeEp.angle}
                    </span>
                    <a
                      href={`https://www.youtube.com/watch?v=${activeEp.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d1d5db] hover:text-white"
                    >
                      Open YouTube
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                  <ul className="mt-4 grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#cbd5e1] sm:grid-cols-3">
                    {activeEp.notes.map((n) => (
                      <li key={n} className="border-l border-[#047857] pl-3">
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Episode Selector Stack */}
            <div className="space-y-3 lg:col-span-4">
              {EPISODES.map((ep) => {
                const selected = ep.id === activeEp.id;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => {
                      setActiveEp(ep);
                      setPlaying(true);
                    }}
                    className={`flex w-full gap-3.5 border p-3.5 text-left transition-all ${
                      selected
                        ? "border-[#34d399] bg-[#132024]"
                        : "border-white/10 bg-[#10171b] hover:border-white/30"
                    }`}
                  >
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-black">
                      <img
                        src={`https://i.ytimg.com/vi/${ep.id}/mqdefault.jpg`}
                        alt={ep.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#34d399]">
                        {ep.show} · {ep.episode}
                      </p>
                      <p className="mt-1 line-clamp-2 font-serif text-sm leading-snug text-white">
                        {ep.title}
                      </p>
                    </div>
                  </button>
                );
              })}

              <div className="border border-white/10 bg-[#10171b] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9ca3af]">
                  Original Series
                </p>
                <p className="mt-1 font-serif text-lg text-white">Pakistan &amp; Counting</p>
                <p className="mt-1 text-xs leading-relaxed text-[#9ca3af]">
                  Data-driven economic deep-dives, sector reports, and the &ldquo;Investing in
                  Pakistan&rdquo; financial literacy initiative.
                </p>
                <a
                  href="https://pakistanandcounting.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#34d399] hover:underline"
                >
                  Visit pakistanandcounting.com
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE MACRO → VENTURE THESIS MATRIX (HIS EXACT LINKEDIN VOICE) */}
      <section id="thesis" className="border-b border-[#d9d2c5] bg-[#f6f3ec] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#d9d2c5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#047857]">
                02 · Analytical Framework
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#0b1215] sm:text-5xl">
                The Macro → Builder Lens
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#4b5563]">
              How Junaid connects national balance-sheet numbers directly to startup execution,
              industrial strategy, and cultural soft power.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {THESIS_CARDS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveThesis(t.id)}
                className={`border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  t.id === activeThesis
                    ? "border-[#0b1215] bg-[#0b1215] text-[#f6f3ec]"
                    : "border-[#d4ccbe] bg-white text-[#374151] hover:border-[#0b1215]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-6 border border-[#0b1215]/15 bg-white p-7 sm:p-10">
            <h3 className="max-w-3xl font-serif text-3xl leading-snug text-[#0b1215] sm:text-4xl">
              {thesis.headline}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#e5dfd3] pt-7 md:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b7280]">
                  01 / The Data Reality
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">{thesis.reality}</p>
              </div>
              <div className="border-t border-[#e5dfd3] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">
                  02 / Structural Bottleneck
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                  {thesis.bottleneck}
                </p>
              </div>
              <div className="border-t border-[#e5dfd3] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#047857]">
                  03 / Operator Opportunity
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0b1215]">
                  {thesis.opportunity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 2005 → 2027 CAREER ARC SCRUBBER */}
      <section id="arc" className="border-b border-[#d9d2c5] bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#047857]">
            03 · 22-Year Institutional Arc
          </p>
          <h2 className="mt-2 font-serif text-4xl text-[#0b1215] sm:text-5xl">
            Media → Markets → Tech → Industry
          </h2>

          {/* Interactive Timeline Stepper */}
          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {ARC_STOPS.map((stop, idx) => {
              const active = idx === activeArc;
              return (
                <button
                  key={stop.year}
                  type="button"
                  onClick={() => setActiveArc(idx)}
                  className={`border p-4 text-left transition-all ${
                    active
                      ? "border-[#047857] bg-[#047857] text-white"
                      : "border-[#dfd8ca] bg-[#faf7f2] text-[#0b1215] hover:border-[#0b1215]"
                  }`}
                >
                  <p
                    className={`font-mono text-xs font-semibold ${
                      active ? "text-[#a7f3d0]" : "text-[#047857]"
                    }`}
                  >
                    {stop.year}
                  </p>
                  <p className="mt-1.5 font-serif text-base leading-snug">{stop.org}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 border border-[#dfd8ca] bg-[#faf7f2] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#047857]">
                {arcStop.year} · {arcStop.org}
              </span>
              <h3 className="mt-2 font-serif text-3xl text-[#0b1215]">{arcStop.role}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#374151]">{arcStop.note}</p>
            </div>
            <div className="border-t border-[#dfd8ca] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6b7280]">
                <Music className="h-3.5 w-3.5 text-[#047857]" />
                <span>Parallel Cultural Role</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#374151]">
                Co-Founder &amp; former Chairman of <strong>Salt Arts</strong>, championing
                Pakistan&apos;s contemporary music, live events, and independent creative economy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORRESPONDENCE & OFFICIAL LINKS FOOTER DESK */}
      <section id="desk" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border border-[#0b1215]/15 bg-white p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#047857]">
              04 · Correspondence Desk
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#0b1215]">
              Speaking, Media &amp; Founder Notes
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4b5563]">
              For Pakistan &amp; Counting collaborations, policy panels, or concise MENAP founder
              introductions, connect via Caravan Media or LinkedIn.
            </p>
          </div>
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between border border-[#dfd8ca] bg-[#faf7f2] px-4 py-3">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6b7280]">
                  Caravan Media Desk
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#0b1215]">
                  info@caravanmedia.co
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-[#0b1215]/20 bg-white px-3 py-1.5 font-mono text-[10px] uppercase text-[#0b1215] hover:border-[#0b1215]"
              >
                {copied ? <Check className="h-3 w-3 text-[#047857]" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:info@caravanmedia.co?subject=Inquiry%20for%20Junaid%20Iqbal"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#047857] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:opacity-95"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Desk
              </a>
              <a
                href="https://www.linkedin.com/in/jiqbalpk/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 border border-[#0b1215] bg-white px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0b1215] hover:bg-[#f6f3ec]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#d9d2c5] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 text-xs text-[#6b7280] sm:flex-row sm:items-center sm:px-8">
          <span className="font-serif text-base text-[#0b1215]">Junaid Iqbal</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
            Bespoke Executive Concept · Crafted by Awais Soomro
          </span>
        </div>
      </footer>
    </div>
  );
}
