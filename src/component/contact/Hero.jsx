import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ContactHero from "../../assets/Contact/ContactHero.png";

function Hero() {
  return (
    <section className="w-100 " style={{ backgroundColor: "#F9F9FF" }}>
      <Container>
        <Row className="mx-auto align-items-center">
          <Col lg={6} md={12} className="mb-4 mb-lg-0">
            <h2 className="mt-5">
              Contact Us Get in touch if you need help with a project
            </h2>
            <p className="pt-3">
              At Softbits, your satisfaction is our priority. That’s why we provide dedicated customer support to address your questions and concerns. Reach out to us, and we guarantee a swift and helpful response.
            </p>
          </Col>
          <Col lg={6} md={12} className="text-center">
            <img
              src={ContactHero}
              alt="Hero Banner"
              className="img-fluid rounded"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
