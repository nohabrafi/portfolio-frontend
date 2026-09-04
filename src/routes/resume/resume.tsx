import * as React from 'react';
import {NavLink} from 'react-router';
import {generateColor} from "@/lib/color-generator";

// @ts-ignore
import BuildingSvg from '../../assets/building.svg?react';
// @ts-ignore
import MapSvg from '../../assets/map-icon.svg?react';
import TechOrbit3D from "@/features/3dorbit/TechOrbit3D.jsx";
import Title from "@/components/title/Title.tsx";

function Bubble({children, className = "", title, padding = 'p-10'}: { children: React.ReactNode, className?: string, title: string, padding?: string }) {
    return (
        // <div className={'overflow-hidden h-max lg:h-full bg-gray-800/60 rounded-xl border-1 border-gray-700 hover:border-gray-500 transition-colors duration-300 ease-in-out'}>
        <div className={'overflow-hidden h-max lg:h-full'}>
            <div className={'border-b-1 border-gray-700 h-8 lg:h-13 text-2xl text-gray-400 w-fullflex justify-center content-center items-center text-center'}>{title}</div>
            <div className={`${className} w-full flex flex-col justify-center content-center items-center text-left gap-10 ${padding}`}>
                {children}
            </div>
        </div>
    )
}

const subTitleColor = 'text-gray-200';
const descColor1 = 'text-gray-400';
const descColor2 = 'text-gray-500';
const subTitleSize = 'text-xl';
const descSize1 = 'text-xl';
const descSize2 = 'text-lg';

const competency_levels = {
    1: "Beginner",
    2: "Intermediate",
    3: "Proficient",
    4: "Advanced",
    5: "Expert"
}

const TECHNOLOGIES = [
    {src: "/tech_icons/typescript.svg", label: "TypeScript", level: 5},
    {src: "/tech_icons/javascript.svg", label: "Javascript", level: 5},
    {src: "/tech_icons/nodejs.svg", label: "Node.js", level: 5},
    {src: "/tech_icons/angular.svg", label: "Angular", level: 1},
    {src: "/tech_icons/css3.svg", label: "CSS", level: 3},
    {src: "/tech_icons/docker.svg", label: "Docker", level: 1},
    {src: "/tech_icons/express.svg", label: "Express.JS", level: 5},
    {src: "/tech_icons/git.svg", label: "Git", level: 5},
    {src: "/tech_icons/graphql.svg", label: "GraphQL", level: 3},
    // {src: "/tech_icons/html5.svg", label: "HTML", level: 5},
    {src: "/tech_icons/kubernetes.svg", label: "Kubernetes", level: 1},
    {src: "/tech_icons/postgressql.svg", label: "PostgreSQL", level: 3},
    {src: "/tech_icons/python.svg", label: "Python", level: 2},
    {src: "/tech_icons/tailwind.svg", label: "Tailwind", level: 5},
    // {src: "/tech_icons/pm2.svg", label: "PM2", level: 3}
].sort((a, b): any => b.level - a.level);

const SETUP = [
    {src: "/tech_icons/endeavouros.svg", label: "Linux"},
    {src: "/tech_icons/webstorm.svg", label: "Webstorm"},
    {src: "/tech_icons/datagrip.svg", label: "Datagrip"},
    {src: "/tech_icons/vscode.svg", label: "VS Code"},
    {src: "/tech_icons/postman.svg", label: "Postman"},
    {src: "/tech_icons/github.svg", label: "Github"},
    {src: "/tech_icons/signal-app-icon.svg", label: "Signal"},
    {src: "/tech_icons/claude-color.svg", label: "Claude"},
    {src: "/tech_icons/bash.svg", label: "zsh"},
    {src: "/tech_icons/chrome-devtools.svg", label: "Chrome DevTools"},
    {src: "/tech_icons/firefox.svg", label: "Firefox"}
];

