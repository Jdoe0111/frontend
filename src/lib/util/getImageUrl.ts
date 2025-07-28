const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || ''
const getImageUrl = (url: string) => {
    const { origin } = new URL(url)
    return url.replace(origin, BACKEND_URL)
}

export default getImageUrl