"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Landmark,
  Linkedin,
  Mail,
  Radio,
  Tv,
} from "lucide-react";

const OFFICIAL_DIRECTORY = [
  {
    category: "Industrial Leadership",
    name: "Engro Corporation Limited",
    role: "President & CEO-Designate (Effective April 2027) · Advisor to CEO, Engro Holdings",
    href: "https://www.engro.com",
    handle: "engro.com",
  },
  {
    category: "Venture Capital",
    name: "Salt Ventures",
    role: "Founder & CEO — Early-to-growth investments across Pakistan, UAE & Saudi Arabia",
    href: "https://saltventures.pk",
    handle: "saltventures.pk",
  },
  {
    category: "Economic Media",
    name: "Pakistan & Counting / Caravan Media",
    role: "Founder — Long-form economic commentary, reform narratives & financial literacy",
    href: "https://pakistanandcounting.com",
    handle: "pakistanandcounting.com",
  },
  {
    category: "Professional Profile",
    name: "LinkedIn",
    role: "Essays on leadership, regional markets, capital allocation & governance",
    href: "https://www.linkedin.com/in/jiqbalpk/",
    handle: "linkedin.com/in/jiqbalpk",
  },
  {
    category: "Digital Media",
    name: "Instagram — Pakistan & Counting",
    role: "Short-form economic briefs, interviews & policy conversations",
    href: "https://www.instagram.com/pakistanandcounting/",
    handle: "@pakistanandcounting",
  },
];

const CHAPTERS = [
  {
    id: "industrial",
    era: "2025 – Present",
    tag: "Chapter IV · Industrial Leadership",
    title: "Engro Corporation Limited",
    subtitle: "Advisor to CEO, Engro Holdings · President & CEO-Designate (April 2027)",
    body: "Appointed as the incoming President and Chief Executive Officer of Engro Corporation Limited, transitioning from technology and venture capital into the stewardship of one of Pakistan's premier industrial conglomerates spanning energy, petrochemicals, telecom infrastructure, and agriculture.",
    highlights: [
      "Serving as Advisor to the CEO of Engro Holdings ahead of the April 2027 CEO transition",
      "Bridging institutional governance with modern technology and capital discipline",
      "Advocating long-horizon industrial productivity and export competitiveness in Pakistan",
    ],
  },
  {
    id: "venture",
    era: "2021 – Present",
    tag: "Chapter III · Venture Capital & Media",
    title: "Salt Ventures, Caravan Media & Shark Tank Pakistan",
    subtitle: "Founder & CEO · Founding Investor Panelist",
    body: "Founded Salt Ventures to back early and growth-stage founders building across fintech, retail, logistics, e-commerce, and agriculture in Pakistan, the UAE, and Saudi Arabia. Parallel to investing, built Caravan Media and Pakistan & Counting to raise the standard of public economic debate and financial literacy—alongside appearing on Season 1 of Shark Tank Pakistan and co-founding Salt Arts.",
    highlights: [
      "MENAP venture portfolio covering Pakistan, UAE, and Saudi Arabia",
      "Co-Founder & former Chairman of Salt Arts, producing contemporary Pakistani music and culture",
      "Hosted financial literacy programming including 'Investing in Pakistan' with MCB Funds",
    ],
  },
  {
    id: "careem",
    era: "2016 – 2021",
    tag: "Chapter II · Regional Technology & Fintech",
    title: "Careem Pakistan, Saudi Arabia & Careem Pay",
    subtitle: "Managing Director, Pakistan · Regional Leader, KSA · Global Head of Careem Pay",
    body: "Led Careem's rapid nationwide expansion across Pakistan as Managing Director, navigating regulatory, operational, and consumer-trust hurdles to turn ride-hailing into everyday urban infrastructure. Subsequently expanded regional leadership into Saudi Arabia and served as Global Head of Careem Pay following Careem's landmark acquisition by Uber.",
    highlights: [
      "Scaled Careem across major Pakistani metropolitan markets as Managing Director",
      "Led commercial expansion in Saudi Arabia and regional fintech rollout at Careem Pay",
      "Helped establish Pakistan as a serious operating market for international venture capital",
    ],
  },
  {
    id: "markets",
    era: "2005 – 2016",
    tag: "Chapter I · Financial Media & Investment Banking",
    title: "CNBC Pakistan, Elixir Securities & BMA Financial Services",
    subtitle: "Launch Anchor ('Power Lunch') · Investment Banking CEO",
    body: "Began on the core launch team of CNBC Pakistan in 2005, anchoring Power Lunch and helping introduce Pakistan's first live stock-market television broadcast. Transitioned directly into capital markets leadership as CEO of Elixir Securities and BMA Financial Services, co-managing roughly USD 1.6 billion in corporate finance and privatization transactions, including the Government of Pakistan's stake sale in Habib Bank Limited (HBL).",
    highlights: [
      "B.A. in Economics, University of Michigan · Executive Leadership, Harvard Business School",
      "Core launch team at CNBC Pakistan (2005), anchoring flagship live market coverage",
      "Co-managed approx. USD 1.6B in capital market and privatization transactions",
    ],
  },
];

