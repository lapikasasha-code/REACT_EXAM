import { Link } from 'react-router-dom'
import { useShop } from '../../context/ShopContext'
import { formatPrice } from '../../utils/formatPrice'
import './ProductCard.css'

function ProductCard({ product }) {
  const { dispatch } = useShop()

  return (
    <div className="product-card">
      <h3>
        <Link to={`/product/${product.id}`}>{product.name}</Link>
      </h3>
      <p>{formatPrice(product.price)}</p>
      <button className="btn" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product.id })}>
        До кошика
      </button>
    </div>
  )
}

export default ProductCard
