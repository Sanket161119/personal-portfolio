
import { useEffect, useRef, useState } from "react";
import appService from "../../services/appService";
import {
  ArrowRight,
  ChartColumn,
  Code2,
  FolderKanban,
  LayoutGrid,
  MapPin,
  Network,
  RefreshCw,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { Link } from "react-router-dom";
import Loader from "../../components/loader/Loader";
import Notification from "../../components/notification/Notification";
import profileImage from "../../assets/images/my_profile.webp";
import { Button } from "../../components/ui/button";
import { useCardReveal } from "../../components/motion/useCardReveal";
import "../../components/motion/cardAnimations.scss";
import "./About.scss";

const About = () => {
  const [about, setAbout] = useState({});
  const [aboutError, setAboutError] = useState("");
  const [aboutLoading, setAboutLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const { openNotification, contextHolder } = Notification();

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const fetchAboutData = async () => {
      setAboutLoading(true);
      setAboutError("");

      try {
        const response = await appService.getAboutData({ signal: controller.signal });
        if (!active) return;

        const aboutData =
          response?.data && typeof response.data === "object"
            ? response.data
            : null;

        if (
          !aboutData ||
          !Array.isArray(aboutData.description) ||
          !Array.isArray(aboutData.focus_areas) ||
          !Array.isArray(aboutData.skills) ||
          !Array.isArray(aboutData.highlights)
        ) {
          throw new Error("About page data is empty or invalid.");
        }

        const normalizedAbout = {
          ...aboutData,
          skills: aboutData.skills.map((skill) => {
            const numericLevel = Number.parseInt(skill.level, 10);
            return {
              ...skill,
              level: `${Number.isFinite(numericLevel)
                ? Math.min(Math.max(numericLevel, 0), 100)
                : 0}%`,
            };
          }),
          highlights: aboutData.highlights.map((highlight) => ({
            ...highlight,
            technologies: Array.isArray(highlight.technologies)
              ? highlight.technologies
              : [],
          })),
        };

        setAbout(normalizedAbout);
        openNotification(
          "success",
          "Success",
          response?.message || "About content loaded successfully"
        );
      } catch (error) {
        if (!active) return;

        const message =
          error?.message || "Unable to load live About page data.";
        setAboutError(message);
        openNotification("error", "Error", message);
      } finally {
        if (active) setAboutLoading(false);
      }
    };

    void fetchAboutData();
    return () => {
      active = false;
      controller.abort();
    };
  }, [openNotification, retryCount]);
  const focusAreas = about.focus_areas ?? [];
  const skills = about.skills ?? [];
  const highlights = about.highlights ?? about.achievements ?? [];
  const focusIcons = [LayoutGrid, Code2, ChartColumn];
  const highlightIcons = [Network, FolderKanban, ShieldCheck];
  const skillsRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [focusRef, focusVisible] = useCardReveal({
    itemCount: focusAreas.length,
  });
  const [highlightsRef, highlightsVisible] = useCardReveal({
    itemCount: highlights.length,
  });

  useEffect(() => {
    if (aboutLoading) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setSkillsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, [aboutLoading]);

  if (!aboutLoading && aboutError && !Object.keys(about).length) {
    return (
      <>
        {contextHolder}
        <main
          aria-label="About loading error"
          className="flex min-h-[calc(100svh-72px)] items-center justify-center px-6 py-16"
          id="about"
        >
          <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111522]/90 px-6 py-8 text-center shadow-[0_24px_70px_-38px_rgba(0,0,0,0.85)] sm:px-8">
            <div className="mx-auto grid size-12 place-items-center rounded-full border border-rose-400/20 bg-rose-400/10">
              <TriangleAlert aria-hidden="true" className="size-5 text-rose-300" />
            </div>
            <h1 className="mt-5 text-xl font-semibold text-slate-100">
              About information unavailable
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">{aboutError}</p>
            <Button
              className="mt-6 h-10 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-[#17122c] hover:bg-violet-200"
              onClick={() => {
                setAboutLoading(true);
                setRetryCount((count) => count + 1);
              }}
              type="button"
            >
              <RefreshCw aria-hidden="true" size={16} />
              Retry
            </Button>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
    {contextHolder}
    <Loader isLoading={aboutLoading} label="Loading about information" />
    {!aboutLoading && (
    <main
      className="relative overflow-hidden bg-transparent text-slate-100"
      id="about"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-170 bg-[radial-gradient(ellipse_at_75%_5%,rgba(104,88,165,0.12),transparent_48%)]"
      />

      <div className="relative mx-auto w-full px-6 pb-20 pt-16 sm:px-10 lg:px-14 lg:pb-28 lg:pt-24">
        <section
          aria-labelledby="about-heading"
          className="grid items-center gap-12 lg:grid-cols-[minmax(260px,0.72fr)_minmax(0,1.28fr)] lg:gap-20"
        >
          <div className="relative mx-auto w-full max-w-sm lg:mx-0">
            <img
              alt="Sanket Shetty"
              className="aspect-4/5 w-full rounded-2xl object-cover object-top"
              decoding="async"
              width={800}
              height={1029}
              src={profileImage}
            />
            {about.availability && (
              <div className="absolute top-2 right-2 rounded-full border border-white/10 bg-[#171b29]/95 px-4 py-2 shadow-lg backdrop-blur">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.55)]"
                  />
                  {about.availability}
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="mb-6 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-violet-300/70"
              />
              {about.eyebrow || about.title}
            </p>

            <h1
              className="max-w-4xl text-[clamp(2.75rem,5.2vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white"
              id="about-heading"
            >
              {about.headline || about.title}
            </h1>

            <div className="mt-7 max-w-2xl space-y-4 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {(about.description ?? []).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {about.location && (
              <div className="mt-7 flex items-center gap-2 text-sm text-slate-400">
                <MapPin aria-hidden="true" className="size-4 text-violet-300" />
                {about.location}
              </div>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-12 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-[#17122c] hover:bg-violet-200"
              >
                <Link to="/personal-portfolio/work">
                  View selected work <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </Button>
              <Button
                asChild
                className="h-12 rounded-lg border border-slate-600 bg-transparent px-5 text-sm font-medium text-slate-100 hover:border-slate-400 hover:bg-white/5"
              >
                <Link to="/personal-portfolio/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
        </section>

        {focusAreas.length > 0 && (
          <section
            aria-labelledby="focus-heading"
            className="mt-24 border-t border-white/10 pt-12 sm:mt-28"
            ref={focusRef}
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
                What I bring
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
                id="focus-heading"
              >
                Areas of focus
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {focusAreas.map((area, index) => {
                const FocusIcon = focusIcons[index] ?? LayoutGrid;

                return (
                <article
                  className={`card-drop group relative min-h-52 overflow-hidden rounded-2xl border-t border-white/35 border-x border-b bg-[linear-gradient(145deg,rgba(190,180,234,0.24)_0%,rgba(100,92,155,0.19)_48%,rgba(39,43,70,0.78)_100%)] px-6 py-7 text-center shadow-[0_20px_55px_-32px_rgba(167,139,250,0.7)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200/30 hover:shadow-[0_24px_60px_-28px_rgba(167,139,250,0.78)] ${
                    focusVisible ? "is-visible" : ""
                  }`}
                  key={area.title}
                  style={{ "--motion-delay": `${index === 1 ? 0 : index === 0 ? 180 : 300}ms` }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-violet-200/70 to-transparent"
                  />
                  <div className="mx-auto grid size-14 place-items-center rounded-full text-violet-100">
                    <FocusIcon
                      aria-hidden="true"
                      className="size-7 transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.7}
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-100">
                    {area.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-300">
                    {area.description}
                  </p>
                </article>
                );
              })}
            </div>
          </section>
        )}

        <section
          aria-labelledby="skills-heading"
          className="mt-16 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[0.72fr_1.28fr]"
          ref={skillsRef}
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
              Technical toolkit
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white"
              id="skills-heading"
            >
              Skills &amp; technologies
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
              A frontend-focused toolkit shaped through enterprise application development and ongoing React practice.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {skills.map((skill, index) => (
              <div key={skill.name}>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-slate-200">
                    {skill.name}
                  </span>
                  <span className="text-xs tabular-nums text-slate-500">{skill.level}</span>
                </div>
                <div
                  aria-label={`${skill.name}: ${skill.level}`}
                  aria-valuemax="100"
                  aria-valuemin="0"
                  aria-valuenow={Number.parseInt(skill.level, 10)}
                  className="relative h-2 rounded-full border border-white/5 bg-white/5"
                  role="progressbar"
                >
                  <div
                    className="about-skill-fill h-full rounded-full"
                    style={{
                      width: skillsVisible ? skill.level : "0%",
                      transitionDelay: `${index * 90}ms`,
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="about-skill-sparkle"
                    style={{
                      left: skillsVisible ? skill.level : "0%",
                      transitionDelay: `${index * 90}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {highlights.length > 0 && (
          <section
            aria-label="Professional highlights"
            className="mt-16 grid gap-4 sm:grid-cols-3"
            ref={highlightsRef}
          >
            {highlights.map((highlight, index) => {
              const HighlightIcon = highlightIcons[index] ?? ShieldCheck;

              return (
                <article
                  className={`card-unfold group relative min-h-64 overflow-hidden rounded-2xl border-t border-white/35 border-x border-b bg-[linear-gradient(145deg,rgba(190,180,234,0.24)_0%,rgba(100,92,155,0.19)_48%,rgba(39,43,70,0.78)_100%)] px-6 py-7 text-center shadow-[0_20px_55px_-32px_rgba(167,139,250,0.7)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200/30 hover:shadow-[0_24px_60px_-28px_rgba(167,139,250,0.78)] ${
                    highlightsVisible ? "is-visible" : ""
                  }`}
                  key={highlight.label}
                  style={{
                    "--motion-delay": `${index * 170}ms`,
                    "--motion-x": `${index === 0 ? "-70px" : index === 2 ? "70px" : "0px"}`,
                    "--motion-tilt": `${index === 0 ? "-7deg" : index === 2 ? "7deg" : "0deg"}`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-violet-200/70 to-transparent"
                  />
                  <div className="mx-auto grid size-14 place-items-center rounded-full text-violet-100">
                    <HighlightIcon
                      aria-hidden="true"
                      className="size-7 transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.7}
                    />
                  </div>
                  <p
                    className={
                      index === 2
                        ? "mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-none font-semibold tracking-[-0.04em] text-violet-200"
                        : "mt-5 text-6xl leading-none font-semibold tracking-[-0.04em] text-violet-200"
                    }
                  >
                    {highlight.count}
                  </p>
                  <h3 className="mt-5 text-lg font-semibold text-slate-100">
                    {highlight.label}
                  </h3>
                  {highlight.technologies?.length ? (
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {highlight.technologies.map((technology) => (
                        <span
                          className="rounded-full border border-slate-300/25 bg-slate-700/30 px-3 py-1 text-xs text-slate-300"
                          key={technology}
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-300">
                      {highlight.description}
                    </p>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </div>
    </main>
    )}
    </>
  );
};

export default About;
