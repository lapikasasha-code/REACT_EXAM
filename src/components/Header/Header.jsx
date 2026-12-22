import './Header.css'

function Header({ title, children }) {
  return (
    <header className="header">
      <span className="header__title">{title}</span>
      <nav className="header__links">{children}</nav>
    </header>
  )
}

export default Header
