
import {useState} from 'react'

const ShopingCard = () => {

const [products, setProducts] = useState([])

const [productName, setProductName] = useState("")

const [productPrice, setProductPrice] = useState('')

const handleAddProduct =()=> {
    if(productName.trim() !== "" && productPrice.trim() !== ""){
        const newProduct= {
            id: Date.now(),
            name: productName,
            price: parseFloat(productPrice),
            quantity:1
        }

        setProducts([...products, newProduct])
        setProductName("");
        setProductPrice("");
    }
}

    const removeProduct = (id) => {
        const updatedProducts = products.filter(product => product.id !== id);
        setProducts(updatedProducts)
    }
    const increaseQuantity = (id) => {

        const updatedProducts = products.map(product => (
            product.id === id ? {...product, quantity : product.quantity +1}: product
        ))
        setProducts(updatedProducts)
    }
        const decreaseQuantity = (id) => {
            const updatedProducts = products.map(product => (
                product.id ===  id && product.quantity > 1 ? {...product, quantity: product.quantity -1} : product
            ))
            setProducts(updatedProducts)
        }
        const totalPrice = products.reduce((total, product)=> total + product.price * product.quantity,0)
    return(
        <div>
            <h1>Simple Shoping Card</h1>

            <div>
             <h3>Add a product</h3>

            <input 
            type="text" 
            placeholder="Produt name"
            onChange={(e)=> setProductName(e.target.value)}
            value={productName}
             />

            <input 
            type="number"
            min="0"
            placeholder="Price" 
            onChange={(e) => setProductPrice(e.target.value)}
            value={productPrice}
            />

            <button onClick={handleAddProduct}>Add to Cart </button>

            </div>
        {
            products.length > 0 ? (
                <div>
                <h3>products in Cart</h3>
                <ul>
                    {
                       products.map(product => (
                            <li key={product.id}>
                                <strong>{product.name}</strong> - ${product.price.toFixed(2)}
                             <div>
                                Quantity:
                                <button onClick={()=> decreaseQuantity(product.id)}>-</button>
                                {product.quantity}
                                <button onClick={()=>increaseQuantity(product.id)}>+</button>
                            </div>
                                <button onClick={()=> removeProduct(product.id)}>Remove</button>
                            </li>
                       )) 
                     }
                </ul>

                <h4>Total Price: ${totalPrice}</h4>
                </div>
            ) : <p> This Cart is empty.</p>
        }   

        </div>
    )
}

export default ShopingCard;