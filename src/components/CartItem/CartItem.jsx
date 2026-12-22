import { useShop } from '../../context/ShopContext'
import { formatPrice } from '../../utils/formatPrice'
import './CartItem.css'

function CartItem({ item }) {
  const { dispatch } = useShop()
  const { id, name, price, quantity } = item

  const setQuantity = (value) => {
    dispatch({ type: 'SET_QUANTITY', payload: { id, quantity: value } })
  }

  return (
    <li className="cart-item">
      <span className="cart-item__name">{name}</span>
      <div className="cart-item__quantity">
        <button className="btn" onClick={() => setQuantity(quantity - 1)} disabled={quantity === 1}>−</button>
        <span>{quantity}</span>
        <button className="btn" onClick={() => setQuantity(quantity + 1)}>+</button>
      </div>
      <span className="cart-item__price">{formatPrice(price * quantity)}</span>
      <button
        className="btn btn--danger"
        onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: id })}
      >
        Видалити
      </button>
    </li>
  )
}

export default CartItem
