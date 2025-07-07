const Svg = async ({ url, className }: { url: string, className?: string }) => {
    const response = await fetch(url)
    const svg = await response.text()
    return (
        <div dangerouslySetInnerHTML={{ __html: svg }} className={ className }></div>
    )
}

export default Svg