import { useParams } from 'react-router-dom'
import NotFound from '../NotFound/NotFound'
import { useShop } from '../../context/ShopContext'
import { formatPrice } from '../../utils/formatPrice'
import './Product.css'

function Product() {
  const { id } = useParams()
  const { state, dispatch } = useShop()
  const product = state.products.find((item) => item.id === Number(id))

  if (!product) return <NotFound />

  return (
    <section className="product">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="product__price">{formatPrice(product.price)}</p>
      <button className="btn" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product.id })}>
        До кошика
      </button>
    </section>
  )
}

export default Product
