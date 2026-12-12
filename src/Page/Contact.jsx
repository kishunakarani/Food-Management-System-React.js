
import React, { useState } from "react";
import Helmet from "../Components/Helmet/Helmet";
import CommonSection from "../Page/Commonsection";
import { Container, Row, Col } from "reactstrap";
import "../assets/css/Contact.css";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("Your message has been submitted!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <Helmet title="Contact Us">

      <CommonSection title="Contact Us" />

      <section className="contact__section">
        <Container>

          <div className="contact__header text-center">
            <h2>Get In Touch With Us</h2>
            <p>
              Have any questions or suggestions?
              We would love to hear from you.
            </p>
          </div>

          <Row>

            {/* Contact Information */}

            <Col lg="5" md="5">

              <div className="contact__info">

                <h3>Contact Information</h3>

                <p>
                  Feel free to contact us for any
                  questions about our food and services.
                </p>

                <div className="contact__item">
                  <i className="ri-map-pin-line"></i>
                  <div>
                    <h5>Our Location</h5>
                    <span>Varachha, Surat, Gujarat</span>
                  </div>
                </div>

                <div className="contact__item">
                  <i className="ri-phone-line"></i>
                  <div>
                    <h5>Phone Number</h5>
                    <span>+91 7648936497</span>
                  </div>
                </div>

                <div className="contact__item">
                  <i className="ri-mail-line"></i>
                  <div>
                    <h5>Email Address</h5>
                    <span>demo.xyz@gmail.com</span>
                  </div>
                </div>

                <div className="contact__item">
                  <i className="ri-time-line"></i>
                  <div>
                    <h5>Opening Hours</h5>
                    <span>10:00 AM - 11:00 PM</span>
                  </div>
                </div>

              </div>

            </Col>

            {/* Contact Form */}

            <Col lg="7" md="7">

              <div className="contact__form">

                <h3>Send Us A Message</h3>

                <form onSubmit={submitHandler}>

                  <div className="contact__form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact__form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact__form-group">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact__form-group">
                    <textarea
                      name="message"
                      rows="5"
                      placeholder="Write Your Message..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="contact__btn">
                    Send Message
                    <i className="ri-send-plane-fill"></i>
                  </button>

                </form>

              </div>

            </Col>

          </Row>

        </Container>
      </section>

    </Helmet>
  );
};

export default Contact;
