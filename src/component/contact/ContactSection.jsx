import { Container, Row, Col } from "react-bootstrap";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section
      className="contact-section text-dark py-4 "
      style={{ backgroundColor: "#F9F9FF" }}
    >
      <Container>
        <Row className="align-items-center text-center">
          <Col md={4} className="mb-4 mb-md-0">
            <FaMapMarkerAlt className="contact-icon mb-4" />
            <h3>Address</h3>
            <p className="mt-4">
              House# 479,H2 opposite Emporium Mall Johar <br /> Town Lahore
            </p>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <FaEnvelope className="contact-icon mb-4" />
            <h3>Email</h3>
            <p className="mt-4">sales@softbits.net</p>
          </Col>
          <Col md={4}>
            <FaPhoneAlt className="contact-icon mb-4" />
            <h3>Contact</h3>
            <p className="mt-4">042-35313958</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;
