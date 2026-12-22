import { NavLink, Outlet } from 'react-router-dom'
import Header from '../components/Header/Header'
import { useShop } from '../context/ShopContext'

function Layout() {
  const { state } = useShop()
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <Header title="Shop">
        <NavLink to="/">Каталог</NavLink>
        <NavLink to="/cart">Кошик ({count})</NavLink>
        <NavLink to="/admin">Адмін-панель</NavLink>
      </Header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}

export default Layout
