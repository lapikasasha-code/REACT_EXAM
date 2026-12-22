export function validateProduct({ name, description, price }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Назва має містити щонайменше 2 символи'
  if (description.trim().length < 10) errors.description = 'Опис має містити щонайменше 10 символів'
  if (!(Number(price) > 0)) errors.price = 'Ціна має бути більшою за 0'
  return errors
}

export function validateLogin({ login, password }) {
  const errors = {}
  if (!login.trim()) errors.login = 'Введіть логін'
  if (!password) errors.password = 'Введіть пароль'
  return errors
}
