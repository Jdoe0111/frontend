import { sdk } from "@lib/config"
import getImageUrl from "@lib/util/getImageUrl"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Svg from "@modules/common/components/svg"
import LocaleSwitch from "@modules/layout/components/locale-switch"
import ShippingCard from "@modules/layout/components/shipping-card"
import UserMenu from "@modules/layout/components/user-menu"
import { getTranslations } from 'next-intl/server';

const SOCIAL_MEDIA = ["facebook", "whatsapp", "instagram", "youtube"]

const TopBar = async ({ customer }) => {
    const t = await getTranslations('layout.top_bar');
    const { socials } = await sdk.client.fetch("/store/socials")
    const socialMedia = socials.filter(social => SOCIAL_MEDIA.includes(social.name.toLowerCase()))

    return (
        <div className="bg-secondary-70 text-white">
            <div className="flex max-w-screen-lg mx-auto items-center justify-between p-4 md:p-2">
                <div className="flex space-x-3 rtl:space-x-reverse ">
                    {
                        socialMedia.map(social =>
                            <a key={ social.id } href={ social.url || "#" } target="_blank">
                                <Svg url={ getImageUrl(social.icon) } className="h-4 w-4 md:h-5 md:w-5" />
                            </a>
                        )
                    }
                </div>                
                <ShippingCard />
                <div className="hidden md:flex items-center">
                    <LocaleSwitch className="!rounded-lg !text-current"/>
                    { customer ?
                        <UserMenu customer={ customer }/> :
                        <LocalizedClientLink href="/account" className="text-sm text-white hover:text-secondary-20 ms-2 font-semibold">{t('sign_in')}</LocalizedClientLink>
                    }
                </div>
            </div>
        </div>
    )
}

export default TopBar
