import CartItem from '../../components/CartItem/CartItem'
import { useShop } from '../../context/ShopContext'
import { formatPrice } from '../../utils/formatPrice'
import './Cart.css'

function Cart() {
  const { state } = useShop()
  const items = state.cart.map((item) => ({
    ...state.products.find((product) => product.id === item.id),
    quantity: item.quantity,
  }))
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section>
      <h1>Кошик</h1>
      {items.length === 0 ? (
        <p>Кошик порожній</p>
      ) : (
        <>
          <ul className="cart">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <p className="cart__total">Разом: {formatPrice(total)}</p>
        </>
      )}
    </section>
  )
}

export default Cart
