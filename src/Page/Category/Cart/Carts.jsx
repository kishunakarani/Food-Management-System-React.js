import React from "react";
import { ListGroup } from "reactstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import '../../../assets/css/Shoppingcart.css'
import CartItem from "./Cartitem";
import { cartUiActions } from "../../../Store/Shopping-Cart/CartSliceUi";

 function Carts() {
  const dispatch = useDispatch();

  const cartProducts = useSelector((state) => state.cart.cartItems);

  const toggleCart = () => {
    dispatch(cartUiActions.toggle());
  };

  const totalAmount = useSelector(state => state.cart.totalAmount)
  return (
    <div className="cart__container">
      <ListGroup className="cart">
        {/* Close Button */}
        <div className="cart__close" onClick={toggleCart}>
          <span>
            <i className="ri-close-fill"></i>
          </span>
        </div>

        {/* Cart Items */}
        <div className="cart__item-list">
          {cartProducts.length === 0 ? (
            <h6 className="text-center mt-5">
              No item added to the cart
            </h6>
          ) : (
            cartProducts.map((item, index) => (
              <CartItem
                item={item}
                key={index}
              />
            ))
          )}
        </div>

        {/* Cart Bottom */}
        <div className="cart__bottom d-flex align-items-center justify-content-between">
          <h6>
            Subtotal amount: <span>${totalAmount}</span>
          </h6>

          <button>
            <Link to="/chaeckout">Checkout</Link>
          </button>
        </div>
      </ListGroup>
    </div>
  );
}

export default Carts;