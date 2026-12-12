import React from "react";
import { Container, Row, Col } from "reactstrap";
import '../../assets/css/Category.css';
import categoryImg01 from "../../assets/images/images/category-01.png";
import categoryImg02 from "../../assets/images/images/category-02.png";
import categoryImg03 from "../../assets/images/images/category-03.png";
import categoryImg04 from "../../assets/images/images/category-04.png";

const CategoryData = [
  {
    display: "Fast Food",
    imgUrl: categoryImg01,
  },
  {
    display: "Pizza",
    imgUrl: categoryImg02,
  },
  {
    display: "Asian Food",
    imgUrl: categoryImg03,
  },
  {
    display: "Raw Meat",
    imgUrl: categoryImg04,
  },
];
 function Category() {
  return (
    <section>
      <Container>
        <Row>
          {CategoryData.map((item, index) => (
            <Col
              lg="3"
              md="4"
              sm="6"
              xs="6"
              className="mb-4"
              key={index}
            >
              <div className="category__item d-flex align-items-center gap-3">
                <div className="category__img">
                  <img
                    src={item.imgUrl}
                    alt={item.display}
                  />
                </div>

                <h6>{item.display}</h6>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Category;