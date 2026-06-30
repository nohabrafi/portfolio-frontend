import {type ActionFunctionArgs} from "react-router";
import {themeCookie} from "@/lib/theme.server";

export async function action({request}: ActionFunctionArgs){
    const formData = await request.formData();
    const theme = formData.get("theme");

    return new Response(null, {
        headers: {
            "Set-Cookie": await themeCookie.serialize(theme === "dark" ? "dark" : "light")
        }
    })
}
