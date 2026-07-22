export const ProductList =()=>{
    const products = [
        {id:"1",pname:"Laptop",price:9999.99},
        {id:"2",pname:"Phone",price:699.99},
        {id:"3",pname:"Tablet",price:599.99}

    ]
    return (
        <>
        <ul>
            {products.map(product=>(
                <li key={crypto.randomUUID()}>{product.pname} ${product.price} </li>
            ))}
        </ul>
        </>
    )
}