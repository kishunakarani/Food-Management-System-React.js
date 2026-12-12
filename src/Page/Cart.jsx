import React from "react";
import Helmet from "../Components/Helmet/Helmet";
import CommonSection from "../Page/Commonsection";
import { Col, Container, Row } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { cartActions } from "../Store/Shopping-Cart/CartSlice";
import { Link } from "react-router-dom";
import "../assets/css/Shoppingcart.css";
function Cart() {
  const cartItem = useSelector(state => state.cart.cartItems);
const totalAmount = useSelector(state => state.cart.totalAmount)
  return  <Helmet title="cart">
    <CommonSection title="Your cart"></CommonSection>
    <section className="">
        <Container>
          <Row>
            <Col lg="12">
              {cartItem.length === 0 ? (
                <h5 className="text-center">Your Cart is Empty</h5>
              ) : (
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product Title</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Delete</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cartItem.map((item) => (
                      <Tr item={item} key={item.id} />
                    ))}
                  </tbody>
                </table>
              )}

              <div> 
                <h6>Subtotal :<span className='cart__subtotal'>${totalAmount}</span></h6> 
                <p>Taxes and shipping will calculate at checkout</p> 
                <div className='cart__page-btn'>
                    <button className='addtocart__btn me-4 '><Link to='/allfood'>Continue Shopping</Link></button>
                   <button className='addtocart__btn'><Link to='/chaeckout'>Proceed to checkout</Link></button> 
              </div>
              </div>
            </Col>
          </Row>
        </Container>
        </section>
      </Helmet>
        
}

const Tr = (props) => { 
  const { id, image01, title, price, quantity } = props.item 
  const dispatch = useDispatch(); 
const deleteItem = () => {
   dispatch(cartActions.deleteItem(id)) 
}

  return (
    <tr>
      <td className="text-center align-middle cart__img-box">
        <img src={image01} alt='' width="50px"/>
      </td>

      <td className="text-center align-middle">
        {title}
      </td>

      <td className="text-center align-middle">
        ${price}
      </td>

      <td className="text-center align-middle">
        {quantity}px
      </td>

      <td
        className="text-center align-middle cart__item-del">
        <i className="ri-delete-bin-line" onClick={deleteItem}></i>
      </td>
    </tr>
  );
};

export default Cart;