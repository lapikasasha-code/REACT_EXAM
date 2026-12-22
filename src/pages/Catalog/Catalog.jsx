import ProductCard from '../../components/ProductCard/ProductCard'
import { useShop } from '../../context/ShopContext'
import './Catalog.css'

function Catalog() {
  const { state } = useShop()

  return (
    <section>
      <h1>Каталог</h1>
      <div className="catalog">
        {state.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default Catalog
