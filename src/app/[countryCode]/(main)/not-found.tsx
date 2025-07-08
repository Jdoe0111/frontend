import { Metadata } from "next"

import InteractiveLink from "@modules/common/components/interactive-link"
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
  title: "404",
  description: "Something went wrong",
}

export default function NotFound() {
  const tCommon = useTranslations('common');
  const tError = useTranslations('error');
  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-[calc(100vh-64px)]">
      <h1 className="text-2xl-semi text-ui-fg-base">{tCommon('page_not_found')}</h1>
      <p className="text-small-regular text-ui-fg-base">
        {tError('page_not_exist')}
      </p>
      <InteractiveLink href="/">{tCommon('go_to_frontpage')}</InteractiveLink>
    </div>
  )
}
