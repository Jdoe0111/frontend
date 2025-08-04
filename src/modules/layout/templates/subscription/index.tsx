"use client"

import { sdk } from '@lib/config';
import { toast } from '@medusajs/ui';
import { useTranslations } from 'next-intl';
import { FormEvent } from 'react';

const Subscription = () => {
    const t = useTranslations('layout.subscription');
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = event.currentTarget
        const formData = new FormData(form)
        const email = formData.get('email')

        const { success, error } = await sdk.client.fetch("/store/subscription", {
            method: "POST",
            body: { email }
        })

        if (success) {
            toast.success("Thank you for subscribing.")
            form.reset()
        }
        else toast.error("Looks like you're already subscribed with this email address!")
    }
    return (
        <div className="relative py-20 p-4 bg-subscription bg-center bg-no-repeat bg-cover before:absolute before:inset-0 before:bg-primary-70 before:opacity-40">
            <div className="relative z-10 w-full max-w-4xl mx-auto">
                <h4 className="text-2xl md:text-3xl mx-auto font-bold mb-4 text-center">{t('newsletter')}</h4>
                <p className="text-center mb-5 w-full">{t('join_message')}</p>
                <div className="relative w-full max-w-sm mx-auto">
                    <form onSubmit={ handleSubmit }>
                        <input type="email" name="email" className="block py-3 ps-8 pe-[120px] w-full z-20 text-sm text-body bg-white rounded-full" placeholder={t('email_placeholder')} required />
                        <button type="submit" className="absolute flex items-center top-0 end-0 px-4 py-2.5 text-sm font-medium h-full text-white bg-primary-70 rounded-e-full hover:bg-primary-800">
                            <svg className="h-4 w-4 me-2" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.0097 0.689955C13.9574 0.637589 13.8918 0.600378 13.82 0.582272C13.7482 0.564166 13.6728 0.565839 13.6018 0.587115L1.05432 4.35139C0.501375 4.51726 0.129883 5.01656 0.129883 5.59403C0.129883 6.16349 0.512285 6.67047 1.05987 6.82693L6.35879 8.3409L7.87276 13.6398C8.02922 14.1874 8.5362 14.5698 9.10588 14.5698C9.68313 14.5698 10.1824 14.1983 10.3483 13.6454L14.1126 1.09781C14.1339 1.02688 14.1355 0.951505 14.1174 0.879693C14.0993 0.807882 14.0621 0.742314 14.0097 0.689955ZM0.950195 5.59384C0.950195 5.38162 1.08675 5.19809 1.29002 5.13712L12.2794 1.84031L6.57119 7.54848L1.28521 6.0382C1.08798 5.98182 0.950195 5.79919 0.950195 5.59384ZM9.5626 13.4097C9.50162 13.6129 9.31809 13.7495 9.10566 13.7495C8.9005 13.7495 8.71787 13.6117 8.66152 13.4145L7.15124 8.12849L12.8594 2.42032L9.5626 13.4097Z" fill="white"/>
                            </svg>
                            {t('subscribe')}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Subscription