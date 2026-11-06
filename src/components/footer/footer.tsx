declare const __APP_VERSION__: string;
import logo from "@/assets/rafi_logo2.png";
import logo_gh from "@/assets/GitHub_Lockup_White.png";
import logo_linkedin from "@/assets/linkedin.png";

const LogoContainer = ({ link, logo, alt }: { link: string, logo: string, alt: string }) => {
    return (
        <div className={""}>
            <div className={"w-40 flex justify-center items-center"}>
                <a href={link}>
                    <img src={logo} alt={alt} className={'h-8 object-contain'}/>
                </a>
            </div>
        </div>
    )
}

export function Footer() {
    return (
        <div className={"h-36 border-t text-center grid grid-cols-[1fr_1fr_1fr] items-center"}>
            <div className={"h-full flex flex-col justify-center items-center"}>
                <img src={logo} alt={'rafiscodeforge'} className={'h-20 object-contain'}/>
                <div className={"text-gray-400 text-sm"}>&copy; 2026 Rafael Molnar. All rights reserved.</div>
            </div>
            <div className={'flex justify-center content-center p-2 text-gray-400'}>App Version {__APP_VERSION__ || 'App Version'}</div>
            <div className={"h-full flex flex-col justify-center items-center gap-5"}>
                <LogoContainer logo={logo_linkedin} alt={'my linkedin page'} link={'https://linkedin.com/in/rafael-molnar-4b026b449'}/>
                <LogoContainer logo={logo_gh} alt={'my github page'} link={'https://github.com/nohabrafi'}/>
            </div>
        </div>
    )
}