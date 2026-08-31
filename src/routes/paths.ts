const rootPath = "./routes";

export const PAGES = {
    home: rootPath + '/home/home.tsx',
    projects: {
        projectDetails: rootPath + '/projects/project-details.tsx',
        projectsPage: rootPath + '/projects/projects2.tsx',
    },
    resume: rootPath + '/resume/resume.tsx',
    contact: rootPath + '/contact/contact.tsx',
    notfound: rootPath + '/not-found/not-found.tsx'
    // setTheme: rootPath + '/set-theme.tsx'
} as const;