import { useCart } from "../context/userCart"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

export default function Checkout() {
  const { cart, clearCart } = useCart()
  const navigate = useNavigate()

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const pushToDataLayer = (data) => {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push(data)
  }

  useEffect(() => {
    if (!cart.length) return

    pushToDataLayer({
      event: "begin_checkout",
      ecommerce: {
        currency: "PLN",
        value: total,
        items: cart.map((item) => ({
          item_id: item.id,
          item_name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      }
    })
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!cart.length) return

    pushToDataLayer({
      event: "purchase",
      ecommerce: {
        transaction_id: Date.now().toString(),
        value: total,
        currency: "PLN",
        items: cart.map((item) => ({
          item_id: item.id,
          item_name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      }
    })

    clearCart()
    navigate("/thank-you")
  }

  if (!cart.length) {
    return <h2>Cart is empty</h2>
  }

  return (
    <>
      <h1>Checkout</h1>
      <h2>Total: {total.toFixed(2)} PLN</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Full name" required />
        <input placeholder="Card number" required />
        <button type="submit">Pay</button>
      </form>
    </>
  )
}