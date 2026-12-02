import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
} from "react-router";
import './styles/global.css'
import { Navbar } from "@/components/navbar/navbar.tsx";
import { Footer } from "@/components/footer/footer.tsx";
import * as React from "react";
import FloatingLines from "@/components/reactbits-backgrounds/floating-lines/floating-lines.tsx";
import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query';

const queryClient = new QueryClient();

export function Layout({ children }: { children: React.ReactNode; }) {
    return (
        <html lang="en">
        <head>
            <meta charSet="UTF-8"/>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
            <title>rafiscodeforge</title>
            <link rel="icon" href="/favicon.png"/>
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
    const showAnimatedBg = true;

    return (
        <QueryClientProvider client={queryClient}>
            <div className={"cool-bg"}>
                {showAnimatedBg && <FloatingLines/>}
            </div>
            <div className={"page-content"}>
                <Navbar/>
                <div className="mx-auto flex min-h-svh max-w-full flex-col text-center justify-center items-center">
                    <Outlet/>
                </div>
                <Footer/>
            </div>
        </QueryClientProvider>
    );
}
