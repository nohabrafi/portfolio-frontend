import Reveal from "@/components/reveal/reveal.tsx";

type Event = {
    date: string,
    role: string,
    company: string,
    description: string,
    techstack: string[]
}


const events2: Event[] = [
    // {
    //     date: "13.10.2000",
    //     role: "Start of Everything",
    //     company: "",
    //     description: "On a wonderful autumn day I was born.",
    //     techstack: []
    // },
    // {
    //     date: "2000 - 2015 June",
    //     role: "Usual life starting things.",
    //     company: "",
    //     description: "As a kid I was always interested in how things work. First mechanical stuff and later more and more computers and IT. Even back then I was wondering what the 'http' and 'https' mean in the URLs.",
    //     techstack: []
    // },
    {
        date: "2015 September - 2021 May",
        role: "Student of the Austrian Technical Collage",
        company: "i:HTL Bad Radkersburg",
        description: "Learned about programming in general and the basics of HTML, Javascript and CSS. All this sparked my interest in Web Development.",
        techstack: []
    },
    {
        date: "2021 August - 2022 June",
        role: "Self-Learning Web Development",
        company: "Home Alone",
        description: "I spent the year after school with watching tutorials and doing small projects in order to learn the ins and outs of web development.",
        techstack: ['HTML', 'Javascript', 'CSS']
    },
    {
        date: "2022 July - 2025 November",
        role: "Fullstack Developer",
        company: "Vougee Gmbh / Zentatec Gmbh",
        description: "About a year later I gathered enough knowledge to land my first job as a Full Stack Developer. Although I started out with UI polishing, I slowly got more and more complex jobs. After 3 years I was able to finish features spanning from front- to backend including database. My tasks also included managing deployments on servers and occasionally I had to fix DevOps problems too.",
        techstack: ['Node.js', 'React', 'Postgresql', 'Linux']
    },
]

const events1: Event[] = [
    {
        date: "2022 July - 2025 November",
        role: "Fullstack Developer",
        company: "Vougee Gmbh / Zentatec Gmbh",
        description: "About a year later I gathered enough knowledge to land my first job as a Full Stack Developer. Although I started out with UI polishing, I slowly got more and more complex jobs. After 3 years I was able to finish features spanning from front- to backend including database. My tasks also included managing deployments on servers and occasionally I had to fix DevOps problems too.",
        techstack: ['Node.js', 'React', 'Postgresql', 'Linux']
    },
    {
        date: "2021 August - 2022 June",
        role: "Self-Learning Web Development",
        company: "Home Alone",
        description: "I spent the year after school with watching tutorials and doing small projects in order to learn the ins and outs of web development.",
        techstack: ['HTML', 'Javascript', 'CSS']
    },
    {
        date: "2015 September - 2021 May",
        role: "Student of the Austrian Technical Collage",
        company: "i:HTL Bad Radkersburg",
        description: "Learned about programming in general and the basics of HTML, Javascript and CSS. All this sparked my interest in Web Development.",
        techstack: []
    },
    {
        date: "2000 - 2015 June",
        role: "Usual life starting things.",
        company: "",
        description: "As a kid I was always interested in how things work. First mechanical stuff and later more and more computers and IT. Even back then I was wondering what the 'http' and 'https' mean in the URLs.",
        techstack: []
    },
    {
        date: "13.10.2000",
        role: "Start of Everything",
        company: "",
        description: "On a wonderful autumn day I was born.",
        techstack: []
    },
]

// todo: calculate index % 2 === 0 only once

function Dot({even}: { even: boolean }) {

    const dotSize = 20;
    const dotSizeString = dotSize.toString() + 'px';
    const dotTranslateString = (dotSize / 2).toString() + 'px';

    return (
        <div style={{
            justifyContent: even ? 'start' : 'end',
            transform: even ? `translate(-${dotTranslateString})` : `translate(${dotTranslateString})`,
            // position: "relative",
            // left: "0"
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

function TimeLineItem({event, index}: { event: Event, index: number }) {

    const even = index % 2 === 0;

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
                    {/*TODO: put dates next to the dots on the opposite side and make responsive*/}
                    {/*TODO: remove the dots and the line on mobile, keep the transition effect*/}
                    <div
                        // style={{
                        //     position: 'absolute',
                        //     transform: even ? `translate(150%)` : `translate(-150%)`
                        // }}
                        className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-center lg:text-base text-gray-300`}>{event.date}</div>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-center lg:text-2xl text-gray-100`}>{event.role}</div>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-xl text-blue-500`}>{event.company}</div>
                    <div className={`text-center ${even ? ' 2xl:text-right' : '2xl:text-left'} text-base lg:text-base text-gray-400`}>{event.description}</div>
                    <div className={'flex flex-col 2xl:flex-row justify-between items-center w-full gap-2'}>
                        {
                            event.techstack.map((x, index) => (
                                <div key={index} className={'rounded-full text-gray-400 bg-gray-800 w-2/3 lg:w-1/2 text-center text-xs lg:text-sm lg:px-3'}>{x}</div>
                            ))
                        }
                    </div>
                </Reveal>
            </div>
        </>
    )
}

export function AnimatedTimeline() {

    const events = events2;
    const gridRows = 'grid-rows-' + events.length.toString();

    return (
        <div>
            <div className={'text-white my-10 md:my-20 text-2xl'}>My Journey So Far</div>
            <div className={'w-full h-max flex justify-center flex-col items-center relative'}>

                <div className={'hidden md:block top-0 bottom-0 border-1 border-blue-500 absolute left-1/2 -ml-px'}></div>
                <div className={`max-w-2/3 grid grid-cols-1 md:grid-cols-2 ${gridRows} py-10 md:py-30 gap-y-10`}>
                    {events.map((event, index) => <TimeLineItem event={event} index={index} key={index}/>)}
                </div>
            </div>
        </div>

    )
}