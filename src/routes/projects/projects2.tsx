import projects from "./projects.json";

type Project = {
    show: boolean,
    title: string,
    techStack: string[],
    date: string,
    company: string,
    description: string,
    image_src: string
}

const projectsLength = projects.filter(p => p.show).length;

function ProjectCard({p}: { p: Project }) {
    return (
        <div
            className={"h-125 overflow-hidden rounded-xl flex flex-col text-gray-200 border-1 border-gray-600 transition duration-300 ease-in-out hover:scale-101 hover:shadow-2xl shadow-indigo-500/50"}>
            <div className={"bg-gray-700 flex-1 flex justify-center items-center"}><img className={"h-55 object-cover"} alt={"project-image"} src={p.image_src}></img></div>
            <div className={"bg-gray-900 p-5 flex-1 flex flex-col gap-5 text-center"}>
                <div className={'text-xl font-bold h-12'}>{p.title}</div>
                {/* description cut with css and put 3 dots. ellipsis something */}
                <div className={'truncate text-sm'}>{p.description}</div>
                {p.techStack && <div className={'flex flex-col justify-between'}>
                    <div className={'grid grid-cols-3 py-2 gap-1 justify-center'}>
                        {Object.values(p.techStack).map((x) =>
                            <div className={'text-[10px] lg:text-sm flex justify-center content-center items-center text-center rounded-sm bg-gray-800 py-1 px-2'}>{x}</div>
                        )}
                    </div>
                </div>}
                <div className={"flex-1 flex flex-col justify-end items-start"}>
                    <a className={"transition duration-300 text-gray-200 hover:text-gray-400 cursor-pointer"}>Details →</a>
                </div>
            </div>
        </div>
    )
}

export default function Projects2() {

    return (
        <div className={"flex w-full flex-col justify-center items-center my-20"}>
            <div className={"text-left w-2/3 mb-10 flex flex-col gap-4"}>
                <div className={"text-gray-200 font-bold text-2xl"}>My Projects</div>
                <div className={"text-gray-400"}>Click for details</div>
            </div>
            <div className={"mx-5 max-w-6xl grid gap-8 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3"}>
                {(projects as Project[]).filter(p => p.show).map((p, i: number) => {
                    const last = projectsLength === i + 1;
                    return <ProjectCard key={i} p={p}/>
                })}
            </div>
        </div>
    )
}