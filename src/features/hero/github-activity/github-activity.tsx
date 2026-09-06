import {useQuery} from "@tanstack/react-query";
import {GitCommitIcon} from "lucide-react";
import avatar from '@/assets/GitHub_Invertocat_White.png';
import {format, formatDistanceToNow} from 'date-fns';
import {useTranslation} from 'react-i18next';

async function getCommits() {
    const response = await fetch(import.meta.env.VITE_API_URL);

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
}


function CommitSkeleton() {
    return (
        <div className="w-90 md:w-4/5 2xl:w-full rounded-lg border border-border/50 overflow-hidden">
            {[...Array(5)].map((_, i) => (
                <div
                    key={i}
                    className={`flex items-center gap-3 px-4 py-3
            ${i !== 4 ? 'border-b border-border/50' : ''}`}
                >
                    <div className="w-6 h-6 rounded-full bg-muted animate-pulse shrink-0"/>
                    <div className="flex-1 h-4 bg-muted animate-pulse rounded"/>
                    <div className="w-24 h-4 bg-muted animate-pulse rounded"/>
                </div>
            ))}
        </div>
    );
}

function CommitHistory({data, title}: { data: any, title: string }) {
    return (
        <div className={'flex flex-col h-200 w-90 md:w-4/5 2xl:w-full  bg-[#212830] rounded-xl overflow-hidden border-1 border-gray-600 transition duration-300 ease-in-out hover:scale-101 hover:shadow-2xl shadow-indigo-500/50 p-5 md:p-10 mb-10'}>
            <div className={'text-gray-200 text-left text-2xl mb-5 border-b-1 border-gray-600'}>{title}</div>
            <div className={'h-full w-full overflow-auto scrollbar-thin'}>
                <div className={''}>
                    {data.map((commitDate: any, i: number) => (
                        <div key={i}>
                            <div className={'text-[#8f969f] flex flex-row justify-start items-center gap-3 p-2'}>
                                <GitCommitIcon size={25} color={'#6a7282'}/>
                                <div className={'text-sm xl:text-md'}>Commits on {format(commitDate.date, 'LLL d, y')}</div>
                            </div>

                            <div className={'flex flex-row'}>
                                <div className={'hidden lg:block w-5 border-r-2 border-gray-500'}></div>
                                <div className={'m-5 grow grid grid-cols-1 gap-px'}>
                                    {commitDate.commits.map((commit: any, i: number) => (
                                        <div key={i}
                                             className={`hover:bg-gray-700/80 flex flex-row p-3  justify-between text-[#d1d7e0] h-25 outline-1 outline-gray-500 ${i === 0 ? 'rounded-t-sm' : ''} ${i === commitDate.commits.length - 1 ? 'rounded-b-sm' : ''}`}>
                                            <div className={'flex flex-col justify-between'}>
                                                <div className={'flex justify-start text-sm lg:text-md text-left'}>{commit.message}</div>
                                                <div className={'flex flex-row text-xs lg:text-sm gap-3'}>
                                                    <div className={'rounded-full overflow-hidden h-6 w-6'}><img alt={''} src={commit?.avatarUrl ?? avatar}/></div>
                                                    <div
                                                        className={'flex justify-center items-center text-left text-gray-500'}>{commit.username ?? commit.author} commited {formatDistanceToNow(commit.date, {addSuffix: true})}</div>
                                                </div>
                                            </div>
                                            <div className={'flex justify-center content-center items-center text-xs lg:text-sm text-center'}>{commit.sha}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function groupCommitsByDate(data: any) {
    if (!data) return null;
    const groups = data.reduce((accumulator: any, commit: any) => {
        const date = commit.date.split('T')[0];
        if (!accumulator[date]) {
            accumulator[date] = [];
        }
        accumulator[date].push(commit);
        return accumulator;
    }, {});

    const groupArrays = Object.keys(groups).map((date) => {

        // const sortedCommits = groups[date].sort((a: any, b: any) => {
        //     return new Date(b.date - a.date);
        // });

        return {
            date,
            commits: groups[date]
        };
    });

    return groupArrays;
}


export function GithubActivity() {

    const {t} = useTranslation();

    let groupedCommitsBackend: any[] | null = null;
    let groupedCommitsFrontend: any[] | null = null;

    const {isPending, isError, data, error} = useQuery({
        queryKey: ['getCommits'],
        queryFn: getCommits
    });

    if (data && data?.length !== 0 && !error) {
        groupedCommitsBackend = groupCommitsByDate(data?.rafi_backend);
        groupedCommitsFrontend = groupCommitsByDate(data?.portfolio);
    }

    return (
        <div className={"w-full h-full flex flex-col content-center items-center justify-center mb-50"}>
            {
                !isError &&
                <>
                    {/*{(groupedCommitsFrontend && groupedCommitsBackend) && <div className={'text-gray-200 font-mono text-xl lg:text-4xl mb-10'}>Commit history of this project</div>}*/}
                    {(isPending || import.meta.env.VITE_NODE_ENV === "development") && <CommitSkeleton></CommitSkeleton>}
                    {groupedCommitsFrontend && <CommitHistory data={groupedCommitsFrontend} title={t('projects_page.github_component.frontend')}/>}
                    {groupedCommitsBackend && <CommitHistory data={groupedCommitsBackend} title={t('projects_page.github_component.backend')}/>}
                </>
            }
        </div>
    )
}