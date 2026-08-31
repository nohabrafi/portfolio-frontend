import projects from "./projects.json";
import example_image from "../../../public/my_projects/example.jpeg";

type Project = {
    show: boolean,
    title: string,
    techStack: string[],
    date: string,
    company: string,
    description: string,
    image_src: string
}

// todo: make a global Card component and use it everywhere to make looks consistent

const projectsLength = projects.filter(p => p.show).length;


function ProjectCard({p, last}: { p: Project, last: boolean }) {
    return (
        <div className={`flex flex-col justify-center items-center border-1 border-gray-500 p-8 lg:p-20 rounded-lg bg-gray-800/60`}>
            <div className={'flex items-center justify-center'}>{p.image_src && <img className={'h-150 object-scale-down'} src={p.image_src} alt={"project-image"}></img>}</div>
            <div className={'text-lg lg:text-2xl text-gray-200 p-6'}>{p.title}</div>
            <div className={'lg:w-2/3 text-sm lg:text-lg text-left text-gray-400 mb-10 pb-2'}>
                {p.date && <div className={'flex flex-row justify-between'}>
                    <div>Date:</div>
                    <div>{p.date}</div>
                </div>}
                {p.company && <div className={'flex flex-row justify-between'}>
                    <div>Company:</div>
                    <div>{p.company}</div>
                </div>}
                {p.techStack && <div className={'flex flex-col justify-between'}>
                    <div>Technologies used:</div>
                    <div className={'flex flex-row py-2 gap-1 justify-center'}>
                        {Object.values(p.techStack).map((x) =>
                            <div className={'text-[10px] lg:text-sm flex justify-center content-center items-center text-center rounded-full bg-gray-800 py-1 px-2'}>{x}</div>
                        )}
                    </div>
                </div>}
            </div>
            <div className={'text-sm lg:text-lg text-left text-gray-300 '}>{p.description}</div>
        </div>
    )
}


export default function Projects() {
    return (
        <div className={'flex flex-col justify-center items-center 2xl:mx-50 xl:mx-50 lg:mx-40 mx-5 my-20'}>
            <div className={'text-center text-gray-200 text-2xl font-mono m-5 border-b-2 border-gray-500'}>Projects I worked on</div>
            <div className={'lg:mx-10 flex flex-col justify-center gap-20 content-center items-center'}>
                {(projects as Project[]).filter(p => p.show).map((p, i: number) => {
                    const last = projectsLength === i + 1;
                    return <ProjectCard key={i} p={p} last={last}/>
                })}
            </div>
        </div>
    )
}