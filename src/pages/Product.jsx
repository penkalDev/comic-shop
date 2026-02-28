import { useParams } from "react-router-dom"
import { products } from "../data/products"
import { useCart } from "../context/userCart"

export default function Product() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === id)

  if (!product) return <p>Not found</p>

  window.dataLayer.push({
    event: "view_item",
    ecommerce: {
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          price: product.price
        }
      ]
    }
  })

  return (
    <div className="card">
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>{product.price} PLN</p>

      <button onClick={() => addToCart(product)}>
        Add to cart
      </button>
    </div>
  )
}