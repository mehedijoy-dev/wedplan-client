import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Browse Services" },
  { href: "/sign-in", label: "Sign In" },
  { href: "/sign-up", label: "Sign Up" },
];

const socials = [
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#09090b] overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {/* Mobile & Tablet: 2 Columns | PC: 3 Columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-12">
          {/* Brand Info: Mobile & Tablet-e full width (col-span-2), PC-te 1 column */}
          <div className="col-span-2 space-y-4 md:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-accent transition-transform duration-300 group-hover:scale-110 shadow-xl backdrop-blur-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5 text-accent"
                >
                  <circle cx="9" cy="13" r="6" />
                  <circle cx="15" cy="11" r="6" />
                  <path d="M15 5l1.5-2.5L18 5" />
                </svg>
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">
                Wed<span className="text-accent">Plan</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-300 font-light">
              Discover trusted wedding vendors, compare services and request
              bookings, all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-base font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300 font-light">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div className="space-y-4">
            <h3 className="font-heading text-base font-bold tracking-wide text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-zinc-300 font-light">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
                <span className="break-all">hello@wedplan.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-accent" />
                <span>+880 1XXX-XXXXXX</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="size-4 shrink-0 text-accent" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-300 hover:border-accent hover:text-accent hover:bg-white/10 shadow-lg backdrop-blur-md"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400 font-light sm:flex-row">
          <p>© {new Date().getFullYear()} WedPlan. All rights reserved.</p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-accent"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
