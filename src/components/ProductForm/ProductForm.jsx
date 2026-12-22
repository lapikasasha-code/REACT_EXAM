import { useState } from 'react'
import FormField from '../FormField/FormField'
import { validateProduct } from '../../utils/validation'

const emptyProduct = { name: '', description: '', price: '' }

function ProductForm({ product = emptyProduct, buttonText, onSubmit }) {
  const [form, setForm] = useState(product)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateProduct(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      onSubmit({
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
      })
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <FormField
        label="Назва товару"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        as="textarea"
        label="Опис"
        name="description"
        value={form.description}
        onChange={handleChange}
        error={errors.description}
      />
      <FormField
        type="number"
        label="Ціна, грн"
        name="price"
        value={form.price}
        onChange={handleChange}
        error={errors.price}
      />
      <button type="submit" className="btn">{buttonText}</button>
    </form>
  )
}

export default ProductForm
