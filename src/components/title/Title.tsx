export default function Title({text, sub = ""}: { text: string, sub?: string }): React.ReactNode {
    return (
            <div className={"text-center lg:text-left w-full flex flex-col gap-4 mt-10"}>
                <div className={"text-gray-200 font-bold text-2xl"}>{text}</div>
                <div className={"text-lg text-gray-400"}>{sub}</div>
            </div>

    )
}