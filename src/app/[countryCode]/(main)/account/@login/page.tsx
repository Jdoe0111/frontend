import { Metadata } from "next"
import LoginTemplate from "@modules/account/templates/login-template"
import { getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('account');
  return {
    title: t('login_title'),
    description: t('login_description'),
  };
}

export default function Login() {
  return <LoginTemplate />
}
