import {useState, useEffect, useRef} from 'react';
import {Button} from "@/components/ui/button";


const LINES = [
    {prompt: 'guest@portfolio:~$ ', text: 'whoami', output: 'rafi · fullstack dev · I also run the servers I deploy to'},
    {prompt: 'guest@portfolio:~$ ', text: 'echo $STACK', output: 'React · TypeScript · Node.Js · PostgreSQL · Docker · Linux'},
    {prompt: 'guest@portfolio:~$ ', text: 'grep -h "shipped" ~/work/fintech/*', output: 'on-chain swap app · asset price service · OAuth for 4 platforms'},
    {prompt: 'guest@portfolio:~$ ', text: 'ls ~/projects', output: 'webhook-tunnel/  vendure-shop/  agent-sandbox/  portfolio/'},
    {prompt: 'guest@portfolio:~$ ', text: 'git log --oneline -1', output: '7c2e4b1 feat: barion payment plugin for vendure (wip)'},
    {prompt: 'guest@portfolio:~$ ', text: 'docker ps -a', output: 'portfolio-web  portfolio-api  postgres-db  vendure-shop  claude-code'},
    {prompt: 'guest@portfolio:~$ ', text: 'locale -a', output: 'hu_HU  de_AT  en_US'},
    {prompt: 'guest@portfolio:~$ ', text: 'cat contact.txt', output: 'open to backend / fullstack roles → rafael.molnar@protonmail.com'},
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
        <div ref={containerRef} className="h-[600px] lg:h-[700px] flex justify-center items-center flex-col font-mono text-left lg:text-xl text-xs pt-10 pb-10">
            <div className={"px-10 2xl:px-0 w-full 2xl:w-1/2 h-full"}>
                <div className="h-full w-full overflow-hidden rounded-xl border border-border/50 text-left shadow-lg bg-gray-900/70">
                    <div className="h-13 lg:h-15 grid grid-cols-3 border-b border-zinc-800 px-4 py-2.5 bg-gray-800/50 ">
                        <div className={"flex flex-row gap-2 items-center"}>
                            <div className="size-3 lg:size-4 rounded-full bg-red-500"></div>
                            <div className="size-3 lg:size-4 rounded-full bg-yellow-500"></div>
                            <div className="size-3 lg:size-4 rounded-full bg-green-500"></div>
                        </div>
                        <div className={"flex items-center justify-center text-center"}>
                            <span className=" font-mono text-sm lg:text-lg text-zinc-200">Terminal</span>
                        </div>
                        <div className={"flex items-center justify-end"}>
                            {animationFinished && <Button className={"border-border/50 bg-transparent hover:bg-border/50"} onClick={runSequence}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="white" fill="white">
                                    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
                                </svg>
                            </Button>}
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