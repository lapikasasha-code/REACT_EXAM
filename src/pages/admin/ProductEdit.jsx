import { useNavigate, useParams } from 'react-router-dom'
import ProductForm from '../../components/ProductForm/ProductForm'
import NotFound from '../NotFound/NotFound'
import { useShop } from '../../context/ShopContext'

function ProductEdit() {
  const { id } = useParams()
  const { state, dispatch } = useShop()
  const navigate = useNavigate()
  const product = state.products.find((item) => item.id === Number(id))

  if (!product) return <NotFound />

  const handleSubmit = (updatedProduct) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct })
    navigate('/admin')
  }

  return (
    <section>
      <h1>Редагування товару</h1>
      <ProductForm product={product} buttonText="Зберегти" onSubmit={handleSubmit} />
    </section>
  )
}

export default ProductEdit
