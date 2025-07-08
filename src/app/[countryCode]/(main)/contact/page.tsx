"use client"

import { sdk } from "@lib/config"
import { toast } from "@medusajs/ui"
import { ChangeEvent } from "react"
import { useTranslations } from 'next-intl';

const Contact = () => {
    const t = useTranslations('contact');
    const tCommon = useTranslations('common');
    const handleSubmit = async (event: ChangeEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = event.currentTarget
        const formData = new FormData(form)
        
        const response: any = await sdk.client.fetch("store/contacts", {
            method: "POST",
            body: Object.fromEntries(formData)
        })
        if (!response.success) toast.error(t('toast_failed'))
        form.reset()
        toast.success(t('toast_success'))
    }
    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <div>
                <h2 className="text-lg text-body font-bold mb-4">{t('heading')}</h2>
                <form onSubmit={ handleSubmit }>
                    <div className="flex flex-col mb-4">
                        <label className="text-sm mb-2" htmlFor="name">{t('name')}</label>
                        <input className="border rounded-lg px-4 py-1" type="text" name="name" id="name" />
                    </div>
                    <div className="flex flex-col mb-4">
                        <label className="text-sm mb-2" htmlFor="email">{t('email')}</label>
                        <input className="border rounded-lg px-4 py-1" type="text" name="email" id="email" />
                    </div>
                    <div className="flex flex-col mb-4">
                        <label className="text-sm mb-2" htmlFor="message">{t('message')}</label>
                        <textarea className="border rounded-lg px-4 py-1" name="message" id="message"></textarea>
                    </div>
                    <button className="bg-secondary-70 py-2 px-4 rounded-lg text-white">{tCommon('send')}</button>
                </form>    
            </div>
        </div>
    )
}

export default Contact