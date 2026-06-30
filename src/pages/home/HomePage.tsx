import {Button} from "@/components/ui/button";

export default function HomePage() {

    return (
        <>
            <div>
                <h1>This is homepage</h1>
                <h1 className="text-9xl font-bold color underline">Hello world!</h1>
                <div
                    className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
                    <img className="size-12 shrink-0" src="" alt="ChitChat Logo"/>
                    <div>
                        <div className="text-xl font-medium text-black dark:text-white">ChitChat</div>
                        <p className="text-gray-500 dark:text-gray-400">You have a new message!</p>
                    </div>
                </div>
                <div className="flex min-h-svh flex-col items-center justify-center">
                    <Button>Click me</Button>
                </div>
            </div>

        </>
    )
}