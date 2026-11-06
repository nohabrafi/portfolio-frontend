import * as React from 'react';
import {NavLink} from 'react-router';
import {generateColor} from "@/lib/color-generator";
import TechOrbit3D from "@/features/3dorbit/TechOrbit3D.jsx";
import Title from "@/components/title/Title.tsx";
import {useTranslation, Trans} from 'react-i18next';
import map_icon from "@/assets/map-icon.svg";
import home_icon from "@/assets/home-icon.svg";
import calendar_icon from "@/assets/calendar-icon.svg";
import work_icon from "@/assets/work-icon.svg";
import school_icon from "@/assets/school-icon.svg";

const competency_levels = {
    1: "Beginner",
    2: "Intermediate",
    3: "Proficient",
    4: "Advanced",
    5: "Expert"
}

const iconBaseUrl = "../../src/assets/tech_icons";

const TECHNOLOGIES = [
    {src: `${iconBaseUrl}/typescript.svg`, label: "TypeScript", level: 5},
    {src: `${iconBaseUrl}/javascript.svg`, label: "Javascript", level: 5},
    {src: `${iconBaseUrl}/nodejs.svg`, label: "Node.js", level: 5},
    {src: `${iconBaseUrl}/angular.svg`, label: "Angular", level: 1},
    {src: `${iconBaseUrl}/css3.svg`, label: "CSS", level: 3},
    {src: `${iconBaseUrl}/docker.svg`, label: "Docker", level: 1},
    {src: `${iconBaseUrl}/express.svg`, label: "Express.JS", level: 5},
    {src: `${iconBaseUrl}/git.svg`, label: "Git", level: 4},
    {src: `${iconBaseUrl}/graphql.svg`, label: "GraphQL", level: 3},
    {src: `${iconBaseUrl}/kubernetes.svg`, label: "Kubernetes", level: 1},
    {src: `${iconBaseUrl}/postgressql.svg`, label: "PostgreSQL", level: 3},
    {src: `${iconBaseUrl}/python.svg`, label: "Python", level: 2},
    {src: `${iconBaseUrl}/tailwind.svg`, label: "Tailwind", level: 4},
].sort((a, b): any => b.level - a.level);

const SETUP = [
    {src: `${iconBaseUrl}/endeavouros.svg`, label: "Linux"},
    {src: `${iconBaseUrl}/webstorm.svg`, label: "Webstorm"},
    {src: `${iconBaseUrl}/datagrip.svg`, label: "Datagrip"},
    {src: `${iconBaseUrl}/vscode.svg`, label: "VS Code"},
    {src: `${iconBaseUrl}/postman.svg`, label: "Postman"},
    {src: `${iconBaseUrl}/github.svg`, label: "Github"},
    {src: `${iconBaseUrl}/signal-app-icon.svg`, label: "Signal"},
    {src: `${iconBaseUrl}/claude-color.svg`, label: "Claude"},
    {src: `${iconBaseUrl}/bash.svg`, label: "zsh"},
    {src: `${iconBaseUrl}/chrome-devtools.svg`, label: "Chrome DevTools"},
    {src: `${iconBaseUrl}/firefox.svg`, label: "Firefox"}
];

