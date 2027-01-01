import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "../../components/ui/button";
import codeSnippetImage from "../../assets/images/code_snippet.webp";
import appService from "../../services/appService";
import Loader from "../../components/loader/Loader";
import Notification from "../../components/notification/Notification";
import { useCardReveal } from "../../components/motion/useCardReveal";
import "../../components/motion/cardAnimations.scss";
import { Link } from "react-router-dom";

const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [homeError, setHomeError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [homeLoading, setHomeLoading] = useState(true);
  const { openNotification, contextHolder } = Notification();
  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const fetchHomeData = async () => {
      setHomeLoading(true);
      try {
        const response = await appService.getHomeData({ signal: controller.signal });
        if (active) {
          const portfolioData =
            response?.data?.profile && Array.isArray(response?.data?.projects)
              ? response.data
              : response?.profile && Array.isArray(response?.projects)
                ? response
                : null;

          if (!portfolioData) {
            throw new Error("Portfolio data is empty or invalid.");
          }
          setHomeData(portfolioData);
          openNotification(
            "success",
            "Success",
            response?.message || "Data loaded successfully"
          );
          setHomeError("");
        }
      } catch (error) {
        if (active) {
          const message = error.message || "Unable to load live portfolio data.";
          setHomeError(message);
          openNotification("error", "Error", message);
        }
      } finally {
        if (active) setHomeLoading(false);
      }
    };

    void fetchHomeData();
    return () => {
      active = false;
      controller.abort();
    };
  }, [openNotification, retryCount]);

  const resumeUrl = `${import.meta.env.BASE_URL}Sanket_Mahesh_Shetty_Resume.pdf`;
  const profile = homeData?.profile;
  const projects = homeData?.projects ?? [];
  const [projectRef, projectsVisible] = useCardReveal({
    itemCount: projects.length,
  });

  if (!homeData) {
    return (
      <>
        {contextHolder}
        <Loader isLoading={homeLoading} label="Loading portfolio" />
        {homeError && (
          <main
            aria-label="Portfolio loading error"
            className="flex min-h-[calc(100svh-72px)] flex-1 items-center justify-center bg-transparent px-6 py-16"
            id="home"
          >
            <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111522]/90 px-6 py-8 text-center shadow-[0_24px_70px_-38px_rgba(0,0,0,0.85)] sm:px-8">
              <div className="mx-auto grid size-12 place-items-center rounded-full border border-rose-400/20 bg-rose-400/10">
                <TriangleAlert aria-hidden="true" className="size-5 text-rose-300" />
              </div>
              <h1 className="mt-5 text-xl font-semibold text-slate-100">
                Portfolio unavailable
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                We couldn&apos;t load the portfolio content. Please check your connection and try again.
              </p>
              <Button
                className="mt-6 h-10 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-[#17122c] hover:bg-violet-200"
                onClick={() => {
                  setHomeError("");
                  setHomeLoading(true);
                  setRetryCount((count) => count + 1);
                }}
                type="button"
              >
                <RefreshCw aria-hidden="true" size={16} />
                Retry
              </Button>
            </section>
          </main>
        )}
      </>
    );
  }

  return (
    <>
      {contextHolder}
      <main
        className="relative overflow-hidden bg-transparent text-slate-100"
        id="home"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-170 bg-[radial-gradient(ellipse_at_75%_5%,rgba(104,88,165,0.12),transparent_48%)]"
        />

        <div className="relative mx-auto w-full px-6 pb-20 pt-16 sm:px-10 lg:px-14 lg:pb-28 lg:pt-24">
        <section
          aria-labelledby="home-heading"
          className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] lg:gap-20"
        >
          <div className="max-w-170">
            <p className="mb-6 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-violet-300/70"
              />
              {profile.role}
            </p>

            <h1
              className="text-[clamp(2.75rem,5.2vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white"
              id="home-heading"
            >
              Hi, I&apos;m {profile.name}.
              <span className="mt-2 block text-slate-400">
                {profile.headline}{" "}
                <span className="text-violet-200">
                  {profile.highlighted_text}.
                </span>
              </span>
            </h1>

            <p className="mt-7 max-w-145 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {profile.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-12 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-[#17122c] hover:bg-violet-200 focus-visible:ring-violet-300/50"
              >
                <a href="#selected-work">
                  View projects <ArrowDown aria-hidden="true" size={16} />
                </a>
              </Button>
              <Button
                asChild
                className="h-12 rounded-lg border border-slate-600 bg-transparent px-5 text-sm font-medium text-slate-100 hover:border-slate-400 hover:bg-white/5 focus-visible:ring-violet-300/50"
              >
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText aria-hidden="true" size={16} /> View resume
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-400">
              <span>Bengaluru, India</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-slate-600" />
              <a
                className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                href="https://linkedin.com/in/sanket-m-shetty"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight aria-hidden="true" size={14} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link
                className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                to="/personal-portfolio/contact"
              >
                Get in touch <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:ml-auto">
            <img
              alt="Developer profile code snippet"
              className="w-full object-contain"
              decoding="async"
              width={1000}
              height={1000}
              src={codeSnippetImage}
            />
          </div>
        </section>

        <section
          aria-labelledby="selected-work-heading"
          className="mt-24 scroll-mt-24 border-t border-white/10 pt-12 sm:mt-28 lg:mt-36"
          id="selected-work"
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
                A closer look
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
                id="selected-work-heading"
              >
                Projects
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-400">
              Enterprise projects I&apos;ve contributed to across frontend and implementation roles.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3" ref={projectRef}>
            {projects.map((project, index) => (
              <article
                className={`card-drop flex h-full flex-col rounded-xl border border-white/10 bg-white/2.5 p-6 ${
                  projectsVisible ? "is-visible" : ""
                }`}
                key={project.name}
                style={{ "--motion-delay": `${index === 1 ? 0 : index === 0 ? 180 : 300}ms` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-violet-300">
                    {project.category}
                  </p>
                  <span className="text-xs text-slate-500">{project.number}</span>
                </div>
                <h3 className="mt-7 text-xl font-medium text-slate-100">
                  {project.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {project.client} · {project.role}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">
                  {project.description}
                </p>
                <p className="mt-7 border-t border-white/10 pt-4 text-xs leading-5 text-slate-400">
                  {project.technologies}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
      </main>
    </>
  );
};

export default Home;