export default function Resume() {

    return (
        <div className={"w-full lg:w-1/2 p-5 flex flex-col justify-center items-center gap-10 mx-2 2xl:mx-30"}>
            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={"Everything I've touched — some more than others"} sub={"Drag, spin, scroll, hover, pinch (when on mobile). It's interactive."}/>
                <div className={"w-full h-150 flex flex-col justify-center items-center"}>
                    <TechOrbit3D/>
                </div>
            </div>

            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={"Technologies"} sub={"Sorted by proficiency, highest first."}/>
                <div className={'w-full flex flex-col justify-center items-center'}>
                    {/*<div className={'w-full flex flex-row border-b-1 border-gray-500 p-5'}>*/}
                    {/*    <div className={'w-30 pr-10 text-gray-200 uppercase'}>Tech</div>*/}
                    {/*    <div className={'flex-1 grid grid-cols-5'}>*/}
                    {/*        {Object.keys(competency_levels).map((_, i) => (*/}
                    {/*            // @ts-ignore*/}
                    {/*            <div className={'w-full text-gray-200 uppercase'}>{competency_levels[i + 1]}</div>*/}
                    {/*        ))}*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                    <div className={'w-full flex flex-col lg:p-5 gap-6'}
                        // style={{
                        //     boxShadow:"0px 0px 105px 8px rgba(110,110,224,1)",
                        //     borderRadius: "10px"
                        // }}
                    >
                        {TECHNOLOGIES.map((t, i): any => {

                            // const colors = generateColor("#7651f8", "#2470ff", 5);
                            const colors = generateColor("#9a39ff", "#3178ff", 5);

                            return (
                                <div key={i} className={'w-full flex flex-col lg:flex-row gap-4'}>
                                    <div className={'lg:w-30 flex flex-col justify-center items-center gap-1'}>
                                        <div className={''}><img className={'h-12'} alt={''} src={t.src}></img> {}</div>
                                        <div className={'text-gray-200 hidden lg:block'}>{t.label}</div>
                                        {/*@ts-ignore*/}
                                        <div className={'text-gray-200 lg:hidden'}>{t.label} - <span className={'font-bold'}>{competency_levels[t.level]}</span></div>
                                    </div>
                                    <div className={"lg:flex-1 grid grid-cols-5 justify-items-center content-center gap-2"}>

                                        {Array.from({length: 5}, (_, i2) => {

                                            // console.log("animation", {
                                            //     "i2 < t.level": i2 < t.level,
                                            //     "i2": i2,
                                            //     "t.level": t.level
                                            // })

                                            // if (i < t.level) return <div key={i} className={'w-full h-2 bg-linear-65 from-sky-500 to-indigo-500'}></div>
                                            if (i2 < t.level) {
                                                return <div style={{
                                                    // backgroundColor: colors[i2],
                                                    backgroundColor: "#a9a9a9",
                                                    animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                                                    animationDelay: `${400 * (i2)}ms`
                                                }} key={i2} className={'w-full h-2'}></div>
                                            } else {
                                                return <div
                                                    style={{
                                                        animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                                                        animationDelay: `${400 * (i2)}ms`
                                                    }} key={i2} className={'w-full h-2 border-1 border-gray-500'}></div>
                                            }
                                        })}

                                        {/* One thick line with a pointy end and the text on it. Didn't look good */}
                                        {/*<div style={{*/}
                                        {/*    gridColumn: `span ${t.level}`,*/}
                                        {/*    clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)"*/}
                                        {/*}}*/}
                                        {/*     className={'w-full flex justify-center items-center font-bold bg-linear-65 from-blue-500 to-purple-700'}>*/}
                                        {/*    @ts-ignore*/}
                                        {/*{competency_levels[t.level]}*/}
                                        {/*</div>*/}
                                    </div>
                                    <div className={'hidden lg:w-32 lg:flex justify-center items-center text-gray-200 font-bold  text-center'}>
                                        {/*@ts-ignore*/}
                                        {competency_levels[t.level]}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={"My Current Setup"} sub={"What's open on my screen right now"}/>
                <div className={"w-full grid grid-cols-3 lg:grid-cols-5 gap-5 justify-items-center"}>
                    {SETUP.map((x): any =>
                            <div className={'w-30 flex flex-col justify-center items-center'}>
                                <div className={''}><img className={'h-10 lg:h-15'} alt={''} src={x.src}></img> {}</div>
                                <div className={'text-gray-200'}>{x.label}</div>
                            </div>
                        // <div><img className={'h-15'} alt={''} src={x.src}></img></div>
                    )}
                </div>
            </div>

            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={"Facts about me"} sub={"Names, dates, places"}/>
                <div className={"p-5 grid grid-cols-1 content-center items-center text-center gap-25 mb-30"}>
                    <div className={'text-left flex flex-col gap-5'}>
                        <div className={"text-gray-200 text-2xl border-b-1 border-gray-400"}>Education</div>
                        <div className={"flex flex-col gap-20"}>
                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"calendar-icon.svg"} alt={""}></img></div>
                                    <div className={""}>2007 September - 2015 May</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"map-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Hungary</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"school-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Primary School</div>
                                </div>
                                <div className={`text-gray-200 mt-5 text-lg`}>Where it all began.</div>
                            </div>

                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"calendar-icon.svg"} alt={""}></img></div>
                                    <div className={""}>2015 September - 2021 May</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"map-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Austria, Bad Radkersburg</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"school-icon.svg"} alt={""}></img></div>
                                    <div className={``}>i:HTL Bad Radkersburg</div>
                                </div>
                                <div className={` text-gray-200 mt-5 text-lg`}>Graduated from an HTL (Higher Technical College) in [IT|Automation|Electrical Engineering], Austria's 5-year technical
                                    secondary school combining general upper-secondary education with a specialized engineering qualification.
                                </div>
                            </div>

                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"calendar-icon.svg"} alt={""}></img></div>
                                    <div className={""}>2021 August - 2022 June</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"map-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Hungary</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"home-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Self-study at Home</div>
                                </div>
                                <div className={` text-gray-200 mt-5 text-lg`}>Spent a year teaching myself web development — tutorials, projects, and a lot of trial and error — which eventually
                                    landed me my first job.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5'}>
                        <div className={"text-gray-200 text-2xl border-b-1 border-gray-400"}>Where I've worked</div>
                        <div className={"flex flex-col gap-20"}>
                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"calendar-icon.svg"} alt={""}></img></div>
                                    <div className={""}>2022 July - 2025 November</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"map-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Austria, Graz</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"work-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Vougee Gmbh / Zentatec Gmbh</div>
                                </div>
                                <div className={`text-gray-200 mt-5 text-lg`}>Started out polishing UI, then gradually took on more responsibility until I was working across the full stack. Projects
                                    included
                                    designing and extending REST and GraphQL APIs, building a price service for crypto and commodity rates, integrating both Stripe and crypto payment processing into
                                    the
                                    core application, developing a swap application with direct blockchain interaction, and being involved from conception through to delivery on an internal support
                                    ticket
                                    system. See more on the <NavLink className={"text-indigo-500"} to={'/projects'}>Projects</NavLink> page.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5'}>
                        <div className={"text-gray-200 text-2xl border-b-1 border-gray-400"}>And the story continues...</div>
                        <div className={"flex flex-col gap-20"}>
                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"calendar-icon.svg"} alt={""}></img></div>
                                    <div className={""}>2026 February - Present</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"map-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Austria</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={"home-icon.svg"} alt={""}></img></div>
                                    <div className={``}>Self-study at Home (round 2)</div>
                                </div>
                                <div className={`text-gray-200 mt-5 text-lg`}>
                                    After a short break and a few job applications that didn't go anywhere, I got back to building. First order of business: a VPS and a domain. Then this portfolio — a
                                    place to showcase everything I've built, both here and at my previous job. It's a project in itself, one where I can be a little creative and let my personality
                                    show. Beyond that, I'm working on projects that push me into new territory — Python, Kubernetes, and whatever comes next. You can see all of it on the <NavLink
                                    className={"text-indigo-500"} to={'/projects'}>Projects</NavLink> page.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5 text-gray-200'}>
                        <div className={"text-2xl border-b-1 border-gray-400"}>Soft Skills</div>
                        <div className={`text-lg`}>
                            <p>&middot; Teamwork ability</p>
                            <p>&middot; Willingness to learn</p>
                            <p>&middot; Quality awareness</p>
                            <p>&middot; Adaptability</p>
                            <p>&middot; Creativity in finding solutions</p>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5 text-gray-200'}>
                        <div className={" text-2xl border-b-1 border-gray-400"}>Languages</div>
                        <div className={`text-lg`}>
                            <p>&middot; German - C1</p>
                            <p>&middot; English - C1</p>
                            <p>&middot; Hungarian - native language</p>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5 text-gray-200'}>
                        <div className={"text-2xl border-b-1 border-gray-400"}>Hobbies</div>
                        <div className={'text-lg'}>
                            Outside of work, my dog keeps me off the computer. The rest of my free time often goes into tinkering — electronics, woodworking, metalworking, cars. If it can be taken
                            apart and improved, I'm interested.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}