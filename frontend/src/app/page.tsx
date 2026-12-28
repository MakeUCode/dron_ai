"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Brain,
  BrainCircuit,
  ChevronDown,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  LineChart,
  Moon,
  Server,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { LandingFooter } from "@/components/LandingFooter";
import { api } from "@/lib/api";
import { useTheme } from "@/lib/theme";

export default function HomePage() {
  const { dark, toggleTheme } = useTheme();
  const health = useQuery({
    queryKey: ["api-health"],
    queryFn: api.health,
    retry: false,
  });

  const careerPathsQuery = useQuery({
    queryKey: ["career-paths"],
    queryFn: api.listCareerPaths,
    retry: false,
  });

  const defaultTracks = [
    { name: "Software Engineer", icon: Code2 },
    { name: "Data Analyst", icon: LineChart },
    { name: "ML Engineer", icon: Cpu },
    { name: "Web Developer", icon: Globe },
    { name: "DevOps Engineer", icon: Server },
    { name: "Cloud Architect", icon: Cloud },
    { name: "Cybersecurity Analyst", icon: ShieldCheck },
  ];

  const trackIcons: Record<string, typeof Code2> = Object.fromEntries(
    defaultTracks.map((track) => [track.name, track.icon])
  );

  const careerTracks =
    careerPathsQuery.data?.paths?.length === 7
      ? careerPathsQuery.data.paths.map((p) => ({
          name: p.name,
          icon: trackIcons[p.name] ?? Compass,
        }))
      : defaultTracks;

  const shapDrivers = [
    { label: "+ GitHub commits & project activity (+14%)", positive: true },
    { label: "+ LeetCode problem consistency (+11%)", positive: true },
    { label: "- Current attendance below threshold (-6%)", positive: false },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Connect Your Profile",
      description:
        "Add your semester CGPA, attendance, backlogs, and link your GitHub and LeetCode handles.",
    },
    {
      step: "02",
      title: "Run ML Analysis",
      description:
        "XGBoost scores placement readiness with SHAP explanations while RandomForest forecasts academic trajectory.",
    },
    {
      step: "03",
      title: "Follow Your Roadmap",
      description:
        "Get your top role match via cosine similarity and a prioritized checklist of skill gaps to close.",
    },
  ];

  const stackBadges = [
    "XGBoost",
    "RandomForest",
    "SHAP Explainability",
    "Cosine Similarity",
    "GitHub API",
    "LeetCode Telemetry",
  ];

  const faqs = [
    {
      q: "How is my placement readiness calculated?",
      a: "Dron AI evaluates a 13-dimensional feature vector combining your academic stats, coding activity, and projects using an XGBoost model with SHAP explanations.",
    },
    {
      q: "What happens if GitHub or LeetCode sync fails?",
      a: "Developer telemetry uses explicit available, stale, and unavailable states so your dashboard remains reliable even if an external API is rate-limited.",
    },
    {
      q: "Is my academic data private?",
      a: "Your academic records and developer handles are tied to your student account and used solely to generate your predictions and roadmap.",
    },
  ];

  const features = [
    {
      title: "Placement Readiness",
      description:
        "See how ready you are for placements based on your grades, coding activity, and projects—plus the main reasons behind your score.",
      icon: BrainCircuit,
    },
    {
      title: "Career Match & Skill Gaps",
      description:
        "Compare your skills against 7 engineering roles and see exactly what to learn next to qualify.",
      icon: Compass,
    },
    {
      title: "Academic Progress",
      description:
        "Track your semester CGPA, attendance, and backlogs while forecasting your future academic performance.",
      icon: GraduationCap,
    },
    {
      title: "GitHub & LeetCode Sync",
      description:
        "Automatically pull your coding activity and problem-solving stats, with clear status updates if a platform is down.",
      icon: ShieldCheck,
    },
  ];

  const journeySteps = [
    {
      title: "Your Profile",
      subtitle: "Academic & Skills",
      position: "sm:top-[23%] sm:left-[4.5%] z-10",
      delay: "0ms",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
          <path d="M12 4.5 3 9l9 4.5 9-4.5-9-4.5Z" fill="#16a34a" />
          <path
            d="M6.5 11.2v4.3c0 1.3 2.5 2.5 5.5 2.5s5.5-1.2 5.5-2.5v-4.3L12 14l-5.5-2.8Z"
            fill="#16a34a"
          />
          <path d="M20.5 9.5v5" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "AI Analysis",
      subtitle: "Predict & Match",
      position: "sm:top-[44%] sm:left-[18.5%] z-10",
      delay: "90ms",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="#16a34a" aria-hidden="true">
          <rect x="4.5" y="12" width="3.8" height="7" rx="1.2" />
          <rect x="10.1" y="6.5" width="3.8" height="12.5" rx="1.2" />
          <rect x="15.7" y="10" width="3.8" height="9" rx="1.2" />
        </svg>
      ),
    },
    {
      title: "Career Insights",
      subtitle: "Explore Opportunities",
      position: "sm:top-[58%] sm:left-[49%] z-10",
      delay: "180ms",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="#16a34a" strokeWidth="2.1" />
          <circle cx="12" cy="12" r="4.5" stroke="#16a34a" strokeWidth="1.9" />
          <circle cx="12" cy="12" r="1.9" fill="#16a34a" />
        </svg>
      ),
    },
    {
      title: "Your Roadmap",
      subtitle: "Learn & Grow",
      position: "sm:top-[71.5%] sm:right-[5%] z-20",
      delay: "270ms",
      icon: (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="#16a34a" aria-hidden="true">
          <path d="M3.5 6.8 8.8 5v12.8L3.5 19.6V6.8Z" />
          <path d="M9.7 5l4.6 1.8v12.8L9.7 17.8V5Z" fill="#22c55e" />
          <path d="M15.2 6.8 20.5 5v12.8l-5.3 1.8V6.8Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/70 via-white to-white text-slate-900">
      <header className="sticky top-0 z-30 w-full border-b border-emerald-100 bg-white/90 backdrop-blur px-[10%] py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Brain className="h-5 w-5" />
          </span>
          <div>
            <div className="text-base font-bold leading-tight text-slate-900">
              Dron <span className="text-emerald-600">AI</span>
            </div>
            <div className="text-[9px] tracking-[0.16em] uppercase text-slate-500">
              Career Intelligence
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <span className="h-9 inline-flex items-center gap-1.5 px-3 rounded-lg border border-emerald-200 bg-emerald-50/60 text-xs font-medium text-slate-600">
            <span
              className={`h-2 w-2 rounded-full ${
                health.isSuccess ? "bg-emerald-500" : health.isLoading ? "bg-amber-400" : "bg-red-500"
              }`}
            />
            {health.isSuccess ? "System On" : health.isLoading ? "Checking System..." : "System Off"}
          </span>
          <Link
            href="/login"
            className="h-9 inline-flex items-center justify-center px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold text-white shadow-sm transition-colors"
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="w-full px-[10%] py-10 sm:py-16">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 animate-fade-up">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700 bg-emerald-100/70 border border-emerald-200 px-3 py-1 rounded-full mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Student Career &amp; Placement Intelligence
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Turn Your College Journey into a Clear{" "}
              <span className="text-emerald-600">Career Path.</span>
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Dron AI analyzes your academic performance, skills and interests to provide
              personalized career insights, placement predictions and actionable roadmaps.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Open Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-sm font-semibold text-emerald-900 transition-all duration-200 hover:-translate-y-0.5"
              >
                Create Student Account
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
              <span className="px-3 py-1.5 rounded-lg bg-white border border-emerald-100 shadow-xs">
                13-D Feature Vector
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white border border-emerald-100 shadow-xs">
                7 Engineering Roadmaps
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white border border-emerald-100 shadow-xs">
                SHAP Explainability
              </span>
            </div>
          </div>

          {/* From College To Career Journey Card */}
          <div className="lg:col-span-6 animate-float-slow">
            <div className="journey-card relative overflow-hidden rounded-[28px] border border-emerald-100/70 bg-white p-5 sm:p-0 w-full max-w-[600px] lg:ml-auto sm:aspect-[600/400] shadow-[0_24px_60px_-20px_rgba(16,185,129,0.16),0_8px_24px_-12px_rgba(15,23,42,0.06)]">
              {/* Soft mint sweeping hill, concave flag spotlight, curved arrow, flag & dashed path */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 400"
                className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="journeyWaveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop
                      offset="0%"
                      stopColor={dark ? "#064e3b" : "#dcfce7"}
                      stopOpacity={dark ? 0.38 : 0.72}
                    />
                    <stop
                      offset="100%"
                      stopColor={dark ? "#052e16" : "#ecfdf5"}
                      stopOpacity={dark ? 0.2 : 0.85}
                    />
                  </linearGradient>
                  <linearGradient id="journeyBeamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop
                      offset="0%"
                      stopColor={dark ? "#16a34a" : "#bbf7d0"}
                      stopOpacity={dark ? 0.32 : 0.6}
                    />
                    <stop
                      offset="100%"
                      stopColor={dark ? "#052e16" : "#ecfdf5"}
                      stopOpacity={dark ? 0.04 : 0.12}
                    />
                  </linearGradient>
                </defs>

                {/* Broad sweeping hill */}
                <path
                  d="M0 302 C145 278, 265 232, 375 182 C448 148, 520 132, 600 162 L600 400 L0 400 Z"
                  fill="url(#journeyWaveGrad)"
                />

                {/* Concave translucent peak directly beneath flag pole */}
                <path
                  d="M524 94 C512 162, 466 280, 360 400 L600 400 C576 292, 540 176, 524 94 Z"
                  fill="url(#journeyBeamGrad)"
                />

                {/* Dashed emerald path connecting the 4 pills */}
                <path
                  d="M90 140 C108 168, 134 182, 162 192"
                  fill="none"
                  stroke="#5ee39a"
                  strokeWidth="2.2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="animate-dash-flow"
                />
                <path
                  d="M254 214 C272 214, 286 226, 304 238"
                  fill="none"
                  stroke="#5ee39a"
                  strokeWidth="2.2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="animate-dash-flow"
                />
                <path
                  d="M462 256 C482 264, 496 276, 510 294"
                  fill="none"
                  stroke="#5ee39a"
                  strokeWidth="2.2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  className="animate-dash-flow"
                />

                {/* Handwritten-style arrow curving up into the flag */}
                <path
                  d="M440 78 C456 112, 488 108, 517 79"
                  fill="none"
                  stroke="#15803d"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  className="journey-flag-stroke"
                />
                <path
                  d="M510 77 L518 78 L516 86"
                  fill="none"
                  stroke="#15803d"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="journey-flag-stroke"
                />

                {/* Bare waving green flag at top peak */}
                <path
                  d="M524 96 L524 62"
                  fill="none"
                  stroke="#15803d"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="journey-flag-stroke"
                />
                <path
                  d="M524 63 C532 59, 541 67, 553 63 L552 80 C541 84, 532 76, 524 80 Z"
                  fill="#15803d"
                  className="journey-flag-fill"
                />
              </svg>

              {/* Handwritten "From College To Career" label */}
              <div
                style={{ fontFamily: "var(--font-kalam), cursive" }}
                className="journey-handwriting relative sm:absolute sm:top-[11%] sm:left-[54%] text-right sm:text-left font-bold text-xl sm:text-[22px] leading-[1.06] text-emerald-700 -rotate-6 mb-4 sm:mb-0 select-none z-10"
              >
                <div>From College</div>
                <div className="sm:pl-2">To Career</div>
              </div>

              {/* 4 Staggered Floating Stadium Pills */}
              <div className="relative z-10 flex flex-col gap-3 sm:block sm:h-full sm:w-full">
                {journeySteps.map((step) => (
                  <div
                    key={step.title}
                    style={{ animationDelay: step.delay }}
                    className={`journey-pill sm:absolute ${step.position} animate-fade-up flex items-center gap-2.5 rounded-full border border-slate-100/90 bg-white pl-2 pr-4 py-1.5 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.12),0_4px_12px_-4px_rgba(16,185,129,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(16,185,129,0.18)]`}
                  >
                    <span className="h-9 w-9 shrink-0 rounded-full bg-emerald-100 flex items-center justify-center">
                      {step.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[12px] font-bold text-slate-900 leading-tight whitespace-nowrap">
                        {step.title}
                      </div>
                      <div className="text-[10px] font-medium text-slate-500 leading-tight mt-0.5 whitespace-nowrap">
                        {step.subtitle}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bento Feature Cards */}
        <section className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                style={{ animationDelay: `${idx * 80}ms` }}
                className="group animate-fade-up rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-emerald-300"
              >
                <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon className="h-5 w-5 text-emerald-700 group-hover:text-white transition-colors" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </section>

        {/* 1. Product Preview / Dashboard Mockup */}
        <section className="mt-20 sm:mt-24">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              See Your Placement Readiness in Seconds
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              A single view combining your academic record, coding telemetry, and explainable ML
              predictions.
            </p>
          </div>

          <div className="mt-7 rounded-2xl border border-emerald-200 bg-white p-5 sm:p-7 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Placement Readiness Score
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                    Sample Output
                  </span>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    82% — <span className="text-emerald-600">High Readiness</span>
                  </div>
                  <div className="mt-3 h-2.5 w-full rounded-full bg-emerald-100 overflow-hidden">
                    <div className="h-full w-[82%] rounded-full bg-emerald-600" />
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Top Career Match
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800">
                      <Compass className="h-4 w-4 text-emerald-600" />
                      Backend Engineer — 89% Match
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["System Design", "Docker", "Caching"].map((gap) => (
                        <span
                          key={gap}
                          className="text-xs font-medium px-2.5 py-1 rounded-md border border-emerald-200 bg-white text-slate-700"
                        >
                          Gap: {gap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Top SHAP Drivers
                </div>
                <div className="space-y-2.5">
                  {shapDrivers.map((driver) => (
                    <div
                      key={driver.label}
                      className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                        driver.positive
                          ? "border-emerald-200 bg-emerald-50/60 text-emerald-800"
                          : "border-red-300 bg-red-50 text-red-700"
                      }`}
                    >
                      {driver.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. How It Works */}
        <section className="mt-20 sm:mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            How It Works
          </h2>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-bold tracking-widest text-emerald-600">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Supported Career Tracks */}
        <section className="mt-20 sm:mt-24">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              7 Curated Engineering Roadmaps
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Your skill vector is matched against real role benchmarks using cosine similarity to
              highlight exact gaps.
            </p>
          </div>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {careerTracks.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.name}
                  className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm transition-colors hover:border-emerald-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 shrink-0 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">
                        {track.name}
                      </h3>
                      <p className="text-xs text-slate-500">Skill-gap matching + roadmap</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Tech Stack & Credibility Strip */}
        <section className="mt-16 sm:mt-20">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {stackBadges.map((badge) => (
              <span
                key={badge}
                className="px-3.5 py-1.5 rounded-full border border-emerald-100 bg-emerald-50/50 text-xs font-medium text-slate-700"
              >
                {badge}
              </span>
            ))}
          </div>
        </section>

        {/* 5. Quick FAQ */}
        <section className="mt-20 sm:mt-24 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-emerald-100 bg-white px-5 py-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-semibold text-slate-900">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-emerald-600 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Final CTA Banner */}
        <section className="mt-20 sm:mt-24 rounded-2xl border border-emerald-200 bg-emerald-50/60 px-6 py-10 sm:px-10 sm:py-12 text-center shadow-sm">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Ready to see where you stand before placement season?
          </h2>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              Open Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-emerald-200 bg-white hover:bg-emerald-100 text-sm font-semibold text-emerald-900 transition-colors"
            >
              Create Student Account
            </Link>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
