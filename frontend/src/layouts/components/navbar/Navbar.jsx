import { useEffect, useRef, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "../../../components/ui/button";

const menuItems = [
  { path: "/personal-portfolio/home", label: "Home" },
  { path: "/personal-portfolio/about", label: "About" },
  { path: "/personal-portfolio/work", label: "Work" },
  // { path: "/personal-portfolio/explore", label: "Explore" },
  { path: "/personal-portfolio/contact", label: "Contact" }
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const resumeUrl = `${import.meta.env.BASE_URL}Sanket_Mahesh_Shetty_Resume.pdf`;

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0b0e16]/95 text-slate-100 backdrop-blur-md">
      <div className="mx-auto flex h-18 w-full items-center justify-between gap-5 px-6 sm:px-10 lg:px-14">
        <Link
          className="group flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
          onClick={() => setIsMenuOpen(false)}
          to="/personal-portfolio/home"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-lg border border-violet-300/20 bg-violet-300/10 text-xs font-semibold tracking-wide text-violet-200"
          >
            SS
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-[-0.01em] text-slate-100">
              Sanket Shetty
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
              Frontend developer
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                      isActive
                        ? "bg-white/[0.07] text-white"
                        : "text-slate-400 hover:bg-white/4 hover:text-slate-100"
                    }`
                  }
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Button
            asChild
            className="h-9 rounded-lg border border-white/10 bg-white/4 px-3 text-xs font-medium text-slate-200 shadow-none hover:bg-white/10 focus-visible:ring-violet-300/50"
          >
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText aria-hidden="true" size={15} />
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>

        <Button
          ref={menuButtonRef}
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          className="size-10 rounded-lg border border-white/10 bg-white/4 p-0 text-slate-200 shadow-none hover:bg-white/10 focus-visible:ring-violet-300/50 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          size="icon"
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`${isMenuOpen ? "block" : "hidden"} border-t border-white/8 bg-[#0b0e16] px-6 pb-5 pt-3 sm:px-10 lg:hidden`}
        id="mobile-navigation"
      >
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                    isActive
                      ? "bg-white/[0.07] text-white"
                      : "text-slate-400 hover:bg-white/4 hover:text-slate-100"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
                to={item.path}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-2 border-t border-white/8 pt-4">
          <Button
            asChild
            className="h-10 rounded-lg border border-white/10 bg-white/4 px-4 text-sm text-slate-200 shadow-none hover:bg-white/10 focus-visible:ring-violet-300/50"
          >
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText aria-hidden="true" size={15} />
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </nav>
    </header>
  </>
  );
};

export default Navbar;
