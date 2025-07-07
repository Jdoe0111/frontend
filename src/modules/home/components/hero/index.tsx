import { sdk } from "@lib/config";
import Carousel from "@modules/common/components/carousel";

const Hero = async () => {
  const { slides } = await sdk.client.fetch("/store/slides")
  
  return (
    <div className="bg-hero">
      <Carousel slides={ slides } />
    </div>
  )
}

export default Hero
