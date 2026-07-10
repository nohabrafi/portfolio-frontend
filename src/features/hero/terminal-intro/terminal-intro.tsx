import {useState, useEffect, useRef} from 'react';
import {Button} from "@/components/ui/button";


const LINES = [
    {prompt: 'guest@portfolio:~$ ', text: 'whoami', output: 'backend-focused fullstack dev'},
    {prompt: 'guest@portfolio:~$ ', text: 'cat skills.txt', output: 'Node · PostgreSQL · React · Docker · nginx'},
    {prompt: 'guest@portfolio:~$ ', text: 'git log --oneline -3', output: 'a3f9c1 fix race condition in job queue'},
    {prompt: 'guest@portfolio:~$ ', text: 'cat coffee_consumed.log | wc -l', output: 'too many to count'},
    {prompt: 'guest@portfolio:~$ ', text: 'echo $CURRENT_STATUS', output: 'available for hire'},
    {prompt: 'guest@portfolio:~$ ', text: 'cat contact.txt', output: 'reach me at rafael.molnar@protonmail.com or scroll ↓↓↓'}
];
const defaultLine = {prompt: 'guest@portfolio:~$ ', text: '', output: ''};


export function TerminalIntro() {
    const [displayLines, setDisplayLines] = useState<any>([defaultLine]);
    const [animationFinished, setAnimationFinished] =useState<boolean>(false);
    const started = useRef(false);
    const containerRef = useRef(null);


    // todo: scroll into view vvvv
    useEffect(() => {
        // trigger once, when scrolled into view
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !started.current) {
                started.current = true;
                setTimeout(runSequence, 1500);
            }
        }, { threshold: 0.4 });

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    let typeInterval: any;
    let outputTimeout: any;
    let newLineTimeout: any;
    const animationSpeed = 1;

    function runSequence() {

        clearInterval(typeInterval);
        clearTimeout(outputTimeout);
        clearTimeout(newLineTimeout);
        let lineIdx = 0;
        setDisplayLines([defaultLine]);

        function typeNextLine() {

            if (lineIdx >= LINES.length){
                setAnimationFinished(true);
                return;
            }
            const line = LINES[lineIdx];
            let charIdx = 0;

            typeInterval = setInterval(() => {
                charIdx++;

                setDisplayLines((prev: any) => {
                    const copy = [...prev];
                    // @ts-ignore
                    copy[lineIdx] = {...line, output: "", text: line.text.slice(0, charIdx)};
                    return copy;
                });

                // @ts-ignore
                if (charIdx >= line?.text.length) {
                    outputTimeout = setTimeout(() => {
                        setDisplayLines((prev: any) => {
                            const copy = [...prev];
                            // @ts-ignore
                            copy[lineIdx] = {...line};
                            copy[lineIdx + 1] = defaultLine
                            return copy;
                        });
                    }, 500 * animationSpeed);

                    clearInterval(typeInterval);

                    newLineTimeout = setTimeout(() => {
                        lineIdx++;
                        typeNextLine();
                    }, 2000 * animationSpeed);
                }


            }, 100 * animationSpeed);
        }

        typeNextLine();
    }

    return (
        <div ref={containerRef} className="w-full h-1/3 flex justify-center items-center flex-col font-mono text-left text-xl">
            <div className="w-5/6 h-full pt-10">
                <div className="h-full w-full overflow-hidden rounded-xl border border-border/50 text-left shadow-lg bg-gray-900/70">
                    <div className="h-15 grid grid-cols-3 border-b border-zinc-800 px-4 py-2.5 bg-gray-800/50 ">
                        <div className={"flex flex-row gap-2 items-center"}>
                            <div className="size-4 rounded-full bg-red-500"></div>
                            <div className="size-4 rounded-full bg-yellow-500"></div>
                            <div className="size-4 rounded-full bg-green-500"></div>
                        </div>
                        <div className={"flex items-center justify-center text-center"}>
                            <span className="ml-2 font-mono text-[1.2rem] text-zinc-200">Terminal</span>
                        </div>
                        <div className={"flex items-center justify-end"}>
                            {animationFinished && <Button className={"border-border/50 bg-transparent hover:bg-border/50"} onClick={runSequence}>Replay Animation</Button>}
                        </div>
                    </div>
                    <div className="p-2">
                        {displayLines.map((line: any, i: any) => (
                            <div key={i}>
                                <div>
                                    <span className={"text-blue-500"}>{line?.prompt.slice(0, 5)}</span>
                                    <span className={"text-gray-200"}>{line?.prompt.slice(5, 6)}</span>
                                    <span className={"text-green-500"}>{line?.prompt.slice(6, -3)}</span>
                                    <span className={"text-gray-200"}>{line?.prompt.slice(-3)}</span>
                                    <span className={"text-gray-200"}>{line?.text}</span>
                                </div>
                                <div><span className={"text-gray-400"}>{line?.output}</span></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}