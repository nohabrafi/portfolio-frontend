import * as React from 'react';

function Bubble({children, className = ""}: { children: React.ReactNode, className?: string }) {
    return (
        <div className={`${className} flex flex-col justify-center content-center items-center gap-10 h-full w-2/3 bg-gray-800/30 rounded-2xl border-1 border-gray-700 p-10`}>
            {children}
        </div>
    )
}

export default function Resume() {
    return (
        <div className={'h-max grid grid-cols-2 content-center items-center text-center mt-50 gap-10 py-10'}>
            <Bubble className={'justify-self-end'}>
                <div className={'text-white text-4xl'}>Education</div>
                <div className={'h-full flex flex-col justify-center gap-10'}>
                    <div>
                        <div className={'text-blue-500 text-2xl'}>2021 August - 2022 June</div>
                        <div className={'text-white text-xl'}>Self-study web development</div>
                    </div>
                    <div>
                        <div className={'text-blue-500 text-2xl'}>2015 September - 2021 May</div>
                        <div className={'text-white text-xl'}>i:HTL Bad Radkersburg, Bulme Graz-Gösting</div>
                        <div className={'text-white text-lg'}>IT, Autimation, Electrical Engineering
                        </div>
                    </div>
                </div>
            </Bubble>
            <Bubble>
                <div className={'text-white text-4xl'}>Professional experience</div>
                <div className={'flex flex-col justify-between'}>
                    <div className={'w-full flex flex-col gap-3'}>
                        <div className={'text-blue-500 text-2xl'}>2022 July - 2025 November</div>
                        <div className={'text-white text-xl'}>Vougee Gmbh / Zentatec Gmbh</div>
                        <div className={'text-white text-lg text-start'}>
                            <p>► Design, implementation, and extension of REST and GraphQL APIs</p>
                            <p>► Price service for crypto and commodity rates</p>
                            <p>► Support ticket system (involved from the conception stage)</p>
                            <p>► Development of a swap application for digital assets with direct blockchain interaction</p>
                            <p>► Integration of Stripe as well as crypto payment processing into the core application</p>
                        </div>
                    </div>
                </div>
            </Bubble>
            <Bubble className={'justify-self-center col-span-2 m-0'}>
                <div className={'text-white text-2xl'}>Tech Stack</div>
                {/*<div className={'flex flex-col justify-between'}>*/}
                <div className={'w-full grid grid-cols-2 gap-20 text-center'}>
                    <div className={'text-start'}>
                        <div className={'text-blue-500 text-2xl'}>Languages</div>
                        <div className={'text-white text-lg'}>
                            <p>► Javascript/Typescript with OOP</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={'text-blue-500 text-2xl'}>Frameworks</div>
                        <div className={'text-white text-lg'}>
                            <p>► React (Good)</p>
                            <p>► Angular (Basics)</p>
                            <p>► Express.Js (node)</p>
                            <p>► Tailwind (css)</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={'text-blue-500 text-2xl'}>Infrastructure</div>
                        <div className={'text-white text-lg'}>
                            <p>► Linux</p>
                            <p>► Git</p>
                            <p>► Shell-Scripting</p>
                            <p>► PM2</p>
                            <p>► Docker</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={'text-blue-500 text-2xl'}>Database</div>
                        <div className={'text-white text-lg'}>
                            <p>► PostgreSQL</p>
                            <p>► MongoDB</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={'text-blue-500 text-2xl'}>Payments Frameworks</div>
                        <div className={'text-white text-lg'}>
                            <p>► Stripe</p>
                            <p>► Mollie</p>
                        </div>
                    </div>
                    <div className={'text-start'}>
                        <div className={'text-blue-500 text-2xl'}>Operating System</div>
                        <div className={'text-white text-lg'}>
                            <p>► EndeavourOS</p>
                        </div>
                    </div>
                </div>
                {/*</div>*/}
            </Bubble>
            <Bubble className={'justify-self-end'}>
                <div className={'text-white text-2xl'}>Languages</div>
                <div className={'text-start'}>
                    <div className={'text-white text-lg'}>
                        <p>► German - C1</p>
                        <p>► English - C1</p>
                        <p>► Hungarian - native language</p>
                    </div>
                </div>
            </Bubble>
            <Bubble className={''}>
                <div className={'text-white text-2xl'}>Skills</div>
                <div className={'text-start'}>
                    <div className={'text-white text-lg'}>
                        <p>► Problem-solving orientation</p>
                        <p>► Teamwork ability</p>
                        <p>► Ability to work independently/self-directed working</p>
                        <p>► Willingness to learn</p>
                        <p>► Quality awareness</p>
                        <p>► Adaptability</p>
                        <p>► Creativity in finding solutions</p>
                    </div>
                </div>
            </Bubble>
            <Bubble className={'justify-self-center col-span-2'}>
                <div className={'text-white text-2xl'}>Hobbys</div>
                <div className={'text-white text-lg'}>
                    Hands-on tinkering and DIY projects — working with computers, electronics, woodworking, metalworking, and cars
                </div>

            </Bubble>
        </div>
    )
}