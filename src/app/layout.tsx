import { getBaseURL } from "@lib/util/env"
import { Toaster } from "@medusajs/ui"
import { Metadata } from "next"
import { NextIntlClientProvider } from "next-intl"
import { getLocale } from "next-intl/server"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const locale = await getLocale()
  return (
    <html lang={ locale } dir={ locale === "ar" ? "rtl" : "ltr" } data-mode="light">
      <body>
        <NextIntlClientProvider>
          <main className="relative">{props.children}</main>
        </NextIntlClientProvider>
        <Toaster />
      </body>
    </html>
  )
}
