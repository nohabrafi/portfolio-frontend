import {
    type RouteConfig,
    route,
    index,
    layout,
    prefix
} from "@react-router/dev/routes";

import {PAGES} from "./pages/paths.ts";

export default [
    index(PAGES.home),
    route("projects",PAGES.projects.projectsPage),
    route("vite", PAGES.viteDefault)
    // route("*?", "./pages/home/HomePage.tsx")
] satisfies RouteConfig;