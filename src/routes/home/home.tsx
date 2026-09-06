import {TerminalIntro} from "@/features/hero/terminal-intro/terminal-intro.tsx";
import {AnimatedTimeline} from "@/features/hero/animated-timeline/v4/animated-timeline.tsx";
import {Greeter} from "@/components/greeter/greeter.tsx";
import {Scrollpls} from "@/components/scrollpls/scrollpls.tsx";

export default function Home() {

    return (
        <>
            <div className={"flex flex-col gap-32 pt-40"}>
                <div className={" grid grid-rows gap-20"}>
                    <Greeter></Greeter>
                    <Scrollpls></Scrollpls>
                    <TerminalIntro></TerminalIntro>
                    <AnimatedTimeline></AnimatedTimeline>
                </div>
            </div>
        </>
    )
}