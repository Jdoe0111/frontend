const CartDetails = ({ cart: { items, discount_total, total } }) => {
    return (
        <>
            <h3 className="mb-4 text-2xl text-body font-bold">Votre commande</h3>
            <div className="border rounded-xl">
                <table>
                    <thead>
                        <tr className="border-b">
                            <td className="px-4 py-2 font-bold">Produit</td>
                            <td className="px-4 py-2 font-bold min-w-32 text-end">Total</td>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            items && items?.length > 0 ?
                            items.map(item =>
                                <tr key={ item.id } className="border-b last:border-b-0 text-mute">
                                    <td className="px-4 py-2">{ `${ item.quantity } x ${ item.title }` }</td>
                                    <td className="whitespace-nowrap text-end px-4 py-2">{ item.total } DH</td>
                                </tr>
                            ) :
                            null
                        }
                        <tr className="border-b">
                            <th className="text-start px-4 py-2">Remise</th>
                            <td className="text-end text-mute px-4">{ discount_total } DH</td>
                        </tr>
                        <tr>
                            <th className="text-start font-bold px-4 py-2">Total</th>
                            <td className="text-end font-bold text-sm px-4">{ total } DH</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default CartDetails