import {TerminalIntro} from "@/features/hero/terminal-intro/terminal-intro.tsx";
// import {AnimatedTimeline} from "@/features/hero/animated-timeline/v1/animated-timeline.tsx";
import {AnimatedTimeline} from "@/features/hero/animated-timeline/v2/animated-timeline.tsx";
import {GithubActivity} from "@/features/hero/github-activity/github-activity.tsx";
import {ProjectShowcase} from "@/features/projects/components/project-showcase/project-showcase.tsx";
import {HowThisSiteRuns} from "@/features/devops-dashboard/how-this-site-runs/how-this-site-runs.tsx";
import {ServerStatus} from "@/features/devops-dashboard/server-status/server-status.tsx";
import {VisitorCounter} from "@/features/devops-dashboard/visitor-counter/visitor-counter.tsx";

export default function HomePage() {

    return (
        <>
            <div className={"flex flex-col gap-32"}>
                <div className={"flex flex-col h-[3000px] border-2 border-red-500"}>
                    {/* the "wow, how'd they do that" bucket */}
                    <TerminalIntro></TerminalIntro>
                    <AnimatedTimeline></AnimatedTimeline>
                    <GithubActivity></GithubActivity>
                </div>
                <div className={"border-2 border-red-500"}>
                    {/* Projects */}
                    <ProjectShowcase></ProjectShowcase>
                </div>
                <div className={"border-2 border-red-500"}>
                    {/* Devops-flavored "meta" ideas */}
                    <HowThisSiteRuns></HowThisSiteRuns>
                    <ServerStatus></ServerStatus>
                    <VisitorCounter></VisitorCounter>
                </div>
            </div>
        </>
    )
}