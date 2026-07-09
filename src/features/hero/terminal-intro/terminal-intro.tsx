import {useState, useEffect, useRef} from 'react';
import {Button} from "@/components/ui/button";


const LINES = [
    {prompt: 'guest@portfolio:~$ ', text: 'whoami', output: 'backend-focused fullstack dev'},
    {prompt: 'guest@portfolio:~$ ', text: 'cat skills.txt', output: 'Node · PostgreSQL · React · Docker · nginx'},
    {prompt: 'guest@portfolio:~$ ', text: './deploy.sh --env=production', output: 'deployed to vps ✓'}
];
const defaultLine = {prompt: 'guest@portfolio:~$ ', text: '', output: ''};


export function TerminalIntro() {
    const [displayLines, setDisplayLines] = useState<any>([defaultLine]);
    const started = useRef(false);
    const containerRef = useRef(null);


    // todo: scroll into view vvvv
    // useEffect(() => {
    //     // trigger once, when scrolled into view
    //     const observer = new IntersectionObserver(([entry]) => {
    //         if (entry.isIntersecting && !started.current) {
    //             started.current = true;
    //             runSequence();
    //         }
    //     }, { threshold: 0.4 });
    //
    //     if (containerRef.current) observer.observe(containerRef.current);
    //     return () => observer.disconnect();
    // }, []);

    let typeInterval: any;
    let outputTimeout: any;
    let newLineTimeout: any;
    const animationSpeed = 0.5;

    function runSequence() {

        clearInterval(typeInterval);
        clearTimeout(outputTimeout);
        clearTimeout(newLineTimeout);
        let lineIdx = 0;
        setDisplayLines([defaultLine]);

        function typeNextLine() {

            if (lineIdx >= LINES.length) return;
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
        <div ref={containerRef} className="w-full h-full flex justify-center flex-col font-mono text-left text-2xl">
            <div className="h-full w-full p-10 flex flex-col gap-3">
                <div className="h-full mx-auto mt-10 w-full overflow-hidden rounded-xl border border-border/50 text-left shadow-lg bg-gray-800/80">
                    <div className="flex items-center gap-1.5 border-b border-zinc-800 px-4 py-2.5 bg-gray-800">
                        <div className="size-2.5 rounded-full bg-red-500/70"></div>
                        <div className="size-2.5 rounded-full bg-yellow-500/70"></div>
                        <div className="size-2.5 rounded-full bg-green-500/70"></div>
                        <span className="ml-2 font-mono text-[11px] text-zinc-500">Terminal</span>
                    </div>
                    <div className=" items-center p-4 sm:p-5 ">
                        {displayLines.map((line: any, i: any) => (
                            <div key={i}>
                                <div><span className={"text-blue-500"}>{line?.prompt}</span><span className={"text-gray-200"}>{line?.text}</span></div>
                                <div><span className={"text-gray-400"}>{line?.output}</span></div>
                            </div>
                        ))}
                    </div>
                </div>
                <Button onClick={runSequence}>Play</Button>
            </div>
        </div>
    );
}