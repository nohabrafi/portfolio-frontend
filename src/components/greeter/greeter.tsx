import {useTranslation} from 'react-i18next';


export function Greeter() {
    const {t} = useTranslation();

    return (
        <div className={'h-full flex flex-col items-center justify-center p-10 bg-gray-800/50'}>
            {/*<div className={'text-blue-500 text-lg'}>Backend Focused Full Stack Developer</div>*/}
            <div className={'text-blue-500 text-lg'}>{t('home_page.greeter.line1')}</div>
            <div className={'text-gray-200 text-4xl my-5'}>{t('home_page.greeter.line2')}</div>
            <div className={'text-gray-400 text-xl'}>{t('home_page.greeter.line3')}</div>
        </div>
    )
}