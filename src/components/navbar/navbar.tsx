import {NavLink} from "react-router";

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import ThemeToggle from "@/components/theme/theme-toggle.tsx";
import {cn} from "@/lib/utils.ts";

const textSize = "text-2xl";

export function Navbar() {
    return (
        <div className={cn(
            "w-full sticky top-0 z-50",
            "border-b bg-background/95 backdrop-blur",
            "supports-[backdrop-filter]:bg-background/60",
            "flex flex-row justify-center content-center text-center"
        )}>
            <div className={"flex justify-center content-center text-center border-dashed border-2 border-purple-500"}>asd</div>
            <NavigationMenu>
                <NavigationMenuList className={"gap-32 w-1/2"}>
                    <NavigationMenuItem>
                        <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), textSize)}>
                            <NavLink to="/">Home</NavLink>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), textSize)}>
                            <NavLink to="/projects">Projects</NavLink>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem className="hidden md:flex">
                        <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), textSize)}>
                            <NavLink to="/conatact">Contact</NavLink>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), textSize)}>
                            <NavLink to="/about">About</NavLink>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    {/*<NavigationMenuItem>*/}
                    {/*    <ThemeToggle/>*/}
                    {/*</NavigationMenuItem>*/}
                </NavigationMenuList>
            </NavigationMenu>
            <div>asd</div>
        </div>
    )
}