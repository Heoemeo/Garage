// Navbar — navigering med NavLink. Icke-route-komponent.
import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar__logo">
                GA<span>RAGE</span>
            </NavLink>
            <div className="navbar__links">
                <NavLink to="/" className="navbar__link" end>
                    Samling
                </NavLink>
                <NavLink to="/add" className="navbar__link">
                    Lägg till
                </NavLink>
                <NavLink to="/about" className="navbar__link">
                    Om
                </NavLink>
            </div>
        </nav>
    )
}

export default Navbar
