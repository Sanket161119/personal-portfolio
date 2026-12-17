/* eslint-disable react/prop-types */
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import ConstellationBackground from "../effects/ConstellationBackground";

const AuthShell = ({ eyebrow, title, description, children, footer }) => (
  <main className="relative min-h-svh overflow-hidden bg-[#090d16] text-slate-100">
    <ConstellationBackground className="fixed" />
    <div className="mx-auto grid min-h-svh w-full lg:grid-cols-[0.92fr_1.08fr]">
      <aside className="relative hidden min-h-svh flex-col justify-between overflow-hidden border-r border-white/[0.07] bg-[#0d1220] px-12 py-10 text-white lg:flex xl:px-16 xl:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_20%,rgba(93,92,190,0.17),transparent_45%),radial-gradient(ellipse_at_90%_85%,rgba(40,140,151,0.1),transparent_42%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]"
        />

        <Link
          className="relative z-10 flex w-fit items-center gap-3"
          to="/personal-portfolio/home"
        >
          <span className="flex size-11 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/10 text-violet-200">
            <Sparkles aria-hidden="true" size={20} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-[0.18em]">
              PORTFOLIO
            </span>
            <span className="mt-1 text-[10px] tracking-[0.2em] text-slate-400">
              CREATIVE WORKSPACE
            </span>
          </span>
        </Link>

        <div className="relative z-10 my-14 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3.5 py-2 text-xs font-medium text-slate-300">
            <Sparkles aria-hidden="true" size={14} className="text-violet-300" />
            A calm space for your creative work
          </div>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] xl:text-6xl">
            Make room for
            <span className="mt-2 block text-violet-200">
              what&apos;s next.
            </span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300/80">
            A thoughtful home for the work you&apos;re proud of, and the ideas
            you&apos;re ready to bring to life.
          </p>

          <div className="mt-12 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            <span className="h-px w-8 bg-violet-300/50" aria-hidden="true" />
            Design · Build · Share
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
          <span>Made for people who create.</span>
          <Link className="flex items-center gap-1.5 transition-colors hover:text-white" to="/personal-portfolio/home">
            Explore the portfolio
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </div>
      </aside>

      <section className="relative flex min-h-svh items-center justify-center px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_8%,rgba(101,90,178,0.14),transparent_40%)]"
        />
        <div className="relative w-full max-w-107.5">
          <Link
            className="mb-10 flex w-fit items-center gap-3 lg:hidden"
            to="/personal-portfolio/home"
          >
            <span className="flex size-10 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/10 text-violet-200">
              <Sparkles aria-hidden="true" size={18} />
            </span>
            <span className="text-xs font-semibold tracking-[0.18em] text-slate-100">
              PORTFOLIO
            </span>
          </Link>

          <header className="mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-100 sm:text-[2.15rem]">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              {description}
            </p>
          </header>

          {children}

          <footer className="mt-6 text-center text-sm text-slate-400">
            {footer}
          </footer>

          <p className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Private, secure access to your workspace
          </p>
        </div>
      </section>
    </div>
  </main>
);

export default AuthShell;
