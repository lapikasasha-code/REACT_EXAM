import { Link } from 'react-router-dom'
import { useShop } from '../../context/ShopContext'
import { formatPrice } from '../../utils/formatPrice'
import './Products.css'

function Products() {
  const { state, dispatch } = useShop()

  return (
    <section>
      <h1>Товари</h1>
      <table className="products">
        <thead>
          <tr>
            <th>Назва</th>
            <th>Ціна</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {state.products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{formatPrice(product.price)}</td>
              <td className="products__actions">
                <Link to={`/admin/edit/${product.id}`} className="btn">Редагувати</Link>
                <button
                  className="btn btn--danger"
                  onClick={() => dispatch({ type: 'DELETE_PRODUCT', payload: product.id })}
                >
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default Products
