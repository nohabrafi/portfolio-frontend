import Reveal from "@/components/reveal/reveal.tsx";

type Event = {
    date: string,
    role: string,
    company: string,
    description: string,
    techstack: string[]
}


const events: Event[] = [
    {
        date: "2025",
        role: "Major Achievement",
        company: "Organization Name",
        description: "Description of the achievement.",
        techstack: ['Node.js', 'React', 'Postgresql', 'Linux']
    },
    {
        date: "2024",
        role: "Important Milestone",
        company: "Organization Name",
        description: "Details about the milestone.",
        techstack: ['Node.js', 'React', 'Postgresql', 'Linux']
    },
    {
        date: "2023",
        role: "Something Good",
        company: "Organization Name",
        description: "Details about the milestone.",
        techstack: ['Node.js', 'React', 'Postgresql', 'Linux']
    },
    {
        date: "2022",
        role: "Start of Everything",
        company: "Organization Name",
        description: "Details about the milestone.",
        techstack: ['Node.js', 'React', 'Postgresql', 'Linux']
    },
]

// todo: calculate index % 2 === 0 only once

function Dot({index}: { index: number }) {

    const even = index % 2 === 0;
    const dotSize = 20;
    const dotTranslate = dotSize / 2;

    return (
        <div style={{
            justifyContent: even ? 'start' : 'end',
            transform: even ? `translate(-${dotTranslate}px)` : `translate(${dotTranslate}px)`
        }}
             className={'w-full h-full flex items-center'}>
            <div className={`h-[${dotSize}px] w-[${dotSize}px] bg-blue-500 rounded-full`}></div>
        </div>
    )
}

function TimeLineItem({event, index}: { event: Event, index: number }) {

    const even = index % 2 === 0;

    return (
        <>
            <Dot index={index}/>
            <div style={{
                gridColumn: index % 2 === 0 ? '1' : '2',
                gridRow: index + 1
            }}>
                <Reveal className={`flex flex-col justify-center ${even ? 'items-end' : 'items-start'}  gap-4 mx-5 p-10 bg-gray-800/30 rounded-2xl border-1 border-gray-700`} key={index} delay={index * 80}>
                    <div className={'text-base text-gray-300'}>{event.date}</div>
                    <div className={'text-2xl text-gray-100'}>{event.role}</div>
                    <div className={'text-xl text-blue-500'}>{event.company}</div>
                    <div className={'text-base text-gray-400'}>{event.description}</div>
                    <div className={'flex flex-row justify-between w-full'}>
                        {
                            event.techstack.map(x => (
                                <div className={'rounded-full text-gray-400 bg-gray-800 text-sm px-3'}>{x}</div>
                            ))
                        }
                    </div>
                </Reveal>
            </div>
        </>
    )
}

export function AnimatedTimeline() {

    const gridRows = 'grid-rows-' + events.length.toString();

    return (
        <div className={' justify-self-center h-max'}>
            <div className={'h-[1900px] border-1 border-blue-500 absolute left-1/2 ml-[-1px]'}></div>
            <div className={`text-white grid grid-cols-2 ${gridRows} gap-y-30 py-30`}>
                {events.map((event, index) => <TimeLineItem event={event} index={index} key={index}/>)}
            </div>
        </div>
    )
}