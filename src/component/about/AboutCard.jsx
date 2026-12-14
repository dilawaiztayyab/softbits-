
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaBullseye, FaLightbulb } from 'react-icons/fa';

function AboutCard() {
  return (
    <Container className="d-flex justify-content-center align-items-center my-5">
      <Row className="justify-content-center w-100 gap-2">

        <Col md={5} className="text-white p-4 rounded-4 text-center" style={{ backgroundColor: '#08649a' }}>
          
          <FaBullseye size={120} className="mb-3" />

          <h3>Our Mission</h3>
          <p>
            To promote data-driven solutions, escaping ad 
            hoc-based solutions as we deal with
            the complexities of cyberspace while delivering
            meaningful branding, marketing, and
            web solutions to businesses anywhere in 
            the country.
          </p>
        </Col>

        <Col md={5} className="text-white p-4 rounded-4 text-center" style={{ backgroundColor: '#82cc16' }}>
          
          <FaLightbulb size={120} className="mb-3" />

          <h3>Our Vission</h3>
          <p>
            To be the leading marketing agency in the country and an elite provider of
            marketing and web solutions. With the internal
            capabilities to execute the full
            spectrum of global marketing efforts for any 
            client (e.g., ATL, BTL, TTL
            marketing, sales, software).
          </p>
        </Col>

      </Row>
    </Container>
  );
}

export default AboutCard;
