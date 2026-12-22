import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Сторінку не знайдено</p>
      <Link to="/" className="btn">До каталогу</Link>
    </section>
  )
}

export default NotFound
