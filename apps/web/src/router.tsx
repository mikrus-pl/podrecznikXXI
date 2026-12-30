import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { world3DPath } from "./components/World3DMark";
import { AboutPage } from "./pages/About";
import { HomePage } from "./pages/Home";
import { LearnPage } from "./pages/Learn";
import { IconGalleryPage } from "./pages/IconGallery";
import { LibraryPage } from "./pages/Library";
import { NotFoundPage } from "./pages/NotFound";
import { TocPage } from "./pages/Toc";

// Ciężkie widoki (Markdown, KaTeX) ładujemy dopiero, gdy są potrzebne.
const LessonPage = lazy(() => import("./pages/Lesson").then((m) => ({ default: m.LessonPage })));
const CurriculumPage = lazy(() => import("./pages/Curriculum").then((m) => ({ default: m.CurriculumPage })));
const SubjectPage = lazy(() => import("./pages/Subject").then((m) => ({ default: m.SubjectPage })));
const WorkshopPage = lazy(() => import("./pages/Workshop").then((m) => ({ default: m.WorkshopPage })));
const MapPage = lazy(() => import("./pages/Map").then((m) => ({ default: m.MapPage })));
const TopicsPage = lazy(() => import("./topics/Topics"));
const World3DPage = lazy(() => import("./world3d/World3D"));
const VersionsPage = lazy(() => import("./pages/Versions").then((m) => ({ default: m.VersionsPage })));

const Fallback = () => (
  <div className="page">
    <div className="skeleton" style={{ height: 320, marginTop: 40 }} />
  </div>
);

const withSuspense = (C: LazyExoticComponent<ComponentType>) => (
  <Suspense fallback={<Fallback />}>
    <C />
  </Suspense>
);

// Filmy (do nagrań, `npm run film`): scena otwarcia i krótki film o projekcie – tylko w trybie deweloperskim;
// do builda nie trafiają.
const devRoutes = import.meta.env.DEV
  ? [
      { path: "/film", element: withSuspense(lazy(() => import("./hero/HeroFilm").then((m) => ({ default: m.HeroFilmPage })))) },
      { path: "/film/promo", element: withSuspense(lazy(() => import("./film/PromoFilm").then((m) => ({ default: m.PromoFilmPage })))) },
    ]
  : [];

export const router = createBrowserRouter([
  ...devRoutes,
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/tematy/:topicId?/:stepId?", element: withSuspense(TopicsPage) },
      { path: `${world3DPath}/:topicId?`, element: withSuspense(World3DPage) },
      { path: "/nauka", element: <LearnPage /> },
      { path: "/podreczniki", element: <LibraryPage /> },
      { path: "/podreczniki/ikony", element: <IconGalleryPage /> },
      { path: "/podreczniki/:school/:grade", element: <LibraryPage /> },
      { path: "/przedmiot/:subjectId", element: withSuspense(SubjectPage) },
      { path: "/podrecznik/:versionId/:school/:grade/:subjectId", element: <TocPage /> },
      { path: "/lekcja/:textbookId/:lessonId", element: withSuspense(LessonPage) },
      { path: "/podstawa/:versionId/:school/:subjectId", element: withSuspense(CurriculumPage) },
      { path: "/mapa", element: withSuspense(MapPage) },
      { path: "/wersje", element: withSuspense(VersionsPage) },
      { path: "/o-projekcie", element: <AboutPage /> },
      { path: "/pracownia", element: withSuspense(WorkshopPage) },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