export default function Resume() {

    const {t} = useTranslation();
    const transBaseTop = 'resume_page.section_top';
    const transBaseCv = 'resume_page.section_cv';

    return (
        <div className={"w-full lg:w-1/2 p-5 flex flex-col justify-center items-center gap-10 mx-2 2xl:mx-30"}>
            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={t(`${transBaseTop}.title1`)} sub={t(`${transBaseTop}.subtitle1`)}/>
                <div className={"w-full h-150 flex flex-col justify-center items-center"}>
                    <TechOrbit3D/>
                </div>
            </div>

            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={t(`${transBaseTop}.title2`)} sub={t(`${transBaseTop}.subtitle2`)}/>
                <div className={'w-full flex flex-col justify-center items-center'}>
                    <div className={'w-full flex flex-col lg:p-5 gap-6'}>
                        {TECHNOLOGIES.map((tech, i): any => {

                            // this is nice, but gray just looks better here
                            // const colors = generateColor("#9a39ff", "#3178ff", 5);

                            return (
                                <div key={i} className={'w-full flex flex-col lg:flex-row gap-4'}>
                                    <div className={'lg:w-30 flex flex-col justify-center items-center gap-1'}>
                                        <div className={''}><img className={'h-12'} alt={''} src={tech.src}></img> {}</div>
                                        <div className={'text-gray-200 hidden lg:block'}>{tech.label}</div>
                                        {/*@ts-ignore*/}
                                        <div className={'text-gray-200 lg:hidden'}>{tech.label} - <span className={'font-bold'}>{t(`${transBaseTop}.level.${tech.level}`)}</span></div>
                                    </div>
                                    <div className={"lg:flex-1 grid grid-cols-5 justify-items-center content-center gap-2"}>
                                        {Array.from({length: 5}, (_, i2) => {

                                            if (i2 < tech.level) {
                                                return <div style={{
                                                    backgroundColor: "#a9a9a9",
                                                    animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                                                    animationDelay: `${400 * (i2)}ms`
                                                }} key={i2} className={'w-full h-2'}/>
                                            } else {
                                                return <div
                                                    style={{
                                                        animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                                                        animationDelay: `${400 * (i2)}ms`
                                                    }} key={i2} className={'w-full h-2 border-1 border-gray-500'}/>
                                            }
                                        })}
                                    </div>
                                    <div className={'hidden lg:w-32 lg:flex justify-center items-center text-gray-200 font-bold  text-center'}>
                                        {/*@ts-ignore*/}
                                        {t(`${transBaseTop}.level.${tech.level}`)}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={t(`${transBaseTop}.title3`)} sub={t(`${transBaseTop}.subtitle3`)}/>
                <div className={"w-full grid grid-cols-3 lg:grid-cols-5 gap-5 justify-items-center"}>
                    {SETUP.map((x): any =>
                        <div className={'w-30 flex flex-col justify-center items-center'}>
                            <div className={''}><img className={'h-10 lg:h-15'} alt={''} src={x.src}></img> {}</div>
                            <div className={'text-gray-200'}>{x.label}</div>
                        </div>
                    )}
                </div>
            </div>

            <div className={'w-full flex flex-col justify-center items-center gap-10'}>
                <Title text={t(`${transBaseTop}.title4`)} sub={t(`${transBaseTop}.subtitle4`)}/>
                <div className={"p-5 grid grid-cols-1 content-center items-center text-center gap-25 mb-30"}>
                    <div className={'text-left flex flex-col gap-5'}>
                        <div className={"text-gray-200 text-2xl border-b-1 border-gray-400"}>{t(`${transBaseCv}.education.title`)}</div>
                        <div className={"flex flex-col gap-20"}>
                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={calendar_icon} alt={""}></img></div>
                                    <div className={""}>{t(`${transBaseCv}.education.1.date`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={map_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.education.1.country`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={school_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.education.1.location`)}</div>
                                </div>
                                <div className={`text-gray-200 mt-5 text-lg`}>{t(`${transBaseCv}.education.1.description`)}</div>
                            </div>

                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={calendar_icon} alt={""}></img></div>
                                    <div className={""}>{t(`${transBaseCv}.education.2.date`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={map_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.education.2.country`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={school_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.education.2.location`)}</div>
                                </div>
                                <div className={` text-gray-200 mt-5 text-lg`}>{t(`${transBaseCv}.education.2.description`)}</div>
                            </div>

                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={calendar_icon} alt={""}></img></div>
                                    <div className={""}>{t(`${transBaseCv}.education.3.date`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={map_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.education.3.country`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={home_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.education.3.location`)}</div>
                                </div>
                                <div className={` text-gray-200 mt-5 text-lg`}>{t(`${transBaseCv}.education.3.description`)}</div>
                            </div>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5'}>
                        <div className={"text-gray-200 text-2xl border-b-1 border-gray-400"}>{t(`${transBaseCv}.work.title`)}</div>
                        <div className={"flex flex-col gap-20"}>
                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={calendar_icon} alt={""}></img></div>
                                    <div className={""}>{t(`${transBaseCv}.work.0.date`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={map_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.work.0.country`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={work_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.work.0.location`)}</div>
                                </div>
                                <div className={`text-gray-200 mt-5 text-lg`}>
                                    <Trans i18nKey={`${transBaseCv}.work.0.description`}>
                                        <NavLink className={"text-indigo-500"} to={'/projects'}/>
                                    </Trans>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5'}>
                        <div className={"text-gray-200 text-2xl border-b-1 border-gray-400"}>{t(`${transBaseCv}.story_continues.title`)}</div>
                        <div className={"flex flex-col gap-20"}>
                            <div className={'flex flex-col gap-2 text-gray-300'}>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={calendar_icon} alt={""}></img></div>
                                    <div className={""}>{t(`${transBaseCv}.story_continues.date`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={map_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.story_continues.country`)}</div>
                                </div>
                                <div className={`flex flex-row justify-start content-center items-center gap-2`}>
                                    <div className={'w-10 flex justify-center'}><img className={"h-6"} src={home_icon} alt={""}></img></div>
                                    <div className={``}>{t(`${transBaseCv}.story_continues.location`)}</div>
                                </div>
                                <div className={`text-gray-200 mt-5 text-lg`}>
                                    <Trans i18nKey={`${transBaseCv}.story_continues.description`}>
                                        <NavLink
                                            className={"text-indigo-500"} to={'/projects'}/>
                                    </Trans>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5 text-gray-200'}>
                        <div className={"text-2xl border-b-1 border-gray-400"}>{t(`${transBaseCv}.skills.title`)}</div>
                        <div className={`text-lg`}>
                            <p>&middot; {t(`${transBaseCv}.skills.teamwork`)}</p>
                            <p>&middot; {t(`${transBaseCv}.skills.learn`)}</p>
                            <p>&middot; {t(`${transBaseCv}.skills.quality`)}</p>
                            <p>&middot; {t(`${transBaseCv}.skills.adaptability`)}</p>
                            <p>&middot; {t(`${transBaseCv}.skills.creativity`)}</p>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5 text-gray-200'}>
                        <div className={"text-2xl border-b-1 border-gray-400"}>{t(`${transBaseCv}.languages.title`)}</div>
                        <div className={`text-lg`}>
                            <p>&middot; {t(`${transBaseCv}.languages.german`)}</p>
                            <p>&middot; {t(`${transBaseCv}.languages.english`)}</p>
                            <p>&middot; {t(`${transBaseCv}.languages.hungarian`)}</p>
                        </div>
                    </div>

                    <div className={'text-left flex flex-col gap-5 text-gray-200'}>
                        <div className={"text-2xl border-b-1 border-gray-400"}>{t(`${transBaseCv}.hobbies.title`)}</div>
                        <div className={'text-lg'}>
                            {t(`${transBaseCv}.hobbies.description`)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}