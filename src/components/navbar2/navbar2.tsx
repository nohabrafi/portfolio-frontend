import * as React from "react";
import logo from '@/assets/rafi_logo2.png';
import {NavLink} from 'react-router';

export function Navbar2() {
    const navLinks = [
        {name: 'Home', path: '/'},
        {name: 'Projects', path: '/projects'},
        {name: 'Resume', path: '/resume'},
        {name: 'Contact', path: '/contact'},
        {name: 'About Me', path: '/aboutme'},
    ];

    // const ref = React.useRef(null)

    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    // todo: maybe make it change when scrolled

    // React.useEffect(() => {
    //     const handleScroll = () => {
    //         console.log("here")
    //         //@ts-ignore
    //         setIsScrolled(ref.current.scrollTop > 10);
    //     };
    //     //@ts-ignore
    //     ref.current.addEventListener("scroll", handleScroll);
    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, []);

    return (
        // <div ref={ref} className="sticky top-0 left-0 z-50 max-h-max">
        <div className="sticky top-0 left-0 z-50 max-h-max border-b border-border/50">
            <nav
                className={`backdrop-blur-md w-full grid grid-cols-[1fr_2fr_1fr] items-center px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 ${isScrolled ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4" : "py-4 md:py-6"}`}>

                {/* Logo */}
                <div className={"justify-self-start"}>
                    <a href="https://rafiscodeforge.dev" className="flex items-center gap-2">
                        <img src={logo} alt={'rafiscodeforge'} className={'h-20'}/>
                    </a>
                </div>

                {/* Desktop Nav */}
                <div className="w-full hidden justify-self-center md:flex justify-between text-2xl gap-4 lg:gap-8">
                    {navLinks.map((link, i) => (
                        <NavLink key={i} to={link.path} className={`group flex flex-col gap-0.5 ${isScrolled ? "text-gray-700" : "text-border"}`}>
                            {link.name}
                            <div className={"bg-white h-0.5 w-0 group-hover:w-full transition-all duration-300"}/>
                        </NavLink>
                    ))}
                </div>

                {/* Desktop Right */}
                <div className="md:flex items-center gap-4">

                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-3 md:hidden">
                    <svg onClick={() => setIsMenuOpen(!isMenuOpen)} className={`h-6 w-6 cursor-pointer ${isScrolled ? "invert" : ""}`} fill="none" stroke="currentColor" strokeWidth="2"
                         viewBox="0 0 24 24">
                        <line x1="4" y1="6" x2="20" y2="6"/>
                        <line x1="4" y1="12" x2="20" y2="12"/>
                        <line x1="4" y1="18" x2="20" y2="18"/>
                    </svg>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`fixed top-0 left-0 w-1/2 h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    </button>

                    {navLinks.map((link, i) => (
                        <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
                            {link.name}
                        </a>
                    ))}
                </div>
            </nav>
        </div>
    );
}