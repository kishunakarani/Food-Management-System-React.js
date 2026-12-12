import React, { useRef } from "react";
import { Container } from "reactstrap";
import logo from "../../assets/Images/images/res-logo.png";
import { Link, NavLink } from "react-router-dom";
import "../../assets/css/Header.css";
import { useDispatch, useSelector } from "react-redux";
import { cartUiActions } from '../../Store/Shopping-Cart/CartSliceUi'


const nav__link = [
  {
    display: "Home",
    path: "/home",
  },
  {
    display: "Foods",
    path: "/allfood",
  },
  {
    display: "Cart",
    path: "/cart",
  },
  {
    display: "Contact",
    path: "/contact",
  },
];

function Header() {
  const menuRef = useRef(null);

  const toggleMenu = () => {
    menuRef.current.classList.toggle("show__menu");
  };

  const totalQuantity = useSelector(state => state.cart.totalQuantity)

  const dispatch = useDispatch()

  const togglecart = () => {
    dispatch(cartUiActions.toggle())
  }
return (
    <header className="header">
      <Container>
        {/* =========== Logo ========= */}
        <div className="d-flex align-items-center justify-content-between">
          <div className="logo">
            <img src={logo} alt="logo" />
            <h5>Tasty Treat</h5>
          </div>

          {/* ============= MENU =========== */}
          {/* <div className="navigation">
            <div className="menu d-flex align-items-center gap-5">
               {nav__link.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "active__menu" : ""
                  }
                  onClick={toggleMenu}
                >
                  {item.display}
                </NavLink>
              ))}
            </div>
          </div> */}

          {/* ============= MENU =========== */}
          <div className="navigation">
            <div className="menu d-flex align-items-center gap-5">
              {nav__link.map((item, index) => (
                <NavLink
                  to={item.path}
                  key={index}
                  className={(navClass) =>
                    navClass.isActive ? "active__menu" : ""
                  }
                >
                  {item.display}
                </NavLink>
              ))}
            </div>
          </div>

          {/* ============= Nav Icon Right =========== */}
          <div className="nav__right d-flex align-items-center gap-3">
            {/* Cart Icon */}
            <span className="cart__icon" onClick={togglecart}>
              <i className="ri-shopping-basket-line"></i>
              <span className="cart__badge">{totalQuantity}</span>
            </span>

            {/* Login Icon */}
            <span className="user">
              <Link to="/login" className="text-decoration-none">
                <i className="ri-user-line"></i>
              </Link>
            </span>

            {/* Mobile Icon */}
            <span className="mobile__menu" onClick={toggleMenu}>
              <i className="ri-menu-line"></i>
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;
