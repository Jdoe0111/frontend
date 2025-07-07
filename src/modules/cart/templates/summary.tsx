"use client"

import { Button, Heading } from "@medusajs/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col md:max-w-72">
      <Heading level="h2" className="text-base leading-[2.75rem] ps-4">
        Totaux du panier
      </Heading>
      {/* <DiscountCode cart={cart} /> */}
      {/* <Divider /> */}
      <div className="space-y-4 border p-4 rounded-xl">
        <CartTotals totals={cart} />
        <div className="space-y-2">
          <LocalizedClientLink
            href={"/checkout?step=" + step}
            data-testid="checkout-button"
          >
            <Button className="w-full h-10 bg-primary-70 shadow-none rounded-full">Procéder au paiement</Button>
          </LocalizedClientLink>
          <LocalizedClientLink href="/store">
            <Button className="w-full h-10 bg-gray-200 text-body shadow-none rounded-full">Continuer vos achats</Button>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}

export default Summary
