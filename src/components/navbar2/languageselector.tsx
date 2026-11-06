import {useTranslation} from "react-i18next"
import globe from "@/assets/language-globe.svg";

const languages = [
    {code: 'en', label: "English"},
    {code: 'de', label: "Deutsch"},
    {code: 'hu', label: "Magyar"}
]

export default function LanguageSelector() {

    const {i18n} = useTranslation();

    return (
        <div className={'text-gray-200 w-full h-full flex flex-row justify-end items-center gap-1'}>
            <img className={'h-7'} alt={''} src={globe}></img>
            <select value={i18n.language} onChange={(event) => i18n.changeLanguage(event.target.value)}>
                {languages.map(({code, label}) => {
                return <option className={'text-black'} key={code} value={code}>
                        {label}
                    </option>
                })}
            </select>
        </div>
    )
}