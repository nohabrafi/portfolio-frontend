import projects from "./projects.json";
import {Outlet, NavLink} from "react-router";
import Title from "@/components/title/Title.tsx";
import {GithubActivity} from "@/features/hero/github-activity/github-activity.tsx";
import {useTranslation} from 'react-i18next';

type Project = {
    show: boolean,
    wip: boolean
    title: string,
    techStack: string[],
    date: string,
    company: string,
    description: string,
    short_description: string,
    image_src: string,
    id: string
}

const projectsLength = projects.filter(p => p.show).length;

function formatTechStack(array: any) {
    if (array.length <= 5) {
        return {techToShow: array}
    }
    return {
        techToShow: array.slice(0, 5),
        techRest: array.length - 5
    }
}

const imageUrls = import.meta.glob('/src/assets/my_projects/**/*.{png,jpg}', {
    eager: true,
    query: '?url',
    import: 'default',
}) as Record<string, string>;

const getImage = (path: string) => imageUrls['/src/assets' + path];

function ProjectCard({p, index}: { p: Project, index: number }) {

    const {techToShow, techRest} = formatTechStack(p.techStack);
    const {t} = useTranslation();

    const transBase = 'projects_page.projects';

    const image_src = getImage(p.image_src);

    return (
        <div
            className={"h-125 overflow-hidden rounded-xl flex flex-col text-gray-200 border-1 border-gray-600 transition duration-300 ease-in-out hover:scale-101 hover:shadow-2xl shadow-indigo-500/50"}>
            <div className={"bg-neutral-900 flex-1 flex justify-center items-center"}>
                {/*<img className={"h-55 object-cover"} alt={"project-image"} src={p.image_src}></img>*/}
                <div className={"flex justify-center items-center relative bg-neutral-900"}>
                    <img className={"w-full absolute z-0 object-cover scale-110 blur-2xl opacity-50"} alt={''} src={image_src}></img>
                    <img className={"h-50 object-cover z-1"} alt={""} src={image_src}></img>
                </div>
            </div>
            <div className={"bg-gray-900 p-5 flex-1 flex flex-col gap-5 text-center"}>
                <div className={'text-xl font-bold h-12'}>{t(`${transBase}.${index}.title`)}</div>
                <div className={'truncate text-sm'}>{t(`${transBase}.${index}.short_description`)}</div>
                <div className={'flex flex-col justify-between'}>
                    <div className={'grid grid-cols-3 py-2 gap-1 justify-center'}>
                        {Object.values(techToShow).map((x: any) =>
                            <div className={'text-[10px] lg:text-sm flex justify-center content-center items-center text-center rounded-sm bg-gray-800 py-1 px-2'}>{x}</div>
                        )}
                        {techRest && <div className={'text-[10px] lg:text-sm flex justify-center content-center items-center text-center rounded-sm bg-gray-800 py-1 px-2'}>+{techRest}</div>}
                    </div>
                </div>
                <div className={"flex-1 flex flex-col justify-end items-start"}>
                    <NavLink to={`/projects/${p.id}`} className={"transition duration-300 text-gray-200 hover:text-gray-400 cursor-pointer"}>{t('projects_page.details')} →</NavLink>
                </div>
            </div>
        </div>
    )
}

function ProjectMoreToCome() {

    const {t} = useTranslation();

    return (
        <div
            className={"h-125 overflow-hidden rounded-xl flex flex-col text-gray-200 border-1 border-gray-600 transition duration-300 ease-in-out hover:scale-101 hover:shadow-2xl shadow-indigo-500/50"}>
            <div className={'flex justify-center items-center bg-gray-900/60 text-gray-200 text-xl font-bold h-full'}>
                {t('projects_page.more_to_come')}
            </div>
        </div>
    )
}

export default function Projects2() {

    const {t} = useTranslation();

    return (
        <div className={"flex w-full flex-col justify-center items-center gap-30"}>
            <div className={"flex flex-col justify-center items-center w-full lg:w-2/3 p-5 gap-10"}>
                <div className={"w-full flex flex-col justify-center items-center"}>
                    <Title text={t('projects_page.title1')} sub={t('projects_page.subtitle1')}/>
                    <div className={"mt-20 mx-5 max-w-6xl grid gap-8 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3"}>
                        {(projects as Project[]).filter(p => p.show && !p.wip).map((p, i: number) => {
                            const last = projectsLength === i + 1;
                            return <ProjectCard key={i} index={i} p={p}/>
                        })}
                        <ProjectMoreToCome/>
                    </div>
                </div>

                {/*<div className={"w-full flex flex-col justify-center items-center"}>*/}
                {/*    <Title text={"Work in Progress"} sub={"Not done yet, but getting there."}/>*/}
                {/*    <div className={"mt-20 mx-5 max-w-6xl grid gap-8 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3"}>*/}
                {/*        {(projects as Project[]).filter(p => p.show && p.wip).map((p, i: number) => {*/}
                {/*            const last = projectsLength === i + 1;*/}
                {/*            return <ProjectCard key={i} p={p}/>*/}
                {/*        })}*/}
                {/*    </div>*/}
                {/*</div>*/}

                <div className={"w-full flex flex-col justify-center items-center"}>
                    <Title text={t('projects_page.title2')} sub={t('projects_page.subtitle2')}/>
                    <div className={"m-20 w-full"}>
                        <GithubActivity></GithubActivity>
                    </div>
                </div>
            </div>
            <Outlet/>
        </div>
    )
}