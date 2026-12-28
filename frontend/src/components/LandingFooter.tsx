import Link from "next/link";
import { Brain, Mail, MapPin, Phone, Users } from "lucide-react";

const CONTACT_EMAIL = "hello@dron.ai";
const CONTACT_PHONE = "+91 98765 43210";
const PROJECT_TEAM = "Suruchi Jha, Aman Sharma, Rohan Jha";
const PROJECT_ADDRESS = [
  "Dron AI, Knowledge Park III",
  "Greater Noida, Uttar Pradesh 201310, India",
];

const QUICK_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Placement ML", href: "/placement" },
  { label: "Career Match", href: "/career" },
  { label: "Learning Roadmap", href: "/roadmap" },
  { label: "Sign In", href: "/login" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Terms of Service", href: "#terms-of-service" },
  { label: "Security", href: "#security" },
  { label: "GDPR", href: "#gdpr" },
  { label: "CCPA", href: "#ccpa" },
  { label: "Accessibility", href: "#accessibility" },
];

type IconProps = { className?: string };

function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.07.78 2.15v3.19c0 .3.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .78 0 1.75v20.5C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
    </svg>
  );
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/MakeUCode/dron_ai.git", Icon: GitHubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/rohanjha9260", Icon: LinkedInIcon },
  { label: "X", href: "https://x.com/rohanjha9260", Icon: XIcon },
  {
    label: "Instagram",
    href: "https://instagram.com/rohanjha9260?igshid=NTc4MTIwNjQ2YQ==",
    Icon: InstagramIcon,
  },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-emerald-100 bg-emerald-50/40 text-slate-600">
      <div className="mx-auto w-full px-[10%] py-5">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* About */}
          <div className="md:col-span-6 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <Brain className="h-5 w-5" />
              </span>
              <span className="text-base font-bold leading-tight text-slate-900">
                Dron <span className="text-emerald-600">AI</span>
              </span>
            </Link>
            <h2 className="mt-3 text-base font-semibold text-slate-900">About Dron-AI</h2>
            <p className="mt-2 max-w-md text-sm leading-5 text-slate-600">
              Dron-AI is a student career and placement intelligence platform that combines
              academic records, developer telemetry, and explainable machine learning to forecast
              placement readiness, match career paths, and build actionable learning roadmaps.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-6 lg:col-span-2">
            <h2 className="text-base font-semibold text-slate-900">Quick Links</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-emerald-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="md:col-span-12 lg:col-span-5">
            <h2 className="text-base font-semibold text-slate-900">Get in Touch</h2>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-emerald-700"
                >
                  <Mail className="h-4 w-4 text-emerald-600" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-slate-700 transition-colors hover:text-emerald-700"
                >
                  <Phone className="h-4 w-4 text-emerald-600" />
                  {CONTACT_PHONE}
                </a>
              </li>
            </ul>

            <h3 className="mt-3 text-sm font-semibold text-slate-900">College Project</h3>
            <p className="mt-1 flex items-start gap-2 text-sm leading-5 text-slate-600">
              <Users className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                By <span className="text-slate-800">{PROJECT_TEAM}</span>
              </span>
            </p>
            <address className="mt-1.5 flex items-start gap-2 text-sm not-italic leading-5 text-slate-600">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                {PROJECT_ADDRESS[0]}
                <br />
                {PROJECT_ADDRESS[1]}
              </span>
            </address>
          </div>
        </div>

        {/* Bottom bar: trademark, legal links, socials */}
        <div className="mt-4 border-t border-slate-200 pt-3">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="text-xs leading-5 text-slate-500">
              <p>© 2026 Dron-AI. All rights reserved.</p>
              <p className="mt-1 text-slate-400">
                Dron-AI™ and the Dron-AI logo are trademarks of Dron AI. All other names and
                marks are the property of their respective owners.
              </p>
            </div>

            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500"
            >
              {LEGAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-emerald-700"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-white text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100 hover:text-emerald-700"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
