import { listOffers } from "@lib/data/offers"
import { HttpTypes } from "@medusajs/types"

import SectionSlider from "@modules/common/components/section-slider"
import OfferCard from "../../offer-card"
import { getLocale, getTranslations } from "next-intl/server"
import { useTranslations } from "next-intl"

const offersPerView = {
    mobile: 1,
    desktop: 1
}

export default async function OffersRail({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const { offers } = await listOffers()
  const locale = await getLocale()
  const packedOffers = offers.reduce((acc, curr, i, n) => i % 2 === 0 ? i < n.length - 1 ? [...acc, [curr,  n[i + 1]]] : [...acc, [curr]] : [...acc], [])
  const t = await getTranslations("home")
  if (!offers) {
    return null
  }
  if (offers.length === 0) return null
  return (
    <SectionSlider title={ t("offers") } slidesLength={ packedOffers.length } slidesPerView={ offersPerView }>
        {
            packedOffers.map((offers, index) =>
                <div key={ index } className="!w-full space-x-0 space-y-2 md:space-x-2 md:rtl:space-x-reverse md:space-y-0 md:flex">
                  {
                    offers.map((offer, index) =>
                      <OfferCard key={ index } offer={ offer } locale={ locale } colorScheme={ index % 2 === 0 ? "secondary" : "primary" }/>
                    )
                  }
                </div>
            )
        }
    </SectionSlider>
  )
}