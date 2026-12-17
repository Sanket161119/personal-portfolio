import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Send,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import TermsConditions from "../../../pages/terms-conditions/TermsConditions";
import PrivacyPolicy from "../../../pages/privacy-policy/PrivacyPolicy";

const navigation = [
  { label: "Home", to: "/personal-portfolio/home" },
  { label: "About", to: "/personal-portfolio/about" },
  { label: "Projects", to: "/personal-portfolio/work" },
  { label: "Resume", href: `${import.meta.env.BASE_URL}Sanket's Resume.pdf` },
];

const Footer = () => {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);

  return (
    <footer className="border-t border-white/8 bg-[#0a0d15] text-slate-400">
      <div className="mx-auto w-[calc(100%-48px)] px-0 py-2 sm:w-[calc(100%-80px)] lg:w-[calc(100%-112px)]">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.35fr_0.75fr_1fr] lg:grid-cols-[1.45fr_0.65fr_1fr_1.25fr] lg:gap-12">
          <div className="max-w-80">
            <Link
              className="inline-flex items-center gap-3.5 text-slate-50 no-underline"
              to="/personal-portfolio/home"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-violet-300/25 bg-violet-400/12 text-xs font-extrabold tracking-[0.08em] text-violet-200">
                SS
              </span>
              <span>
                <strong className="block text-[15px]">Sanket Shetty</strong>
                <small className="mt-1 block text-[10px] font-bold tracking-[0.11em] text-slate-500 uppercase">
                  Frontend / UI Developer
                </small>
              </span>
            </Link>
            <p className="mt-6 mb-5 text-sm leading-7 text-slate-400">
              Building thoughtful interfaces and reliable frontend systems for
              real-world products.
            </p>
            <a
              className="inline-flex items-center gap-2 text-[13px] text-slate-300 no-underline transition-colors hover:text-violet-200"
              href="mailto:shettysankshetty@gmail.com"
            >
              <Mail aria-hidden="true" size={16} />
              shettysankshetty@gmail.com
            </a>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-start"
          >
            <p className="mb-5 text-[11px] font-bold tracking-[0.12em] text-slate-100 uppercase">
              Explore
            </p>
            {navigation.map((item) => (
              item.href ? (
                <a
                  className="mb-3 text-[13px] text-slate-400 no-underline transition-colors hover:text-violet-200"
                  href={item.href}
                  key={item.label}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  className="mb-3 text-[13px] text-slate-400 no-underline transition-colors hover:text-violet-200"
                  key={item.to}
                  to={item.to}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          <div>
            <p className="mb-5 text-[11px] font-bold tracking-[0.12em] text-slate-100 uppercase">
              Connect
            </p>
            <div className="flex gap-2.5">
              <a
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-xl border border-white/10 text-sm font-semibold text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-300/35 hover:bg-violet-400/10 hover:text-violet-100"
                href="https://github.com/Sanket161119"
                rel="noopener noreferrer"
                target="_blank"
              >
                  <FontAwesomeIcon aria-hidden="true" icon={faGithub} size="lg" />
              </a>
              <a
                aria-label="LinkedIn profile"
                className="grid size-11 place-items-center rounded-xl border border-white/10 text-sm font-semibold text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-300/35 hover:bg-violet-400/10 hover:text-violet-100"
                href="https://linkedin.com/in/sanket-m-shetty"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FontAwesomeIcon aria-hidden="true" icon={faLinkedinIn} size="lg" />
              </a>
              <a
                aria-label="X profile"
                className="grid size-11 place-items-center rounded-xl border border-white/10 text-sm font-semibold text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-300/35 hover:bg-violet-400/10 hover:text-violet-100"
                href="https://x.com/@shetty_san75736"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FontAwesomeIcon aria-hidden="true" icon={faXTwitter} size="lg" />
              </a>
              <a
                aria-label="Send email"
                className="grid size-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-300/35 hover:bg-violet-400/10 hover:text-violet-100"
                href="mailto:shettysankshetty@gmail.com"
              >
                <FontAwesomeIcon aria-hidden="true" icon={faEnvelope} size="lg" />
              </a>
            </div>
            <a
              className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400 no-underline"
              href="mailto:shettysankshetty@gmail.com"
            >
              <span
                aria-hidden="true"
                className="animate-pulse size-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.1)]"
              />
              Open to opportunities
            </a>
          </div>

          <div>
            <p className="mb-5 text-[11px] font-bold tracking-[0.12em] text-slate-100 uppercase">
              Get in touch
            </p>
            <h2 className="mb-7 text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-slate-100 sm:text-[32px]">
              Let&apos;s build something together.
            </h2>
            <a
              className="inline-flex h-12 items-center gap-3 rounded-2xl bg-violet-300 px-8 text-base font-semibold text-[#17122c] no-underline transition-colors hover:bg-violet-200"
              href="mailto:shettysankshetty@gmail.com"
            >
              Get in touch
              <Send aria-hidden="true" size={18} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-5 border-t border-white/8 pt-7 text-[11px] sm:grid-cols-2 lg:grid-cols-3">
          <p>© {new Date().getFullYear()} Sanket Shetty</p>
          <p className="hidden items-center justify-center gap-1.5 lg:flex">
            Designed and built with React
            <ArrowUpRight aria-hidden="true" size={14} />
          </p>
          <div className="flex justify-start gap-6 sm:justify-end">
            <button
              className="p-0 text-slate-400 transition-colors hover:text-violet-200"
              onClick={() => setIsTermsOpen(true)}
              type="button"
            >
              Terms
            </button>
            <button
              className="p-0 text-slate-400 transition-colors hover:text-violet-200"
              onClick={() => setIsPolicyOpen(true)}
              type="button"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>

      <TermsConditions
        onClose={() => setIsTermsOpen(false)}
        open={isTermsOpen}
      />
      <PrivacyPolicy
        onClose={() => setIsPolicyOpen(false)}
        open={isPolicyOpen}
      />
    </footer>
  );
};

export default Footer;
