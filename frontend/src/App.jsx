import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Button } from "./components/ui/button";
import MainLayout from "./layouts/MainLayout";

const Home = lazy(() => import("./pages/home/Home"));
const About = lazy(() => import("./pages/about/About"));
const Projects = lazy(() => import("./pages/projects/Projects"));
const Explore = lazy(() => import("./pages/explore/Explore"));
const Contact = lazy(() => import("./pages/contact/Contact"));
const routes = [
  { path: "/personal-portfolio/home", element: <Home /> },
  { path: "/personal-portfolio/about", element: <About /> },
  { path: "/personal-portfolio/work", element: <Projects /> },
  { path: "/personal-portfolio/explore", element: <Explore /> },
  { path: "/personal-portfolio/contact", element: <Contact /> },
];

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY >= 400);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <Router>
      <Suspense
        fallback={null}
      >
        <Routes>
          <Route
            path="/personal-portfolio/"
            element={<Navigate replace to="/personal-portfolio/home" />}
          />
          <Route
            path="/"
            element={<Navigate replace to="/personal-portfolio/home" />}
          />
          <Route
            path="/personal-portfolio/login"
            element={<Navigate replace to="/personal-portfolio/home" />}
          />
          <Route
            path="/personal-portfolio/signup"
            element={<Navigate replace to="/personal-portfolio/home" />}
          />
          {routes.map(({ path, element }) => (
            <Route
              key={path}
              path={path}
              element={<MainLayout>{element}</MainLayout>}
            />
          ))}
        </Routes>
      </Suspense>
      {showBackToTop && (
        <Button
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 size-11 rounded-xl border border-white/15 bg-[#181d2b] p-0 text-slate-200 shadow-lg shadow-black/30 hover:bg-[#242a3b] hover:text-white focus-visible:ring-violet-300/50"
          onClick={scrollToTop}
          size="icon"
          type="button"
        >
          <ArrowUp aria-hidden="true" className="size-5 animate-bounce" />
        </Button>
      )}
    </Router>
  );
}

export default App;
