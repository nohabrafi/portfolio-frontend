import Reveal from "@/components/reveal/reveal.tsx";
import { NavLink } from "react-router";
import { useTranslation, Trans } from 'react-i18next';

function Dot({ even }: { even: boolean }) {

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

function TimeLineItem({ event, index }: { event: string, index: number }) {

    const even = index % 2 === 0;
    const { t } = useTranslation();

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
                </Reveal>
            </div>
        </>
    )
}

const renderEvents = () => {
    const eventItems = []
    for (let i = 0; i < 3; i++) {
        eventItems.push(<TimeLineItem key={i} event={`home_page.journey.events.box${i + 1}`} index={i}/>)
    }
    return eventItems
}

export function AnimatedTimeline() {

    const { t } = useTranslation();

    return (
        <div>
            <div className={'text-white my-10 md:my-20 text-2xl'}>{t('home_page.journey.title')}</div>
            <div className={'w-full h-max flex justify-center flex-col items-center relative'}>
                <div className={'hidden md:block top-0 bottom-0 border-1 border-blue-500 absolute left-1/2 -ml-px'}></div>
                <div className={`max-w-2/3 grid grid-cols-1 md:grid-cols-2 grid-rows-3 py-10 md:py-30 gap-y-10`}>
                    {renderEvents()}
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