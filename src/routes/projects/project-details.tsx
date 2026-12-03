import { NavLink, redirect } from "react-router";
import type { Route } from "./+types/project-details"
import projects from "./projects.json";
import { useTranslation } from 'react-i18next';
import { getImage } from "./get-images.ts";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
    const { projectId } = params;
    const project = projects.find(x => x.id === projectId);

    if (!project) {
        throw redirect('/projects');
    }

    return { project };
}

export default function ProjectDetails({ loaderData }: Route.ComponentProps) {

    const { t } = useTranslation();

    const { project } = loaderData;
    const projectId = project.id;
    const image_src = getImage(project.image_src);
    const transBase = 'projects_page.projects';

    return (
        <div className={"flex flex-col justify-center items-center mb-20"}>
            <div className={'p-10 max-w-6xl text-left'}>
                <div className={'w-full mb-10'}>
                    <NavLink to={`/projects`} className={"transition duration-300 text-gray-200 hover:text-gray-400 cursor-pointer"}>← Back to Projects</NavLink>
                </div>
                <div className={"text-gray-200 font-bold text-4xl mb-5"}>{t(`${transBase}.${projectId}.title`)}</div>
                <div className={"text-gray-300"}>{t(`${transBase}.${projectId}.short_description`)}</div>
                <div className={"flex justify-center items-center my-10 relative bg-neutral-900 rounded-xl overflow-hidden"}>
                    <img className={"w-full absolute z-0 object-cover scale-110 blur-2xl opacity-50"} alt={''} src={image_src}></img>
                    <img className={"max-h-150 object-contain z-1"} alt={""} src={image_src}></img>
                </div>
                <div className={'grid grid-cols-1 lg:grid-cols-4 gap-10'}>
                    <div className={'flex flex-col text-gray-200 gap-5'}>
                        <div>
                            <div className={'uppercase font-bold lg:text-xl'}>{t('projects_page.date')}</div>
                            <div className={''}>{t(`${transBase}.${projectId}.date`)}</div>
                        </div>
                        <div>
                            <div className={'uppercase lg:text-xl font-bold'}>{t('projects_page.technologies')}</div>
                            <div className={'grid grid-cols-3 py-2 gap-1 justify-center'}>
                                {Object.values(project.techStack).map((x, i: number) =>
                                    <div key={i} className={'lg:text-sm flex justify-center content-center items-center text-center rounded-sm bg-gray-800 py-1 px-2'}>{x}</div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className={"text-gray-300 col-span-3 flex flex-col gap-6"}>
                        <div className={"font-bold text-xl lg:text-3xl"}>{t('projects_page.about')}</div>
                        <div className={"lg:text-lg"}>{t(`${transBase}.${projectId}.description`)}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}