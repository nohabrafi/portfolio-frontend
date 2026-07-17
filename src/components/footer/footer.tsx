declare const __APP_VERSION__: string;
import logo from "@/assets/rafi_logo2.png";
import logo_gh from "@/assets/GitHub_Lockup_White.png";

export function Footer() {
    return (
        <div className={"h-36 border-t text-center grid grid-cols-[1fr_1fr_1fr] items-center"}>
            <div className={"h-full flex flex-col justify-center items-center"}>
                <img src={logo} alt={'rafiscodeforge'} className={'h-20 object-contain'}/>
                <div className={"text-gray-400 text-sm"}>&copy; 2026 Rafael Molnar. All rights reserved.</div>
            </div>
            <div className={'flex justify-center content-center p-2 text-gray-400'}>App Version {__APP_VERSION__ || 'App Version'}</div>
            <div className={"h-full flex flex-col justify-center items-center"}>
                <div className={""}>
                    <a href="https://github.com/nohabrafi" className={""}>
                        <img src={logo_gh} alt={'my github page'} className={'h-8 object-contain'}/>
                    </a>
                </div>
            </div>
        </div>
    )
}