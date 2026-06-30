import {createContext, useContext, useEffect, useState} from "react";
import {createCookie, useFetcher} from "react-router";

type Theme = "dark" | "light" | "system"

type ThemeProviderProps = {
    children: React.ReactNode
    defaultTheme?: Theme
}

type ThemeProviderState = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);

export function ThemeProvider({children, defaultTheme = "light", ...props}: ThemeProviderProps) {

    const [theme, setThemeState] = useState<Theme>(() => (defaultTheme));
    const fetcher = useFetcher();

    const value = {
        theme,
        setTheme: (newTheme: Theme) => {
            setThemeState(newTheme);
            document.documentElement.classList.remove("light", "dark");
            document.documentElement.classList.add(newTheme);

            fetcher.submit({theme: newTheme}, {method: "post", action: "/set-theme"});
        },
    }

    return (
        <ThemeProviderContext.Provider {...props} value={value}>
            {children}
        </ThemeProviderContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeProviderContext)

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider")

    return context
}