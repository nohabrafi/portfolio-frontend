import {
    type RouteConfig,
    route,
    index,
    layout,
    prefix
} from "@react-router/dev/routes";

import {PAGES} from "./routes/paths";

export default [
    index(PAGES.home),
    route("projects",PAGES.projects.projectsPage),
    route("vite", PAGES.viteDefault),
    route("set-theme", PAGES.setTheme),
    // route("*?", "./routes/home/HomePage.tsx")
] satisfies RouteConfig;