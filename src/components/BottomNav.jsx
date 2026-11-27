
import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  const listRef = useRef(null);

  const [pill, setPill] = useState({
    left: 0,
    width: 0,
    ready: false,
  });

  const [dark, setDark] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("theme");

      if (savedTheme) return savedTheme === "dark";
    } catch {}

    return document.documentElement.classList.contains("dark");
  });

  // Keep the active indicator aligned with the current page.
  useLayoutEffect(() => {
    const updatePill = () => {
      const active = listRef.current?.querySelector(
        '[aria-current="page"]'
      );

      if (!active) return;

      setPill({
        left: active.offsetLeft,
        width: active.offsetWidth,
        ready: true,
      });
    };

    updatePill();

    window.addEventListener("resize", updatePill);

    return () => {
      window.removeEventListener("resize", updatePill);
    };
  }, [pathname]);

  // Apply and save the selected theme.
  function toggleTheme() {
    setDark((current) => {
      const next = !current;

      document.documentElement.classList.toggle("dark", next);

      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}

      return next;
    });
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-4 sm:bottom-8 z-50 flex justify-center px-3 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-center gap-1 rounded-full border border-border/80 bg-surface/90 p-1.5 shadow-xl shadow-black/10 backdrop-blur-xl transition-colors duration-300">

        {/* Navigation links */}
        <div ref={listRef} className="relative flex items-center">

          {/* Sliding active indicator */}
          <span
            aria-hidden="true"
            className="absolute top-0 h-10 rounded-full bg-surface-raised transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: pill.left,
              width: pill.width,
              opacity: pill.ready ? 1 : 0,
            }}
          />

          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative z-10 flex h-10 items-center justify-center rounded-full px-3.5 text-sm transition-all duration-200 sm:px-5 ${
                  isActive
                    ? "font-semibold text-foreground"
                    : "font-medium text-muted-foreground hover:text-foreground active:scale-95"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Divider */}
        <span
          className="mx-1.5 h-6 w-px bg-border"
          aria-hidden="true"
        />

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          title={dark ? "Light mode" : "Dark mode"}
          className="group grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-all duration-200 hover:bg-surface-raised hover:text-foreground active:scale-90"
        >
          {dark ? (
            // Sun icon
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-45"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
            </svg>
          ) : (
            // Moon icon
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-rotate-12"
            >
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}