import { createCookie } from "react-router";

export const themeCookie = createCookie("theme", {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    secure: import.meta.env.NODE_ENV === "production",
    httpOnly: false,
});

export type Theme = "dark" | "light";

export async function getTheme(request: Request): Promise<Theme> {
    const value = await themeCookie.parse(request.headers.get("Cookie"));
    return value === "dark" ? "dark" : "light";
}