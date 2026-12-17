import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSelector } from "react-redux";
import { useCardReveal } from "../../components/motion/useCardReveal";
import Loader from "../../components/loader/Loader";
import appService from "../../services/appService";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import "../../components/motion/cardAnimations.scss";
import emusaProjectImage from "../../assets/images/emusa_project.png";
import bobcatProjectImage from "../../assets/images/bobcat_project.png";
import nbeProjectImage from "../../assets/images/nbe_project.png";
import prismProjectImage from "../../assets/images/prism_project.png";
import pgpProjectImage from "../../assets/images/pgp_project.png";
import pepsicoProjectImage from "../../assets/images/pepsico_project.png";
import personal_portfolio from "../../assets/images/personal_portfolio.png";

const filters = [
  { label: "All projects", value: "all" },
  { label: "Professional", value: "professional" },
  { label: "Personal", value: "personal" },
];

const projectImages = {
  "emusa": emusaProjectImage,
  "doosan-bobcat": bobcatProjectImage,
  "nbe-next-best-experience": nbeProjectImage,
  "prism": prismProjectImage,
  "pgp-glass": pgpProjectImage,
  "pepsico-ems": pepsicoProjectImage,
  "personal-portfolio": personal_portfolio,
};

const accentStyles = {
  violet: {
    text: "text-[#bb9aff]",
    dot: "bg-[#bb9aff] shadow-[0_0_12px_rgba(187,154,255,0.4)]",
  },
  cyan: {
    text: "text-[#4fe0ed]",
    dot: "bg-[#4fe0ed] shadow-[0_0_12px_rgba(79,224,237,0.4)]",
  },
  blue: {
    text: "text-[#82b8ff]",
    dot: "bg-[#82b8ff] shadow-[0_0_12px_rgba(130,184,255,0.4)]",
  },
  emerald: {
    text: "text-[#58e0b0]",
    dot: "bg-[#58e0b0] shadow-[0_0_12px_rgba(88,224,176,0.4)]",
  },
  amber: {
    text: "text-[#f7bd70]",
    dot: "bg-[#f7bd70] shadow-[0_0_12px_rgba(247,189,112,0.4)]",
  },
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeProject, setActiveProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [listRetry, setListRetry] = useState(0);
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [detailsRetry, setDetailsRetry] = useState(0);
  const isLoading = useSelector((state) => state.services.loader);

  useEffect(() => {
    let active = true;
    setListLoading(true);
    setListError("");

    const fetchProjects = async () => {
      try {
        const response = await appService.getWorkList();
        if (
          response?.status !== "success" ||
          !Array.isArray(response.data) ||
          !response.data.every(
            (project) =>
              project &&
              typeof project.slug === "string" &&
              project.slug.length > 0 &&
              typeof project.name === "string" &&
              Array.isArray(project.technologies)
          )
        ) {
          throw new Error("Project list data is empty or invalid.");
        }
        if (active) setProjects(response.data);
      } catch (error) {
        if (active) setListError(error.message || "Unable to load projects.");
      } finally {
        if (active) setListLoading(false);
      }
    };

    void fetchProjects();
    return () => {
      active = false;
    };
  }, [listRetry]);

  useEffect(() => {
    if (!activeProject) return;
    let active = true;
    setDetails(null);
    setDetailsError("");
    setDetailsLoading(true);

    const fetchDetails = async () => {
      try {
        const response = await appService.getWorkDetails(activeProject.slug);
        if (
          response?.status !== "success" ||
          !response.data ||
          typeof response.data !== "object" ||
          !Array.isArray(response.data.key_features) ||
          !Array.isArray(response.data.contributions)
        ) {
          throw new Error("Case study data is empty or invalid.");
        }
        if (active) setDetails(response.data);
      } catch (error) {
        if (active) setDetailsError(error.message || "Unable to load the case study.");
      } finally {
        if (active) setDetailsLoading(false);
      }
    };

    void fetchDetails();
    return () => {
      active = false;
    };
  }, [activeProject, detailsRetry]);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.project_type === activeFilter);
  const [previewRef, previewsVisible] = useCardReveal({
    itemCount: visibleProjects.length,
  });

  return (
    <main className="relative flex-1 overflow-hidden text-[#eef0f7]">
      <Loader
        isLoading={isLoading || listLoading || (Boolean(activeProject) && detailsLoading)}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-160 w-full max-w-275 -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_0,rgba(117,91,185,0.13),transparent_66%)]"
      />
      <div className="relative mx-auto w-full px-6 pt-20 pb-28 sm:px-10 lg:px-14 max-[800px]:pt-16 max-[800px]:pb-20 max-[480px]:pt-12 max-[480px]:pb-16">
        <header className="flex flex-col items-start">
          <div className="flex w-full items-center justify-between gap-5">
            <p className="inline-flex items-center gap-2.5 text-[11px] leading-normal font-[650] tracking-[0.14em] text-[#b7a0f7] uppercase max-[480px]:gap-1.75 max-[480px]:text-[9px] max-[480px]:tracking-widest">
              <span className="h-px w-7 bg-violet-300/70" />
              Work / Selected projects
            </p>
          </div>
          <h1 className="mt-8 max-w-205 text-[clamp(42px,6vw,66px)] leading-[1.04] font-[620] tracking-[-0.065em] text-[#f5f4f8] max-[800px]:max-w-165 max-[800px]:text-[clamp(42px,7.5vw,58px)] max-[480px]:mt-6 max-[480px]:text-[clamp(37px,10vw,47px)] max-[480px]:leading-[1.08]">
            Engineering clarity for
            <span className="block bg-[linear-gradient(100deg,#d6c3ff_5%,#a587f4_57%,#718df8)] bg-clip-text text-transparent">
              complex workflows.
            </span>
          </h1>
          <p className="mt-5 max-w-152.5 text-[15px] leading-[1.8] text-[#aab4c8] max-[480px]:mt-3.75 max-[480px]:text-[13px] max-[480px]:leading-[1.75]">
            Thoughtful frontend work across enterprise products, data-rich
            experiences and independent projects.
          </p>

          <div className="mt-9 flex w-full items-center justify-between gap-4.5 rounded-[14px] border border-[rgba(183,194,216,0.1)] bg-[linear-gradient(110deg,rgba(20,25,38,0.86),rgba(15,19,30,0.92))] px-4.5 py-3 shadow-[0_12px_34px_-28px_rgba(0,0,0,0.9),inset_0_1px_rgba(255,255,255,0.025)] max-[800px]:mt-9 max-[800px]:flex-col max-[800px]:items-start max-[800px]:gap-2.5 max-[800px]:p-3.25 max-[480px]:mt-6">
            <span className="shrink-0 text-[11px] font-[550] tracking-[0.04em] text-[#8d99af]">
              Explore by type
            </span>
            <div
              aria-label="Filter projects by type"
              className="flex flex-wrap justify-end gap-1 rounded-[11px] border border-white/5.5 bg-[rgba(7,10,17,0.66)] p-1 max-[800px]:w-full max-[800px]:justify-stretch"
              role="group"
            >
              {filters.map((filter) => (
                <button
                  aria-pressed={activeFilter === filter.value}
                  className={`inline-flex min-h-9 items-center justify-center gap-2.5 rounded-lg border px-3 text-[11px] font-[550] whitespace-nowrap transition-[border-color,color,background,box-shadow,transform] duration-180 hover:bg-white/4.5 hover:text-[#eff0f8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#c8b3ff] motion-reduce:transition-none max-[800px]:flex-1 max-[800px]:px-2 max-[480px]:min-h-8.5 max-[480px]:gap-1.25 max-[480px]:px-1.25 max-[480px]:text-[9px] ${
                    activeFilter === filter.value
                      ? "border-[rgba(175,146,255,0.26)] bg-[linear-gradient(180deg,rgba(148,112,218,0.22),rgba(108,78,171,0.17))] text-[#f4efff] shadow-[0_2px_8px_rgba(0,0,0,0.18),inset_0_1px_rgba(255,255,255,0.075)]"
                      : "border-transparent bg-transparent text-[#a3aec2]"
                  }`}
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  type="button"
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section
          aria-labelledby="work-list-heading"
          className="mt-16 max-[480px]:mt-12"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/9 pb-4.5 text-[11px] font-medium tracking-[0.13em] text-[#94a3bc] uppercase max-[480px]:pb-3.75 max-[480px]:text-[9px]">
            <h2 className="m-0 font-inherit" id="work-list-heading">
              Selected work
            </h2>
            {!listLoading && (
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.08em] text-[#8793a9] tabular-nums max-[480px]:gap-1.5 max-[480px]:text-[8px] max-[480px]:tracking-[0.04em]">
                <i
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#7ddbb7] shadow-[0_0_10px_rgba(125,219,183,0.38)]"
                />
                {listError
                  ? "Projects unavailable"
                  : `Showing ${String(visibleProjects.length).padStart(2, "0")} ${visibleProjects.length === 1 ? "project" : "projects"}`}
              </span>
            )}
          </div>

          {listError && (
            <div className="py-8 text-sm text-rose-300" role="alert">
              <p>{listError}</p>
              <button
                className="mt-3 underline"
                onClick={() => setListRetry((count) => count + 1)}
                type="button"
              >
                Retry
              </button>
            </div>
          )}
          <div ref={previewRef}>
            {visibleProjects.map((project, index) => {
              const accent =
                accentStyles[project.accent] || accentStyles.violet;
              const projectImage = projectImages[project.slug];
              const displayNumber = String(index + 1).padStart(2, "0");
              const detailsPlacement = projectImage
                ? index % 2 === 1
                  ? "col-start-1"
                  : "col-start-2"
                : "col-span-2";

              return (
                <article
                  className="grid min-h-87.5 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-8 border-b border-white/9 pt-14.25 pb-15 max-[800px]:min-h-0 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[800px]:pt-10.5 max-[800px]:pb-11.25 max-[480px]:pt-8 max-[480px]:pb-8.75"
                  key={project.slug}
                >
                  <div
                    className={`relative w-full min-w-0 max-w-none py-1.25 max-[800px]:col-span-1 max-[800px]:col-start-1 max-[800px]:row-start-1 ${detailsPlacement}`}
                  >
                    <p
                      className={`mb-5 text-[10px] font-[650] tracking-[0.15em] uppercase max-[480px]:mb-4 max-[480px]:text-[9px] ${accent.text}`}
                    >
                      <span className="tracking-[0.12em] tabular-nums">
                        {displayNumber}
                      </span>{" "}
                      / {project.category}
                    </p>
                    <h3 className="relative m-0 text-[clamp(28px,3.2vw,38px)] leading-[1.15] font-[520] tracking-[-0.055em] text-[#f0f1f5] max-[480px]:text-[clamp(29px,8vw,36px)]">
                      {project.name}
                    </h3>
                    <p className="mt-3.75 text-sm leading-[1.85] text-[#a8b2c5] max-[480px]:text-[13px] max-[480px]:leading-[1.75]">
                      {project.description}
                    </p>
                    <p className="mt-4.5 flex items-center gap-2.25 text-[11px] text-[#c3cada] max-[480px]:items-start max-[480px]:text-[10px] max-[480px]:leading-[1.6]">
                      <span
                        aria-hidden="true"
                        className={`size-1.5 shrink-0 rounded-full ${accent.dot}`}
                      />
                      {project.role} · {project.client}
                    </p>
                    <ul
                      aria-label="Technologies"
                      className="mt-4 mb-0 flex list-none flex-wrap gap-1.75 p-0 max-[480px]:mt-3.5 max-[480px]:gap-1.5"
                    >
                      {project.technologies.map((technology) => (
                        <li
                          className="rounded-md border border-white/10 bg-white/2.5 px-2.25 py-1.5 text-[10px] text-[#c2cada] max-[480px]:px-2 max-[480px]:text-[9px]"
                          key={technology}
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`mt-5.5 inline-flex items-center gap-2.25 border-0 bg-transparent p-0 text-[13px] font-semibold transition-[gap] duration-180 hover:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#c8b3ff] motion-reduce:transition-none max-[480px]:mt-4.75 max-[480px]:text-xs ${accent.text}`}
                      onClick={() => {
                        setDetails(null);
                        setDetailsError("");
                        setDetailsLoading(true);
                        setActiveProject({ ...project, displayNumber });
                      }}
                      type="button"
                    >
                      View case study
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </button>
                  </div>
                  {projectImage && (
                    <div
                      className={`row-start-1 flex justify-center ${
                        index % 2 === 1 ? "col-start-2" : "col-start-1"
                      } max-[800px]:col-start-1 max-[800px]:row-start-2`}
                    >
                      <div className="w-full max-w-140 overflow-hidden rounded-xl">
                        <img
                          alt={`${project.name} project preview`}
                          className={`card-unfold aspect-video w-full object-cover ${
                            previewsVisible ? "is-visible" : ""
                          }`}
                          decoding="async"
                          loading="lazy"
                          src={projectImage}
                          style={{
                            "--motion-delay": `${index * 170}ms`,
                            "--motion-x": `${
                              index === 0
                                ? "-70px"
                                : index === 2
                                  ? "70px"
                                  : "0px"
                            }`,
                            "--motion-tilt": `${
                              index === 0
                                ? "-7deg"
                                : index === 2
                                  ? "7deg"
                                  : "0deg"
                            }`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <Dialog
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
        open={Boolean(activeProject)}
      >
        {activeProject && (
          <DialogContent>
            <DialogHeader>
              <p
                className={`mb-2.25 text-[10px] font-[650] tracking-[0.15em] uppercase ${(accentStyles[activeProject.accent] || accentStyles.violet).text}`}
              >
                {activeProject.displayNumber} / {activeProject.category}
              </p>
              <DialogTitle>{activeProject.name}</DialogTitle>
              {details?.subtitle && (
                <p className="mt-2 text-[13px] leading-normal text-[#c9c4d7]">
                  {details.subtitle}
                </p>
              )}
              <DialogDescription>
                {[
                  details?.domain,
                  activeProject.client,
                  activeProject.role,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              {detailsError && (
                <div className="text-sm text-rose-300" role="alert">
                  <p>{detailsError}</p>
                  <button
                    className="mt-3 underline"
                    onClick={() => {
                      setDetailsError("");
                      setDetailsLoading(true);
                      setDetailsRetry((count) => count + 1);
                    }}
                    type="button"
                  >
                    Retry
                  </button>
                </div>
              )}
              {details && (
              <>
              <p className="m-0 text-sm leading-[1.8] text-[#cad1df]">
                {details.overview || activeProject.description}
              </p>
              <div className="mt-7 grid gap-6.25">
                <section>
                  <h3 className="m-0 text-[13px] font-semibold text-[#e9ebf2]">
                    Business challenge
                  </h3>
                  <p className="mt-2 mb-0 text-[13px] leading-[1.75] text-[#aab4c7]">
                    {details.challenge}
                  </p>
                </section>
                <section aria-label="Solution">
                  <h3 className="m-0 text-[13px] font-semibold text-[#e9ebf2]">
                    The solution
                  </h3>
                  <p className="mt-2 mb-0 text-[13px] leading-[1.75] text-[#aab4c7]">
                    {details.solution}
                  </p>
                  {details.key_features.length > 0 && (
                    <ul className="mt-3 mb-0 grid list-none gap-2 p-0">
                      {details.key_features.map((feature) => (
                        <li
                          className="relative pl-4 text-[13px] leading-[1.7] text-[#aab4c7] before:absolute before:top-[0.7em] before:left-0.5 before:size-1 before:rounded-full before:bg-[#aa8aff] before:content-['']"
                          key={feature}
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                <section aria-label="My contribution">
                  <h3 className="m-0 text-[13px] font-semibold text-[#e9ebf2]">
                    My contribution
                  </h3>
                  {details.contributions.length > 0 && (
                    <ul className="mt-3 mb-0 grid list-none gap-2 p-0">
                      {details.contributions.map((contribution) => (
                        <li
                          className="relative pl-4 text-[13px] leading-[1.7] text-[#aab4c7] before:absolute before:top-[0.7em] before:left-0.5 before:size-1 before:rounded-full before:bg-[#aa8aff] before:content-['']"
                          key={contribution}
                        >
                          {contribution}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                {details.business_impact && (
                  <section>
                    <h3 className="m-0 text-[13px] font-semibold text-[#e9ebf2]">
                      Business impact
                    </h3>
                    <p className="mt-2 mb-0 text-[13px] leading-[1.75] text-[#aab4c7]">
                      {details.business_impact}
                    </p>
                  </section>
                )}
              </div>
              <div className="mt-7 border-t border-white/8 pt-5.5">
                <h3 className="m-0 text-[13px] font-semibold text-[#e9ebf2]">
                  Technologies
                </h3>
                <ul className="mt-3.25 mb-0 flex list-none flex-wrap gap-1.75 p-0">
                  {activeProject.technologies.map((technology) => (
                    <li
                      className="rounded-md border border-white/10 bg-white/2.5 px-2.25 py-1.5 text-[10px] text-[#c2cada]"
                      key={technology}
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
              </>
              )}
            </DialogBody>
          </DialogContent>
        )}
      </Dialog>
    </main>
  );
};

export default Projects;
