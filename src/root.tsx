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
import {Navbar2} from "@/components/navbar2/navbar2.tsx";
import {ThemeProvider} from "@/components/theme/theme-provider.tsx";
import {getTheme} from "@/lib/theme.server.ts";
import {Footer} from "@/components/footer/footer.tsx";
import * as React from "react";
import LaserFlow from "@/components/reactbits-backgrounds/laser-flow/laser-flow.tsx";
import MyLightPillar from "@/components/reactbits-backgrounds/light-pillar/light-pillar.tsx";
import FloatingLines from "@/components/reactbits-backgrounds/floating-lines/floating-lines.tsx";
import {
   QueryClient,
   QueryClientProvider
} from '@tanstack/react-query';



const queryClient = new QueryClient();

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
            <title>rafiscodeforge</title>
            <link rel="icon" href="/src/assets/rafi_logo2.png"/>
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
    const showAnimatedBg = true;

    return (
        <ThemeProvider defaultTheme={theme}>
            <QueryClientProvider client={queryClient}>
                <div className={"cool-bg"}>
                    {/*{showAnimatedBg && <MyLightPillar/>}*/}
                    {/*{showAnimatedBg && <LaserFlow/>}*/}
                    {showAnimatedBg && <FloatingLines/>}
                </div>
                <div className={"page-content"}>
                    <Navbar2/>
                    <div className="mx-auto flex min-h-svh max-w-full flex-col text-center justify-center items-center">
                        <Outlet/>
                    </div>
                    <Footer/>
                </div>
            </QueryClientProvider>
        </ThemeProvider>
    );
}
