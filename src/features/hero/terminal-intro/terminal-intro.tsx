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
                    outputTimeout = setTimeout(()=>{
                        setDisplayLines((prev: any) => {
                            const copy = [...prev];
                            // @ts-ignore
                            copy[lineIdx] = {...line};
                            copy[lineIdx+1] = defaultLine
                            return copy;
                        });
                    }, 500);

                    clearInterval(typeInterval);

                    newLineTimeout = setTimeout(()=>{
                        lineIdx++;
                        typeNextLine();
                    }, 2000);
                }


            }, 100);
        }

        typeNextLine();
    }

    return (
        <div ref={containerRef} className="flex justify-center bg-gray-800 font-mono text-left text-2xl">
            <Button onClick={runSequence}>Play</Button>

            <div className="w-full h-[500px]">
                {displayLines.map((line: any, i: any) => (
                    <div className={"command-block"} key={i}>
                        <div><span className={"text-blue-500"}>{line?.prompt}</span><span className={"text-gray-200"}>{line?.text}</span></div>
                        <div><span className={"text-gray-400"}>{line?.output}</span></div>
                    </div>
                ))}
                {/*<div className={"prompt"}>{LINES2[0].prompt}{LINES2[0].text}</div>*/}
                {/*<div className={"output"}>{LINES2[0].output}</div>*/}
                {/*<span className="cursor">_</span>*/}
            </div>
        </div>
    );
}