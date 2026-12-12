import React from "react";
import  { Link}  from "react-router-dom";
import  { useDispatch}   from "react-redux";
import  { cartActions }  from "../../Store/Shopping-Cart/CartSlice";
import '../../assets/css/Productcard.css'

function Productcart(props) {
  const { id, title, image01, price } = props.item;

  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(
      cartActions.addItem({
        id,
        title,
        image01,
        price,
      })
    );
  };

  return (
    <div className="product__item">
      <div className="product__img">
        <Link to={`/allfood/${id}`}>
          <img
            src={image01}
            alt="Product Img"
            className="w-50"
          />
        </Link>
      </div>

      <div className="product__content">
        <h5>
          <Link to={`/allfood/${id}`}>
            {title}
          </Link>
        </h5>

        <div className="d-flex align-items-center justify-content-between">
          <span className="product__price">
            ${price}
          </span>

          <button
            className="addtocart__btn"
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Productcart;