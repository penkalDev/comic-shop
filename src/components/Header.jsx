import { Link } from "react-router-dom"
import { useCart } from "../context/userCart"

export default function Header() {
  const { cart } = useCart()

  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="header">
      <Link to="/" style={{ color: "white" }}>
        Comic Shop
      </Link>

      <Link to="/cart" style={{ color: "white" }}>
        Cart ({count})
      </Link>
    </div>
  )
}