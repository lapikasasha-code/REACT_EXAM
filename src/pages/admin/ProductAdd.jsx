import { useNavigate } from 'react-router-dom'
import ProductForm from '../../components/ProductForm/ProductForm'
import { useShop } from '../../context/ShopContext'

function ProductAdd() {
  const { dispatch } = useShop()
  const navigate = useNavigate()

  const handleSubmit = (product) => {
    dispatch({ type: 'ADD_PRODUCT', payload: { ...product, id: Date.now() } })
    navigate('/admin')
  }

  return (
    <section>
      <h1>Додавання товару</h1>
      <ProductForm buttonText="Додати" onSubmit={handleSubmit} />
    </section>
  )
}

export default ProductAdd
