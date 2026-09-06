import ButtonMailto from "@/components/mailto/button-mailto.tsx";
import {useTranslation} from 'react-i18next';

export default function Contact() {

    const {t} = useTranslation();

    return (
        <div className={'lg:w-2/3 h-100 flex flex-col content-center items-center text-center'}>
            <div className={'flex flex-col justify-between content-center items-center gap-10 h-full lg:w-2/3 bg-gray-800/30 rounded-2xl border-1 border-gray-700 m-10 p-10'}>
                <div className={'text-white text-3xl'}>{t('contact_page.contact')}</div>
                <div className={'text-white lg:text-xl'}>rafael.molnar@protonmail.com</div>
                <ButtonMailto label={t('contact_page.send_email')}></ButtonMailto>
            </div>
        </div>
    )
}