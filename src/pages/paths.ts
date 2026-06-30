const rootPath = "./pages";

export const PAGES = {
    about: rootPath + '/about/AboutPage.tsx',
    contact: rootPath + '/contact/ContactPage.tsx',
    home: rootPath + '/home/HomePage.tsx',
    projects: {
        projectDetails: rootPath + '/projects/ProjectDetails.tsx',
        projectsPage: rootPath + '/projects/ProjectsPage.tsx',
    },
    viteDefault: rootPath + '/vite_default/ViteDefault.tsx'
} as const;