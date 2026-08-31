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
    route("projects", PAGES.projects.projectsPage),
    route("/projects/:projectId", PAGES.projects.projectDetails),
    route("resume", PAGES.resume),
    route("contact", PAGES.contact),
    // route("set-theme", PAGES.setTheme),
    route("*", PAGES.notfound)
] satisfies RouteConfig;