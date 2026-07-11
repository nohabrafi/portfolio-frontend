import * as React from "react";
import {useRef, useEffect} from "react";
import logo from '@/assets/rafi_logo2.png';
import {NavLink} from 'react-router';

const navLinks = [
    {name: 'Home', path: '/'},
    {name: 'Projects', path: '/projects'},
    {name: 'Resume', path: '/resume'},
    {name: 'Contact', path: '/contact'},
    {name: 'About Me', path: '/aboutme'},
];


export function Navbar2() {

    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const mobileMenuRef = useRef(null);
    const menuOpenRef = useRef(false);
    menuOpenRef.current = isMenuOpen; // This is needed because useEffect only runs once with an empty dep array and it would always use the same isMenuOpen value. With a ref, the value always refreshes.
    // Adding isMenuOpen to the dep array would make too many unnecessary event listeners


    useEffect(() => {
        /**
         * Alert if clicked on outside of element
         */
        function handleClickOutside(event: any) {
            //@ts-ignore
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
                if (menuOpenRef.current) {
                    setIsMenuOpen(false);
                }
            }
        }

        // Bind the event listener
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            // Unbind the event listener on clean up
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    return (
        // <div ref={ref} className="sticky top-0 left-0 z-50 max-h-max">
        <div className="sticky top-0 left-0 z-50 max-h-max border-b border-border/50">
            <nav
                className={'backdrop-blur-md w-full grid grid-cols-[1fr_2fr_1fr] items-center px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 py-4 md:py-6'}>

                {/* Logo */}
                <div className={"justify-self-end sm:justify-self-start"}>
                    <a href="https://rafiscodeforge.dev" className="flex items-center gap-2">
                        <img src={logo} alt={'rafiscodeforge'} className={'h-20 object-contain'}/>
                    </a>
                </div>

                {/* Desktop Nav */}
                <div className="w-full hidden justify-self-center md:flex justify-between xl:text-xl gap-4 lg:gap-8">
                    {navLinks.map((link, i) => (
                        <NavLink key={i} to={link.path} className={'min-w-max group flex flex-col gap-0.5 text-gray-300'}>
                            {link.name}
                            <div className={"bg-gray-300 h-0.5 w-0 group-hover:w-full transition-all duration-300"}></div>
                        </NavLink>
                    ))}
                </div>

                {/* Desktop Right */}
                <div className="md:flex items-center gap-4">

                </div>

                {/* Mobile Menu Button */}
                <div className={`flex w-full justify-center gap-3 md:hidden ${isMenuOpen ? "pointer-events-none" : "cursor-pointer"}`}>
                    <svg onClick={() => setIsMenuOpen(true)}
                         className={`h-10 w-10  object-contain`} fill="none" stroke="#d1d5dc" strokeWidth="2"
                         viewBox="0 0 24 24">
                        <line x1="4" y1="6" x2="20" y2="6"/>
                        <line x1="4" y1="12" x2="20" y2="12"/>
                        <line x1="4" y1="18" x2="20" y2="18"/>
                    </svg>
                </div>

                {/* Mobile Menu */}
                <div ref={mobileMenuRef}
                     className={`fixed top-0 left-0 w-1/2 h-screen bg-gray-800/90 text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-300 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
                >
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