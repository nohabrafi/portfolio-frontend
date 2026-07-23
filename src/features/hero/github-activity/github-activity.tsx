import {useQuery} from "@tanstack/react-query";
import {GitCommitIcon} from "lucide-react";
import {useState} from 'react';


async function getCommits() {
    // const url = 'https://api.rafiscodeforge.dev/commits';
    const url = 'http://localhost:3002/commits';

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
}


function CommitSkeleton() {
    return (
        <div className="rounded-lg border border-border/50 overflow-hidden">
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

function groupCommitsByDate(data: any) {
    const groups = data.reduce((accumulator: any, commit: any) => {
        const date = commit.date.split('T')[0];
        if (!accumulator[date]) {
            accumulator[date] = [];
        }
        accumulator[date].push(commit);
        return accumulator;
    }, {});

    const groupArrays = Object.keys(groups).map((date) => {
        return {
            date,
            commits: groups[date]
        };
    });

    return groupArrays;
}


export function GithubActivity() {

    let groupedCommits: any[] = [];

    const {isPending, isError, data, error} = useQuery({
        queryKey: ['getCommits'],
        queryFn: getCommits
    });

    if (data) {
        groupedCommits = groupCommitsByDate(data?.portfolio);
        console.log(groupedCommits)
    }


    return (
        <div className={"w-full h-full flex flex-col content-center items-center justify-center mb-50"}>
            <div className={'w-[1000px]  bg-[#212830]'}>
                <div>
                    <div className={''}>
                        {groupedCommits.map((commitDate: any) => (
                            <div>
                                <div className={'text-[#8f969f] flex flex-row justify-start items-center gap-3 p-2  text-xl'}>
                                    <GitCommitIcon size={25} color={'#6a7282'}/>
                                    <div>Commits on {commitDate.date}</div>
                                </div>

                                <div className={'flex flex-row'}>
                                    <div className={'w-5 border-r-2 border-gray-500'}></div>
                                    <div className={'m-5'}>{commitDate.commits.map((commit: any, index: number) => (
                                        <div className={`text-[#d1d7e0] h-12 border-1 border-gray-500 ${index === 0 ? 'rounded-t-sm' : ''} ${index === commitDate.commits.length - 1 ? 'rounded-b-sm' : ''}`}>
                                            {commit.message}
                                        </div>
                                    ))}
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>

                    {isPending && <CommitSkeleton></CommitSkeleton>}
                </div>
            </div>
        </div>
    )
}