import { sdk } from "@lib/config";
import Carousel from "@modules/common/components/carousel";
import { getLocale } from "next-intl/server";

const Hero = async () => {
  const { slides } = await sdk.client.fetch("/store/slides")
  const locale = await getLocale()
  return (
    <div className="bg-hero">
      <Carousel slides={ slides } locale={ locale }/>
    </div>
  )
}

export default Hero