export function JunaidProfileClient() {
  const [selectedChapter, setSelectedChapter] = useState(CHAPTERS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const chapter = CHAPTERS.find((c) => c.id === selectedChapter) ?? CHAPTERS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("info@caravanmedia.co");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#111827]">
      {/* Broadsheet Masthead */}
      <header className="border-b border-[#111827]/15 bg-[#faf7f2]/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center justify-between border-b border-[#e5dfd3] py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#52606d]">
            <span>Executive Monograph &amp; Official Directory</span>
            <span className="hidden sm:inline">Karachi · Dubai · Riyadh</span>
          </div>
          <div className="flex items-center justify-between py-4">
            <a href="#top" className="font-serif text-2xl font-medium tracking-tight text-[#111827]">
              Junaid Iqbal
            </a>
            <nav className="hidden items-center gap-7 text-xs font-medium text-[#3e4c59] md:flex">
              <a href="#directory" className="transition-colors hover:text-[#14532d]">
                Official Links
              </a>
              <a href="#chronicle" className="transition-colors hover:text-[#14532d]">
                Career Record
              </a>
              <a href="#focus" className="transition-colors hover:text-[#14532d]">
                Capital &amp; Media
              </a>
              <a
                href="#correspondence"
                className="border border-[#14532d] bg-[#14532d] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#faf7f2] transition-opacity hover:opacity-90"
              >
                Correspondence
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Editorial Cover Spread */}
      <section id="top" className="border-b border-[#dfd8ca]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
          {/* Left Broadsheet Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 border border-[#14532d]/25 bg-[#14532d]/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#14532d]">
                <Landmark className="h-3 w-3" />
                <span>Engro Corporation · Salt Ventures · Pakistan &amp; Counting</span>
              </div>

              <h1 className="mt-6 font-serif text-5xl font-normal leading-[1.06] tracking-tight text-[#111827] sm:text-6xl">
                Capital markets, consumer technology, and industrial stewardship across MENAP.
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#3e4c59]">
                Junaid Iqbal is the incoming President &amp; CEO-Designate of{" "}
                <strong className="font-semibold text-[#111827]">Engro Corporation Limited</strong>{" "}
                (effective April 2027), Founder &amp; CEO of{" "}
                <strong className="font-semibold text-[#111827]">Salt Ventures</strong>, and founder
                of the economic media platform{" "}
                <strong className="font-semibold text-[#111827]">Pakistan &amp; Counting</strong>.
                Previously, he led Careem Pakistan, ran Careem Pay globally, served as CEO of
                Elixir Securities and BMA Financial Services, and helped launch CNBC Pakistan.
              </p>

              {/* Credentials Bar */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#dfd8ca] py-5 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616e7c]">
                    Academic Background
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#111827]">
                    University of Michigan (B.A. Econ)
                  </p>
                  <p className="text-[11px] text-[#52606d]">Harvard Business School (Exec.)</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616e7c]">
                    Capital Markets Track
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#111827]">
                    ~USD 1.6B Transactions
                  </p>
                  <p className="text-[11px] text-[#52606d]">Privatization &amp; Advisory</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616e7c]">
                    Public Mandate
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#111827]">
                    Shark Tank Pakistan
                  </p>
                  <p className="text-[11px] text-[#52606d]">Season 1 Founding Investor</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#directory"
                className="inline-flex items-center gap-2 bg-[#111827] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#faf7f2] transition-opacity hover:opacity-90"
              >
                All Official Channels
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/jiqbalpk/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#111827]/25 bg-white px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111827] hover:border-[#111827]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#14532d]" />
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Right Editorial Plate */}
          <div className="lg:col-span-5">
            <figure className="border border-[#dfd8ca] bg-white p-3">
              <div className="overflow-hidden bg-[#ece6db]">
                <img
                  src="/images/editorial-colonnade.jpg"
                  alt="Modernist travertine architectural colonnade and reflecting courtyard"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between px-1 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#616e7c]">
                <span>Junaid Iqbal · Karachi</span>
                <span className="text-[#14532d]">Executive Profile</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Official Links Hub (Executive Replacement for Plain Linktree) */}
      <section id="directory" className="border-b border-[#dfd8ca] bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e5dfd3] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14532d]">
                Official Directory
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#111827]">
                Ventures, Media &amp; Institutional Roles
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#52606d]">
              One consolidated directory replacing scattered bio links across corporate leadership,
              venture capital, and public economic media.
            </p>
          </div>

          <div className="mt-8 divide-y divide-[#e5dfd3] border-b border-[#e5dfd3]">
            {OFFICIAL_DIRECTORY.map((entry) => (
              <a
                key={entry.name}
                href={entry.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-1 gap-3 py-5 transition-colors hover:bg-[#faf7f2] sm:grid-cols-12 sm:items-center sm:px-3"
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#14532d]">
                    {entry.category}
                  </span>
                </div>
                <div className="sm:col-span-6">
                  <h3 className="font-serif text-2xl text-[#111827] group-hover:text-[#14532d]">
                    {entry.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#52606d]">{entry.role}</p>
                </div>
                <div className="flex items-center justify-between sm:col-span-3 sm:justify-end sm:gap-2">
                  <span className="font-mono text-[11px] text-[#3e4c59]">{entry.handle}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#14532d] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Chapter Career Chronicle */}
      <section id="chronicle" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14532d]">
          Career Record · 2005–Present
        </p>
        <h2 className="mt-2 font-serif text-4xl text-[#111827] sm:text-5xl">
          Four Acts of Leadership
        </h2>

        {/* Horizontal Era Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {CHAPTERS.map((ch) => {
            const active = ch.id === selectedChapter;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChapter(ch.id)}
                className={`border p-4 text-left transition-colors ${
                  active
                    ? "border-[#14532d] bg-[#14532d] text-[#faf7f2]"
                    : "border-[#dfd8ca] bg-white text-[#111827] hover:border-[#14532d]"
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    active ? "text-[#bbf7d0]" : "text-[#616e7c]"
                  }`}
                >
                  {ch.era}
                </p>
                <p className="mt-1.5 font-serif text-lg leading-snug">{ch.title}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Chapter Monograph Card */}
        <div className="mt-6 border border-[#dfd8ca] bg-white p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#14532d]">
                {chapter.tag} · {chapter.era}
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#111827] sm:text-4xl">
                {chapter.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#52606d]">{chapter.subtitle}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-[#334155]">{chapter.body}</p>
            </div>

            <div className="border-t border-[#e5dfd3] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#616e7c]">
                Verified Highlights
              </p>
              <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#1f2937]">
                {chapter.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#14532d]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Pillars: VC, Media & Culture */}
      <section id="focus" className="border-y border-[#dfd8ca] bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14532d]">
            Institutions &amp; Themes
          </p>
          <h2 className="mt-2 font-serif text-4xl text-[#111827]">
            Beyond the Boardroom
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Briefcase,
                title: "MENAP Venture Capital",
                org: "Salt Ventures",
                desc: "Investing alongside operators solving foundational problems across fintech, logistics, retail, e-commerce, and agri-tech in Pakistan, the UAE, and Saudi Arabia.",
              },
              {
                icon: Radio,
                title: "Economic Reform & Financial Literacy",
                org: "Pakistan & Counting · Caravan Media",
                desc: "Demystifying macroeconomics, savings, and capital markets for a younger generation through digital video, podcasts, and investor education series.",
              },
              {
                icon: Tv,
                title: "Culture, Arts & Public Television",
                org: "Salt Arts · Shark Tank Pakistan",
                desc: "Co-founded Salt Arts to strengthen Pakistan's independent music and arts economy, and joined Shark Tank Pakistan to place entrepreneurship in living rooms nationwide.",
              },
            ].map((card) => (
              <article key={card.title} className="border border-[#dfd8ca] bg-[#faf7f2] p-7">
                <card.icon className="h-4 w-4 text-[#14532d]" />
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#616e7c]">
                  {card.org}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#111827]">{card.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#475569]">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Correspondence Desk */}
      <section id="correspondence" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border border-[#dfd8ca] bg-white p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14532d]">
              Speaking, Media &amp; Advisory
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[#111827]">
              Official Correspondence
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569]">
              For keynote invitations, podcast appearances, Pakistan &amp; Counting collaborations,
              or venture introductions, reach out through Caravan Media or LinkedIn.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between border border-[#dfd8ca] bg-[#faf7f2] px-4 py-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#616e7c]">
                  Media &amp; Speaking Desk
                </p>
                <p className="mt-0.5 font-mono text-xs font-medium text-[#111827]">
                  info@caravanmedia.co
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-[#111827]/20 bg-white px-3 py-1.5 text-[11px] font-medium text-[#111827] hover:border-[#111827]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#14532d]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:info@caravanmedia.co?subject=Inquiry%20for%20Junaid%20Iqbal"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#14532d] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/jiqbalpk/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 border border-[#111827] bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111827] hover:bg-[#faf7f2]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#dfd8ca] py-9">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 text-xs text-[#616e7c] sm:flex-row sm:items-center sm:px-8">
          <p className="font-serif text-base text-[#111827]">Junaid Iqbal</p>
          <p className="text-[11px]">
            Independent Executive Monograph Concept · Prepared for review by Awais Soomro
          </p>
        </div>
      </footer>
    </div>
  );
}
