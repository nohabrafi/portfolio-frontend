import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
    type LoaderFunctionArgs,
    useLoaderData
} from "react-router";
import './styles/global.css'
import {Navbar} from "./components/navbar/navbar.tsx";
import {ThemeProvider} from "@/components/theme/theme-provider.tsx";
import {getTheme} from "@/lib/theme.server.ts";
import {Footer} from "@/components/footer/footer.tsx";

export async function loader({request}: LoaderFunctionArgs) {
    const theme = await getTheme(request);
    return {theme}
}

export function Layout({children}: { children: React.ReactNode; }) {
    const data = useLoaderData<typeof loader>();
    const theme = data?.theme ?? "light";

    return (
        <html lang="en" className={theme}>
        <head>
            <meta charSet="UTF-8"/>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
            <title>My App</title>
            <Meta/>
            <Links/>
        </head>
        <body>
        {children}
        <ScrollRestoration/>
        <Scripts/>
        </body>
        </html>
    );
}

export default function App() {
    const {theme} = useLoaderData<typeof loader>();

    return (
        <ThemeProvider defaultTheme={theme}>
            <Navbar/>
            <div className="backdrop-blur-sm mx-auto flex min-h-svh w-5/6 max-w-full flex-col border-x border-border box-border text-center pb-[100px]">
                <Outlet/>
            </div>
            <Footer/>
        </ThemeProvider>
    );
}
