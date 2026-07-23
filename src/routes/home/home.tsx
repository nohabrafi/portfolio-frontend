import {TerminalIntro} from "@/features/hero/terminal-intro/terminal-intro.tsx";
// import {AnimatedTimeline} from "@/features/hero/animated-timeline/v1/animated-timeline.jsx";
// import {AnimatedTimeline} from "@/features/hero/animated-timeline/v2/animated-timeline.tsx";
//@ts-ignore
// import {AnimatedTimeline} from "@/features/hero/animated-timeline/v3/animated-timeline.jsx";
import {AnimatedTimeline} from "@/features/hero/animated-timeline/v4/animated-timeline.tsx";
// import {AnimatedTimeline} from "@/features/hero/animated-timeline/v5/animated-timeline.tsx";
import {GithubActivity} from "@/features/hero/github-activity/github-activity.tsx";
import {ProjectShowcase} from "@/features/projects/components/project-showcase/project-showcase.tsx";
import {HowThisSiteRuns} from "@/features/devops-dashboard/how-this-site-runs/how-this-site-runs.tsx";
import {ServerStatus} from "@/features/devops-dashboard/server-status/server-status.tsx";
import {VisitorCounter} from "@/features/devops-dashboard/visitor-counter/visitor-counter.tsx";
import {Greeter} from "@/components/greeter/greeter.tsx";
import {Scrollpls} from "@/components/scrollpls/scrollpls.tsx";

export default function Home() {

    return (
        <>
            <div className={"flex flex-col gap-32 pt-40"}>
                <div className={" grid grid-rows gap-80"}>
                    {/* the "wow, how'd they do that" bucket */}
                    {/*<Greeter></Greeter>*/}
                    {/*<Scrollpls></Scrollpls>*/}
                    {/*<TerminalIntro></TerminalIntro>*/}
                    {/*<AnimatedTimeline></AnimatedTimeline>*/}
                    <GithubActivity></GithubActivity>
                </div>
                {/*<div className={""}>*/}
                    {/* Projects */}
                    {/*<ProjectShowcase></ProjectShowcase>*/}
                {/*</div>*/}
                {/*<div className={""}>*/}
                    {/* Devops-flavored "meta" ideas */}
                    {/*<HowThisSiteRuns></HowThisSiteRuns>*/}
                    {/*<ServerStatus></ServerStatus>*/}
                    {/*<VisitorCounter></VisitorCounter>*/}
                {/*</div>*/}
            </div>
        </>
    )
}