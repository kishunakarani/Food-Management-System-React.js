 import React from "react";
import {
  Container,
  Row,
  Col,
  ListGroup,
  ListGroupItem,
} from "reactstrap";
import { Link } from "react-router-dom";
import '../../assets/css/Footer.css';

import logo from "../../assets/Images/images/res-logo.png";
function Footer() {
  return (
    <div>
    <footer className="footer">
      <Container>
        <Row>
          {/* Logo */}
          <Col lg="3" md="4" sm="6">
            <div className="footer__logo text-start">
              <img src={logo} alt="logo" />
              <h5>Tasty Treat</h5>
              <p>
                Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.
              </p>
            </div>
          </Col>

          {/* Delivery Time */}
          <Col lg="3" md="4" sm="6">
            <h5 className="footer__title">Delivery Time</h5>

            <ListGroup>
              <ListGroupItem className="delivery__time-item border-0 ps-0">
                <span>Sunday - Thursday</span>
                <p>10:00am - 11:00pm</p>
              </ListGroupItem>

              <ListGroupItem className="delivery__time-item border-0 ps-0">
                <span>Friday - Saturday</span>
                <p>Off Day</p>
              </ListGroupItem>
            </ListGroup>
          </Col>

          {/* Contact */}
          <Col lg="3" md="4" sm="6">
            <h5 className="footer__title">Contact</h5>

            <ListGroup>
              <ListGroupItem className="delivery__time-item border-0 ps-0">
                <p>Location: Xyz, Varachha-395006, Surat.</p>
              </ListGroupItem>

              <ListGroupItem className="delivery__time-item border-0 ps-0">
                <span>Phone: 7648936497</span>
              </ListGroupItem>

              <ListGroupItem className="delivery__time-item border-0 ps-0">
                <span>Email: demo.xyz@gmail.com</span>
              </ListGroupItem>
            </ListGroup>
          </Col>

          {/* Newsletter */}
          <Col lg="3" md="4" sm="6">
            <h5 className="footer__title">Newsletter</h5>

            <p>Subscribe our newsletter</p>

            <div className="newsletter">
              <input
                type="email"
                placeholder="Enter your email"
              />

              <span>
                <i className="ri-send-plane-line"></i>
              </span>
            </div>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col lg="6" md="6">
            <p className="copyright__text">
              Copyright © 2022, Website made by Muhibur Rahman.
              All Rights Reserved.
            </p>
          </Col>

          <Col lg="6" md="6">
            <div className="social__links d-flex align-items-center gap-4 justify-content-end">
              <p className="m-0">Follow:</p>

              <span>
                <Link to="" className="text-decoration-none">
                  <i className="ri-facebook-circle-line"></i>
                </Link>
              </span>

              <span>
                <Link to="" className="text-decoration-none">
                  <i className="ri-github-line"></i>
                </Link>
              </span>

              <span>
                <Link to="" className="text-decoration-none">
                  <i className="ri-youtube-line"></i>
                </Link>
              </span>

              <span>
                <Link to="" className="text-decoration-none">
                  <i className="ri-linkedin-line"></i>
                </Link>
              </span>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
    </div>
  )
}

export default Footer;
