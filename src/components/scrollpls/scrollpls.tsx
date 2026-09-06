import {useTranslation} from 'react-i18next';

export function Scrollpls(){

    const {t} = useTranslation();

    return(
        <div className="my-40 flex flex-col items-center gap-3 text-white">
            <span className="text-md uppercase tracking-widest">{t('home_page.scroll')}</span>
            <div className="h-12 w-[3px] animate-pulse bg-gradient-to-b from-white to-transparent"></div>
        </div>
    )
}