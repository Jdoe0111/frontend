const CheckoutForm = () => {
    return (
        <div className="p-8 bg-secondary-0 flex-1 rounded-lg max-h-fit">
            <h4 className="mb-4 text-2xl text-body font-bold">Détails de Livraison</h4>
            <div className="flex flex-col gap-y-2 mb-4">
                <label htmlFor="full_name" className="text-sm text-mute leading-none">Nom et prénom *</label>
                <input type="text" className="size-full rounded-lg px-4 py-2" id="full_name" required/>
            </div>
            <div className="flex flex-col gap-y-2 mb-4">
                <label htmlFor="tel" className="text-sm text-mute leading-none">Téléphone *</label>
                <input type="tel" className="size-full rounded-lg px-4 py-2" id="tel" required/>
            </div>
            <div className="flex flex-col gap-y-2 mb-4">
                <label htmlFor="ville" className="text-sm text-mute leading-none">Ville *</label>
                <input type="text" className="size-full rounded-lg px-4 py-2" id="ville" required/>
            </div>
            <div className="flex flex-col gap-y-2 mb-4">
                <label htmlFor="address" className="text-sm text-mute leading-none">Adresse *</label>
                <input type="text" className="size-full rounded-lg px-4 py-2" id="address" required/>
            </div>
            <div className="flex flex-col gap-y-2 mb-4">
                <label htmlFor="email" className="text-sm text-mute leading-none">Adress e-mail *</label>
                <input type="email" className="size-full rounded-lg px-4 py-2" id="email" required/>
            </div>
        </div>
    )
}

export default CheckoutForm