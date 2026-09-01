import * as React from 'react';


// @ts-ignore
import BuildingSvg from '../../assets/building.svg?react';
// @ts-ignore
import MapSvg from '../../assets/map-icon.svg?react';
import TechOrbit3D from "@/features/3dorbit/TechOrbit3D.jsx";

function Bubble({children, className = "", title, padding = 'p-10'}: { children: React.ReactNode, className?: string, title: string, padding?: string }) {
    return (
        <div className={'overflow-hidden h-max lg:h-full bg-gray-800/60 rounded-xl border-1 border-gray-700 hover:border-gray-500 transition-colors duration-300 ease-in-out'}>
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

export default function Resume() {

    return (
        <div className={'h-max grid grid-cols-1 lg:grid-cols-2 content-center items-center text-center ml-10 mr-10 2xl:ml-30 2xl:mr-30 gap-10 py-10'}>
            <div className={"col-span-2 w-full h-full flex flex-col justify-center items-center"}>
                <div className={"w-full h-150"}>
                    <TechOrbit3D />
                </div>
            </div>
            <Bubble className={'h-fit justify-self-center lg:justify-self-end'} padding={'p-5'} title={"Education"}>
                <div className={'w-full flex flex-col justify-center text-sm gap-5'}>
                    <div className={'border-b-1 border-gray-500 pb-5'}>
                        <div className={`${subTitleColor} ${descSize1}`}>2021 August - 2022 June</div>
                        <div className={`flex flex-row justify-start items-center gap-2 ${descColor2}`}>
                            <MapSvg/>
                            <div className={`${descSize2}`}>At Home</div>
                        </div>
                        <div className={`flex flex-row justify-start content-center items-center gap-2 ${descColor2} ${descSize2}`}>
                            <BuildingSvg/>
                            <div className={'flex flex-col'}>
                                <div className={`${descColor1} ${descSize2}`}>Self-study web development</div>
                            </div>
                        </div>
                        <div className={`${descColor1} ${descSize1} pt-3`}>After finishing school, I dedicated a year to self-directed learning in web development through tutorials and hands-on
                            projects.
                        </div>
                    </div>
                    <div className={''}>
                        <div className={`${subTitleColor} ${descSize1}`}>2015 September - 2021 May</div>
                        <div className={`flex flex-row justify-start items-center gap-2 ${descColor2}`}>
                            <MapSvg/>
                            <div className={`${descSize2}`}>Austria</div>
                        </div>
                        <div className={`flex flex-row justify-start content-center items-center gap-2 ${descColor2} ${descSize2}`}>
                            <BuildingSvg/>
                            <div className={'flex flex-col'}>
                                <div className={`${descColor1} ${descSize2}`}>i:HTL Bad Radkersburg (Bulme Graz-Gösting)</div>
                            </div>
                        </div>
                        <div className={`${descColor1} ${descSize1} pt-3`}>Graduated from an HTL (Higher Technical College) in [IT|Automation|Electrical Engineering], Austria's 5-year technical
                            secondary school combining general upper-secondary education with a specialized engineering qualification.
                        </div>
                    </div>
                </div>
            </Bubble>
            <Bubble className={'justify-self-center lg:justify-self-start'} padding={'p-5'} title={'Professional experience'}>
                <div className={'flex flex-col justify-between'}>
                    <div className={'w-full flex flex-col gap-3'}>
                        <div className={''}>
                            <div className={`${subTitleColor} ${descSize1}`}>2022 July - 2025 November</div>
                            <div className={`flex flex-row justify-start items-center gap-2 ${descColor2}`}>
                                <MapSvg/>
                                <div className={`${descSize2}`}>Austria</div>
                            </div>
                            <div className={`flex flex-row justify-start content-center items-center gap-2 ${descColor2} ${descSize2}`}>
                                <BuildingSvg/>
                                <div className={'flex flex-col'}>
                                    <div className={`${descColor1} ${descSize2}`}>Vougee Gmbh / Zentatec Gmbh</div>
                                </div>
                            </div>
                            <div className={`${descColor1} ${descSize1} pt-5`}>
                                <p>- Design, implementation, and extension of REST and GraphQL APIs</p>
                                <p>- Price service for crypto and commodity rates</p>
                                <p>- Support ticket system (involved from the conception stage)</p>
                                <p>- Development of a swap application for digital assets with direct blockchain interaction</p>
                                <p>- Integration of Stripe as well as crypto payment processing into the core application</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Bubble>
            <Bubble className={'justify-self-center lg:col-span-2 row-span-3 m-0'} title={'Tech Stack'}>
                <div className={'w-full grid grid-cols-2 gap-20 text-center'}>
                    <div className={'text-start'}>
                        <div className={`${subTitleColor} text-2xl`}>Languages</div>
                        <div className={`${descColor1} text-lg`}>
                            <p>- Javascript/Typescript with OOP</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={`${subTitleColor} text-2xl`}>Frameworks</div>
                        <div className={`${descColor1} text-lg`}>
                            <p>- React (Good)</p>
                            <p>- Angular (Basics)</p>
                            <p>- Express.Js (node)</p>
                            <p>- Tailwind (css)</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={`${subTitleColor} text-2xl`}>Infrastructure</div>
                        <div className={`${descColor1} text-lg`}>
                            <p>- Linux</p>
                            <p>- Git</p>
                            <p>- Shell-Scripting</p>
                            <p>- PM2</p>
                            <p>- Docker</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={`${subTitleColor} text-2xl`}>Database</div>
                        <div className={`${descColor1} text-lg`}>
                            <p>- PostgreSQL</p>
                            <p>- MongoDB</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={`${subTitleColor} text-2xl`}>Payments Frameworks</div>
                        <div className={`${descColor1} text-lg`}>
                            <p>- Stripe</p>
                            <p>- Mollie</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={`${subTitleColor} text-2xl`}>Operating System</div>
                        <div className={`${descColor1} text-lg`}>
                            <p>- EndeavourOS</p>
                        </div>
                    </div>
                </div>
            </Bubble>
            <div className={'flex flex-col gap-3 h-full'}>
                <Bubble className={'justify-self-center lg:justify-self-start'} title={'Skills'} padding={'p-5'}>
                        <div className={`${descColor1} ${descSize2} w-full flex flex-col justify-start items-start`}>
                            <p>- Teamwork ability</p>
                            <p>- Willingness to learn</p>
                            <p>- Quality awareness</p>
                            <p>- Adaptability</p>
                            <p>- Creativity in finding solutions</p>
                        </div>
                </Bubble>
                <Bubble className={'justify-self-center lg:justify-self-end'} title={'Languages'} padding={'p-5'}>
                    <div className={`${descColor1} ${descSize2} w-full flex flex-col justify-start items-start`}>
                        <p>- German - C1</p>
                        <p>- English - C1</p>
                        <p>- Hungarian - native language</p>
                    </div>
                </Bubble>
                <Bubble className={'justify-self-center lg:col-span-2'} title={'Hobbys'} padding={'p-5'}>
                    <div className={`${descColor1} text-lg`}>
                        Hands-on tinkering and DIY projects — working with computers, electronics, woodworking, metalworking, and cars
                    </div>
                </Bubble>
            </div>
        </div>
    )
}