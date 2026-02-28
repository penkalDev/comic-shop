import { useCart } from "../context/userCart"
import { Link } from "react-router-dom"

export default function Cart() {
  const { cart, removeFromCart } = useCart()

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (!cart.length) return <h2>Cart is empty</h2>

  return (
    <>
      <h1>Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="card">
          <h3>{item.name}</h3>
          <p>Qty: {item.quantity}</p>
          <p>{item.price} PLN</p>
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h2>Total: {total.toFixed(2)} PLN</h2>

      <Link to="/checkout">
        <button>Go to checkout</button>
      </Link>
    </>
  )
}