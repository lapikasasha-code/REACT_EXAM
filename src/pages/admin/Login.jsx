import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import FormField from '../../components/FormField/FormField'
import { useShop } from '../../context/ShopContext'
import admins from '../../data/admins'
import { validateLogin } from '../../utils/validation'

function Login() {
  const { state, dispatch } = useShop()
  const [form, setForm] = useState({ login: '', password: '' })
  const [errors, setErrors] = useState({})

  if (state.isAdmin) return <Navigate to="/admin" replace />

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateLogin(form)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    const isAdmin = admins.some(
      (admin) => admin.login === form.login.trim() && admin.password === form.password
    )
    if (isAdmin) {
      dispatch({ type: 'LOGIN' })
    } else {
      setErrors({ password: 'Невірний логін або пароль' })
    }
  }

  return (
    <section>
      <h1>Вхід для адміністратора</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Логін"
          name="login"
          value={form.login}
          onChange={handleChange}
          error={errors.login}
        />
        <FormField
          type="password"
          label="Пароль"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <button type="submit" className="btn">Увійти</button>
      </form>
    </section>
  )
}

export default Login
