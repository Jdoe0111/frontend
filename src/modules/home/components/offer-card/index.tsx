import getImageUrl from '@lib/util/getImageUrl';
import { useTranslations } from 'next-intl';

interface Product {
  image: string
  price: string | number
  name: string
  title: string
}

type ColorScheme = 'primary' | 'secondary'

interface OfferCardProps {
  offer: Product
  colorScheme: ColorScheme
  locale: string
}

const style = {
    primary: {
        cardBg: `bg-primary-20`,
        priceBg: `bg-primary-90`,
        tagBg: `bg-primary-70`,
        btnText: `text-primary-70`
    },
    secondary: {
        cardBg: `bg-secondary-20`,
        priceBg: `bg-secondary-90`,
        tagBg: `bg-secondary-70`,
        btnText: `text-secondary-70`
    },
}

const OfferCard = ({ offer, colorScheme, locale }: OfferCardProps) => {
    const t = useTranslations('home.offer_card');

    return (
        <div 
            className={`relative w-full md:w-1/2 h-52 rounded-xl overflow-hidden flex items-center px-4 md:px-10 py-8 md:py-4 bg-no-repeat bg-contain ${ style[colorScheme].cardBg }`}
            style={{ backgroundImage: `url('${ getImageUrl(offer?.image) }')`, backgroundPosition: "95% center" }}>
            <div className={`rounded-2xl ${ style[colorScheme].tagBg } h-fit ms-auto p-4 max-w-52 md:max-w-64 space-y-2`}>
                <span className={`${ style[colorScheme].priceBg } text-xs font-semibold text-white rounded-full py-1 px-2`}>
                    {t('from_price', { price: offer?.price })}
                </span>
                <p className="text-xs font-bold text-white capitalize">{ offer?.[`${ locale !== "fr" ? `title_${ locale }` : "title" }`] }</p>
                <button type="button" className={`bg-white py-1.5 px-4 rounded-full flex items-center text-xs font-bold ${ style[colorScheme].btnText }`}>
                    {t('discover_now')}
                    <svg className="w-2.5 h-2.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default OfferCard