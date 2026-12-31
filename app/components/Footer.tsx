"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDiscord, faLinkedinIn, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { CONSENT_EVENT } from "./Analytics";
import FooterMark from "./FooterMark";

const CONSENT_KEY = "vf-cookie-consent";

// Same icon row as verana.io's footer; URLs mirror SOCIAL_LINKS in lib/site.ts.
const SOCIALS = [
  { label: "Discord", href: "https://discord.gg/edjaFn252q", icon: faDiscord },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/verana-foundation/", icon: faLinkedinIn },
  { label: "X", href: "https://x.com/Verana_io", icon: faXTwitter },
] as const;

export default function Footer() {
  const [showBanner, setShowBanner] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    setShowBanner(localStorage.getItem(CONSENT_KEY) === null);
  }, []);

  function setConsent(value: "all" | "essential") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
      // Let the Analytics component pick up the choice without a reload.
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {}
    setShowBanner(false);
  }

  return (
    <>
      <footer className="site-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <Link
            href="/"
            className="wordmark mb-12 inline-flex items-center gap-2.5"
          >
            <svg viewBox="0 0 54 52" className="w-7" aria-hidden="true">
              <path
                fill="currentColor"
                d="M26.9932 51.6972L5.805 11.0977L2.91263 16.2161L0 10.6048L5.98725 0L26.9932 40.2483L47.9993 0L54 10.6217L51.0773 16.2161L48.1849 11.0977L26.9932 51.6972Z"
              />
              <path
                fill="currentColor"
                d="M13.696 0L26.9935 25.4637L39.9367 0H13.696Z"
              />
            </svg>
            <span>
              Verana{" "}
              <span className="dot">Foundation</span>
            </span>
          </Link>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <h3>Foundation</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/members">Members</Link>
                </li>
                <li>
                  <Link href="/ecosystem">Ecosystem</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Participate</h3>
              <ul className="space-y-2">
                <li className="non-member">
                  <Link href="/join">Join the Foundation</Link>
                </li>
                <li>
                  <Link href="/working-groups">Working Groups</Link>
                </li>
                <li>
                  <Link href="/certification">Certification</Link>
                </li>
                <li>
                  <a href="https://discord.gg/edjaFn252q" target="_blank" rel="noopener">
                    Discord ↗
                  </a>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Open source</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://github.com/verana-labs" target="_blank" rel="noopener">
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://verana-labs.github.io/verifiable-trust-spec/"
                    target="_blank" rel="noopener"
                  >
                    Verifiable Trust spec ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://verana-labs.github.io/verifiable-trust-vpr-spec/"
                    target="_blank" rel="noopener"
                  >
                    VPR spec ↗
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Related sites</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://veranacouncil.org" target="_blank" rel="noopener">
                    Verana Council ↗
                  </a>
                </li>
                <li>
                  <a href="https://verana.io" target="_blank" rel="noopener">
                    Verana.io ↗
                  </a>
                </li>
                <li>
                  <a href="https://docs.verana.io" target="_blank" rel="noopener">
                    Documentation ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-14 pt-8 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
            <p>
              © {year} Verana Foundation (in formation, stewarded by{" "}
              <a
                href="https://2060.io"
                target="_blank" rel="noopener"
                className="underline! underline-offset-2"
              >
                2060 OÜ
              </a>
              )
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <ul className="flex flex-wrap gap-4">
                <li>
                  <Link href="/privacy">Privacy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms</Link>
                </li>
                <li>
                  <Link href="/cookies">Cookies</Link>
                </li>
              </ul>
              <div className="flex items-center gap-4">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    <FontAwesomeIcon icon={s.icon} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <FooterMark />
        </div>
      </footer>

      {showBanner && (
        <div
          className="cookie-banner"
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
        >
          <p className="mb-3 text-ink text-sm">
            We use essential cookies to run this site and, with your consent,
            analytics cookies to improve it. We do not sell data. See the{" "}
            <Link href="/privacy" className="text-purple underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setConsent("all")}
              className="btn btn-primary text-sm px-4 py-2"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => setConsent("essential")}
              className="btn btn-secondary text-sm px-4 py-2"
            >
              Essential only
            </button>
            <Link href="/cookies" className="btn btn-ghost text-sm">
              Preferences
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
