import { useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/projects";

function FooterIcon({ name, className = "h-4 w-4" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name.toLowerCase()) {
    case "github":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.61 5.21-5.09 5.49.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );

    case "x":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.45L5.5 22H2.37l7.25-8.29L1.9 2h6.4l4.43 6.8L18.9 2Zm-1.1 18h1.73L7.38 3.89H5.52L17.8 20Z" />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.96V9h2.97v9.5ZM6.45 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19 18.5h-2.97v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.74V9h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.02 0 3.58 1.98 3.58 4.56v5.18Z" />
        </svg>
      );

    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="0.8"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );

    case "resume":
      return (
        <svg {...common}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6M8 13h8M8 17h8" />
        </svg>
      );

    case "copy":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const linkClass =
    "text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground";

  const headingClass =
    "mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground/60";

  return (
    <footer className="border-t border-foreground/10 bg-background">
      <div className="px-6 pt-16 md:px-12 md:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-base font-semibold">{profile.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Software Developer
            </p>
          </div>

          <div className="grid grid-cols-3 gap-x-12 md:gap-x-16">
            {/* PAGES */}
            <div>
              <h2 className={headingClass}>Pages</h2>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link to="/" className={linkClass}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/work" className={linkClass}>
                    Work
                  </Link>
                </li>
                <li>
                  <Link to="/about" className={linkClass}>
                    About
                  </Link>
                </li>
              </ul>
            </div>

            {/* SOCIAL */}
            <div>
              <h2 className={headingClass}>Social</h2>
              <ul className="flex flex-col gap-3">
                {profile.links
                  .filter((l) => l.href && !l.href.includes("YOUR-"))
                  .map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkClass} inline-flex items-center gap-2`}
                      >
                        <FooterIcon name={l.label} />
                        {l.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>

            {/* RESOURCES */}
            <div>
              <h2 className={headingClass}>Resources</h2>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="/Michael_Christopher_Nnazuo_Resumepdf"
                    download
                    className={`${linkClass} inline-flex items-center gap-2`}
                  >
                    <FooterIcon name="resume" />
                    Download Resume
                  </a>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className={`${linkClass} inline-flex items-center gap-2 text-left`}
                  >
                    <FooterIcon name={copied ? "check" : "copy"} />
                    {copied ? "Copied!" : "Copy Email"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER SIGNATURE */}
      <div className="px-6 pb-28 pt-16 md:px-12 md:pb-20 md:pt-20">
        <span className="block select-none whitespace-nowrap text-[clamp(2.5rem,10vw,9rem)] font-extrabold leading-none tracking-[-0.05em]">
          @lastborn7000
        </span>

        <p className="mt-6 text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
