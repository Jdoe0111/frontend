import { sdk } from "@lib/config"
import Subscription from "../subscription"
import Svg from "@modules/common/components/svg"
import { getTranslations } from 'next-intl/server';
import getImageUrl from "@lib/util/getImageUrl";

const SOCIAL_MEDIA = ["facebook", "whatsapp", "instagram", "youtube"]

const Footer = async () => {
  const t = await getTranslations('layout.footer');
  const { socials } = await sdk.client.fetch("/store/socials")
  const socialMedia = socials.filter(social => SOCIAL_MEDIA.includes(social.name.toLowerCase()))
  const [{ value: phone } = { value: "" }] = socials.filter(social => social.name.toLowerCase() === "phone")
  const [{ value: whatsapp } = { value: "" }] = socials.filter(social => social.name.toLowerCase() === "whatsapp")
  const [{ value : email } = { value: "" }] = socials.filter(social => social.name.toLowerCase() === "email")
  const [{ value : address } = { value: "" }] = socials.filter(social => social.name.toLowerCase() === "address")

  return (
    <footer className="w-full">
      <Subscription />
      <div className="max-w-screen-lg mx-auto py-8 p-4">
        <div className="space-y-4 md:space-y-0 md:flex md:justify-between md:items-start">
          <div>
            {/* Logo & socials */}
            <img src="/images/logo.svg" alt="Logo" className="mb-4"/>
            <div className="flex space-x-4 rtl:space-x-reverse">
              {
                  socialMedia.map(social =>
                      <a key={ social.id } href={ getImageUrl(social.url) || "#" } target="_blank">
                        <Svg url={ social.icon } className="h-4 w-4 md:h-5 md:w-5 text-secondary-70" />
                      </a>
                  )
              }
            </div>
          </div>
          <div>
            <h4 className="text-base mb-2 font-bold">{t('store_location')}</h4>
            <p className="text-mute whitespace-pre-line">{ address }</p>
          </div>
          <div>
            <h4 className="text-base mb-2 font-bold">{t('contact_us')}</h4>
            <p className="text-mute rtl:text-end" style={{ direction: "ltr" }}>{ whatsapp }</p>
            <p className="text-mute rtl:text-end" style={{ direction: "ltr" }}>{ phone }</p>
            <p className="text-mute">{ email }</p>
          </div>
          <div>
            <h4 className="text-base mb-2 font-bold">{t('payment_methods')}</h4>
            <p className="flex text-footer items-center">
              <svg className="h-5 w-5 me-3 text-primary-70" viewBox="0 0 19 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.2505 5.75V11.875C18.2505 12.5712 17.9739 13.2389 17.4816 13.7312C16.9894 14.2234 16.3217 14.5 15.6255 14.5H3.37549C2.67929 14.5 2.01162 14.2234 1.51933 13.7312C1.02705 13.2389 0.750488 12.5712 0.750488 11.875V5.75H18.2505ZM14.7505 9.25H12.1255C11.8934 9.25 11.6709 9.34219 11.5068 9.50628C11.3427 9.67038 11.2505 9.89294 11.2505 10.125C11.2505 10.3571 11.3427 10.5796 11.5068 10.7437C11.6709 10.9078 11.8934 11 12.1255 11H14.7505C14.9826 11 15.2051 10.9078 15.3692 10.7437C15.5333 10.5796 15.6255 10.3571 15.6255 10.125C15.6255 9.89294 15.5333 9.67038 15.3692 9.50628C15.2051 9.34219 14.9826 9.25 14.7505 9.25ZM15.6255 0.5C16.3217 0.5 16.9894 0.776562 17.4816 1.26884C17.9739 1.76113 18.2505 2.42881 18.2505 3.125V4H0.750488V3.125C0.750488 2.42881 1.02705 1.76113 1.51933 1.26884C2.01162 0.776562 2.67929 0.5 3.37549 0.5H15.6255Z"/>
              </svg>
              {t('bank_transfer')}
            </p>
            <p className="flex text-footer items-center">
              <svg className="h-5 w-5 me-3 text-secondary-70" viewBox="0 0 23 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.32031 0.0698242H16.3203V4.06982H19.3203L22.3203 8.06982V13.0698H20.3203C20.3203 13.8655 20.0042 14.6285 19.4416 15.1911C18.879 15.7538 18.116 16.0698 17.3203 16.0698C16.5247 16.0698 15.7616 15.7538 15.199 15.1911C14.6364 14.6285 14.3203 13.8655 14.3203 13.0698H8.32031C8.32031 13.8655 8.00424 14.6285 7.44163 15.1911C6.87902 15.7538 6.11596 16.0698 5.32031 16.0698C4.52466 16.0698 3.7616 15.7538 3.19899 15.1911C2.63638 14.6285 2.32031 13.8655 2.32031 13.0698H0.320312V2.06982C0.320312 1.53939 0.531026 1.03068 0.906099 0.655611C1.28117 0.280538 1.78988 0.0698242 2.32031 0.0698242ZM16.3203 5.56982V8.06982H20.7903L18.8203 5.56982H16.3203ZM5.32031 11.5698C4.92249 11.5698 4.54096 11.7279 4.25965 12.0092C3.97835 12.2905 3.82031 12.672 3.82031 13.0698C3.82031 13.4676 3.97835 13.8492 4.25965 14.1305C4.54096 14.4118 4.92249 14.5698 5.32031 14.5698C5.71814 14.5698 6.09967 14.4118 6.38097 14.1305C6.66228 13.8492 6.82031 13.4676 6.82031 13.0698C6.82031 12.672 6.66228 12.2905 6.38097 12.0092C6.09967 11.7279 5.71814 11.5698 5.32031 11.5698ZM17.3203 11.5698C16.9225 11.5698 16.541 11.7279 16.2597 12.0092C15.9783 12.2905 15.8203 12.672 15.8203 13.0698C15.8203 13.4676 15.9783 13.8492 16.2597 14.1305C16.541 14.4118 16.9225 14.5698 17.3203 14.5698C17.7181 14.5698 18.0997 14.4118 18.381 14.1305C18.6623 13.8492 18.8203 13.4676 18.8203 13.0698C18.8203 12.672 18.6623 12.2905 18.381 12.0092C18.0997 11.7279 17.7181 11.5698 17.3203 11.5698ZM7.32031 10.0698L13.3203 4.06982L11.9103 2.64982L7.32031 7.23982L5.23031 5.14982L3.82031 6.56982L7.32031 10.0698Z"/>
              </svg>
              {t('cash_on_delivery')}
            </p>
          </div>
        </div>
        <div className="md:flex md:justify-between md:items-center mt-16">
          <p className="text-tertiary-90 text-sm mb-3 md:mb-0">{t('copyright')}</p>
          <div className="h-9">
            <img src="images/paymentMethods/paymentMethods.png" alt="Payment Methods" className="max-h-full object-contain"/>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer