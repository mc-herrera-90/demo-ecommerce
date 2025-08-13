import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/hook/useAuth';

export default function Navbar() {

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">
        <Link className="navbar-brand fw-semibold" to="/">Tiendita</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className='nav-item align-self-center position-relative'>
              <Link to="/cart-details">
                <img height={28} src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAABmJLR0QA/wD/AP+gvaeTAAAEdElEQVR4nO2az2/bZBjHv4/tEjGpqpYeADFQkXKiaG3tJpVg/DqgCbGt45ALcG164IL4K7htxy1C4jJOPbANBkJIqIUg1CROk2i9VSVSW2kdVKJFWrPV8cNhSffG9VrHr5M44M+p71P7+z55f3zzPo6BiIiIiIiIiP8r1O8EZNF1/SIRXQfwQoe3bhJRZqAHIJ1Oq+vr61sAnvMpsaEEmVCvqdVq5+D/wwMABnoAmPmyxO0bzJzRAsumDzDzrNgmosvFYvFWJxoDuwKmp6enALwihB4w80+d6gzsAACYdbR/NE3zQaciAzsALvu/o6XfQtN1/TwRZQG8LJ+WJzaJKFMsFn/wKzA5OTkGYEIIWaqqfudHSyGia+jdhweAM8x8XUZAURTn7Ofy+fyOLy0Az8ok0w+IqG3/M7Ov5Q88HoDfpTPqjA1mzvi9OZVKjQI4J8Zs277pV09j5iUiEpfUTdM0P/Qr2G0sy7pEROL5ZaVcLtf86imqqi46Ym8hxN8OQS5/AFAKhUIVgGgg8WQyeVZGtFsYhnEKwHtijJl9L3/g8UzbAH4Vg41G4x0Z0W7BzOcBnBJCtZWVlYqMptIUXhKDRPS2jGi3cFn+38hqKgAwCD6QTqdVAB+IMVVVpfY/8OSJkGIYxn0Ao61/KIoyVSgUyrIdBIVhGO8C+FkI7QwPDz+/t7e3RESv+5TNtWZ5EHzAWfreXlxctIjIltDkw+9T53mg6QNXJcSD5pKjfQsATNN8U0b0cJ+H2QeCqv3dOFwBhUKhahjGDp74QDyZTJ4NiQ88tfbXdf03Hx6Qa60ccYZD6wPH1f4+PYBbf7Q9EwyjD7jU/g0Ad1qNwDwACKcPaJrmLMx+MU3zr8D0xUYYfcC27Vmitt9v2g4/HXpAzrlinLMbKh9IpVKjRPSGGFNV9bbY7tAD2Bk48rtAmHzArfbP5/N/iNcE6gFAuHwg6NrftQ+XWCjqgmbt/yeE8te27Uln+evRA47s/RZuMxsKH/Ba+3v0gCN7//B+t6Cu658R0RUPwj2Dma+USqXPg9Z13dsuPtB3gqj93XAdgOZzwnvd6NAn98bGxnLdEH6au9vMPAdgqxuddsgWM88tLCw0+p1IxH8Rzy9JJRKJ2MjIyDyAjwC81gzfJaIb+/v72dXV1UeddBy0nl88DcDExMSLmqbdQXtZKlK2LOtCpVLx5BlB68lw4hE3kUjETkgWACY1Tft2fHz8mV7ryXLiADSX6XHJtpiKxWJzvdaTxUuR87Gj/b1lWWc0TXuJmdve8iCiT/qgJ4WXAXhVbGiaNl+pVLaWl5c3VVWdd1w73gc9KULx2LufeHlRchXATKtxcHCQnZmZydi2TcycFS8kort90JPCywB8DSFhInrfsqwNtwuZ+UYf9KQ4cQvs7u5mAXh5GFKq1+tf9lpPlhMHYG1t7aFlWRdwfNIl27Yvejm9Ba0ni+rlou3t7X/i8fhXQ0ND94noNIDTAB4RkQngi3q9/mm1Wv3ba6dB60VERERERPjjX9/jAbxjmcs/AAAAAElFTkSuQmCC" alt="" style={{filter: 'brightness(8)'}} />
                <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle">
                  <span class="visually-hidden">New alerts</span>
                </span>
              </Link>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/">Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/products">Productos</NavLink>
            </li>

            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/login">Login</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} to="/register">Registro</NavLink>
                </li>
              </>
            ) : (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle d-flex align-items-center"
                   href="/"
                   id="userMenu"
                   role="button"
                   data-bs-toggle="dropdown"
                   aria-expanded="false">
                  <span className="me-2">Hola, {user?.username}</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">
                  <li><span className="dropdown-item-text text-muted">Mi cuenta</span></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      Cerrar sesión
                    </button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

