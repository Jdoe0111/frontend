import { sdk } from "@lib/config"
import Accordion from "./accordion"
import { getLocale, getTranslations } from 'next-intl/server';

const Faq = async () => {
    const t = await getTranslations('review_form');
    const { faqs } = await sdk.client.fetch("/store/faqs") || []
    const locale = await getLocale()
    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold text-center my-8">{t('faq_title')}</h2>
            <Accordion items={ faqs } locale={ locale } />
        </div>
    )
}

export default Faq