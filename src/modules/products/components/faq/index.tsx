import { sdk } from "@lib/config"
import Accordion from "./accordion"

const Faq = async () => {
    const { faqs } = await sdk.client.fetch("/store/faqs") || []
    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold text-center my-8">Questions Fréquemment Posées</h2>
            <Accordion items={ faqs }/>
        </div>
    )
}

export default Faq