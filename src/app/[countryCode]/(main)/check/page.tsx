import { retrieveCart } from "@lib/data/cart"
import CartDetails from "@modules/check/components/cart-details"
import CheckoutForm from "@modules/check/components/checkout-form"
import PaymentMethod from "@modules/check/components/payment-method"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useTranslations } from 'next-intl';

const Checkout = async () => {
    const t = useTranslations('checkout');
    const cart = await retrieveCart() || {}

    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <div className="text-gray-500 text-sm font-semibold mb-8">
                {t('breadcrumb')}
            </div>
            <div className="flex justify-between items-center bg-secondary-0 p-4 rounded-lg mb-8">
                <div className="text-sm text-secondary-70 flex-1">
                    {
                        cart.items && cart.items?.length > 0 ?
                        cart.items.map(item =>
                            <p key={ item.id }>
                                { `${ item.quantity } x ${ item.title }` }
                            </p>
                        ) :
                        null
                    }
                </div>
                <LocalizedClientLink href="/cart" className="block self-start text-white font-bold text-xs bg-primary-70 px-4 py-2 rounded-full">{t('view_cart')}</LocalizedClientLink>
            </div>
            <PaymentWrapper cart={ cart }>
                <form action="">
                    <div className="md:flex md:gap-8 space-y-4">
                        <CheckoutForm />
                        <div className="flex-1">
                            <CartDetails cart={ cart } />
                            <PaymentMethod />
                            <div className="mt-8">
                                <p className="text-mute text-sm mb-4">{t('privacy_notice')}</p>
                                <button className="bg-primary-70 px-4 py-2 text-sm rounded-full text-white">{t('place_order')}</button>
                            </div>
                        </div>
                    </div>
                </form>
            </PaymentWrapper>
        </div>
    )
}

export default Checkout