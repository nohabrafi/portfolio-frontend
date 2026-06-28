import {
    type RouteConfig,
    route,
    index,
    layout,
    prefix
} from "@react-router/dev/routes";


export default [
    index("./pages/home/HomePage.tsx"),
    route("projects","./pages/projects/ProjectsPage.tsx")
    // route("*?", "./pages/home/HomePage.tsx")
] satisfies RouteConfig;