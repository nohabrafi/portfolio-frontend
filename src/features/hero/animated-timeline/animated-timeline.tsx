import Reveal from "@/components/reveal/reveal.tsx";
import {NavLink} from "react-router";
import {useTranslation, Trans} from 'react-i18next';

type Event = {
    date: string,
    role: string,
    company: string,
    description: string,
    techstack: string[]
}


const events2: Event[] = [
    {
        date: "2015 September - 2021 May",
        role: "Student of the Austrian Technical Collage",
        company: "i:HTL Bad Radkersburg",
        description: "Got my first taste of programming and picked up the basics of HTML, CSS and JavaScript. That was enough to get hooked.",
        techstack: []
    },
    {
        date: "2021 August - 2022 June",
        role: "Self-Learning Web Development",
        company: "Home Alone",
        description: "After finishing school, I spent a year focused entirely on web development — working through tutorials and building small projects to develop a solid foundation.",
        techstack: []
    },
    {
        date: "2022 July - 2025 November",
        role: "Fullstack Developer",
        company: "Vougee Gmbh / Zentatec Gmbh",
        description: "After roughly a year of self-study, I had built enough knowledge to land my first position as a Full Stack Developer. My responsibilities started with UI work, but grew steadily in scope and complexity over three years. By the end I was delivering full features across the entire stack — frontend, backend, and database — while also managing server deployments.",
        techstack: []
    },
]

function Dot({even}: { even: boolean }) {

    const dotSize = 20;
    const dotSizeString = dotSize.toString() + 'px';
    const dotTranslateString = (dotSize / 2).toString() + 'px';

    return (
        <div style={{
            justifyContent: even ? 'start' : 'end',
            transform: even ? `translate(-${dotTranslateString})` : `translate(${dotTranslateString})`,
        }}
             className={'hidden w-full h-full md:flex items-center'}>
            <div
                style={{
                    width: dotSizeString,
                    height: dotSizeString
                }}
                className={`bg-blue-500 rounded-full`}></div>
        </div>
    )
}

function TimeLineItem({event, index}: { event: any, index: number }) {

    const even = index % 2 === 0;

    const {t} = useTranslation();

    return (
        <>
            <Dot even={even}/>
            <div
                className={`col-1 ${even ? 'md:col-1' : 'md:col-2'}`}
                style={{
                    gridRow: index + 1
                }}>
                <Reveal
                    className={`flex flex-col justify-center items-center text-center ${even ? '2xl:items-end 2xl:text-right' : '2xl:items-start 2xl:text-left'}  gap-4 mx-5  p-5 lg:p-10 bg-gray-800/30 rounded-2xl border-1 border-gray-700`}
                    key={index}
                    delay={index * 200}>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-center lg:text-base text-gray-300`}>
                        {t(`${event}.date`)}
                    </div>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-center lg:text-2xl text-gray-100`}>
                        {t(`${event}.title`)}
                    </div>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-xl text-blue-500`}>
                        {t(`${event}.company`)}
                    </div>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-base text-gray-400`}>
                        {t(`${event}.description`)}
                    </div>
                    {/*<div className={'flex flex-col 2xl:flex-row justify-between items-center w-full gap-2'}>*/}
                    {/*    {*/}
                    {/*        event.techstack.map((x, index) => (*/}
                    {/*            <div key={index} className={'rounded-full text-gray-400 bg-gray-800 w-2/3 lg:w-1/2 text-center text-xs lg:text-sm lg:px-3'}>{x}</div>*/}
                    {/*        ))*/}
                    {/*    }*/}
                    {/*</div>*/}
                </Reveal>
            </div>
        </>
    )
}

export function AnimatedTimeline() {

    const events = events2;
    const gridRows = 'grid-rows-' + events.length.toString();
    const {t} = useTranslation();

    return (
        <div>
            <div className={'text-white my-10 md:my-20 text-2xl'}>{t('home_page.journey.title')}</div>
            <div className={'w-full h-max flex justify-center flex-col items-center relative'}>
                <div className={'hidden md:block top-0 bottom-0 border-1 border-blue-500 absolute left-1/2 -ml-px'}></div>
                <div className={`max-w-2/3 grid grid-cols-1 md:grid-cols-2 ${gridRows} py-10 md:py-30 gap-y-10`}>
                    {events.map((_, index) => <TimeLineItem event={`home_page.journey.events.box${index + 1}`} index={index} key={index}/>)}
                </div>
            </div>
            <div className={'my-20 text-gray-200 text-lg'}>
                <Trans i18nKey={"home_page.see_more_resume"} defaults="See more on the <0>Resume</0> page">
                    <NavLink className={"text-indigo-500"} to={'/resume'}/>
                </Trans>
            </div>
        </div>

    )
}