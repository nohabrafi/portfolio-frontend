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
import {Navbar} from "@/components/navbar/navbar.tsx";
import {Navbar2} from "@/components/navbar2/navbar2.tsx";
import {ThemeProvider} from "@/components/theme/theme-provider.tsx";
import {getTheme} from "@/lib/theme.server.ts";
import {Footer} from "@/components/footer/footer.tsx";
import * as React from "react";
import LaserFlow from "@/components/laser-flow/laser-flow.tsx";
import LightPillar from "@/components/light-pillar/light-pillar.tsx";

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
    const showAnimatedBg = true;

    return (
        <ThemeProvider defaultTheme={theme}>
            <div className={"cool-bg"}>
                {showAnimatedBg && <LightPillar
                    topColor="#5227FF"
                    bottomColor="#FF9FFC"
                    intensity={1}
                    rotationSpeed={0.3}
                    glowAmount={0.003}
                    pillarWidth={3}
                    pillarHeight={0.4}
                    noiseIntensity={0.1}
                    pillarRotation={50}
                    interactive={false}
                    mixBlendMode="normal"
                    quality="medium"
                    />}
            </div>
            <div className={"page-content"}>
                <Navbar2/>
                <div className="mx-auto flex min-h-svh max-w-full flex-col text-center">
                    <Outlet/>
                </div>
                <Footer/>
            </div>
        </ThemeProvider>
    );
}
