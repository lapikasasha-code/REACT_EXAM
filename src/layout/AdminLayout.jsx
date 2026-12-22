import { Navigate, NavLink, Outlet } from 'react-router-dom'
import Header from '../components/Header/Header'
import { useShop } from '../context/ShopContext'

function AdminLayout() {
  const { state, dispatch } = useShop()

  if (!state.isAdmin) return <Navigate to="/admin/login" replace />

  return (
    <>
      <Header title="Адмін-панель">
        <NavLink to="/admin" end>Товари</NavLink>
        <NavLink to="/admin/add">Додати товар</NavLink>
        <NavLink to="/">До магазину</NavLink>
        <button onClick={() => dispatch({ type: 'LOGOUT' })}>Вийти</button>
      </Header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}

export default AdminLayout
