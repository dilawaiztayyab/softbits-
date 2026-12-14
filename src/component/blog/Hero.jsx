import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import BlogHero from "../../assets/Blog/BlogHero.png";

function Hero() {
  return (
    <Container className='mt-5'>
      <Row className='mx-auto'>
        <Col lg={6} md={12} className="mb-4 mb-lg-0">
          <h2 className='mt-5'>
            Boost Your Global Presence with Expert <span className='text-success'> Digital Marketing </span> Strategies
          </h2>
          <p className='pt-3'>
            In today’s digital era, establishing a strong global presence is no longer an option—it’s a necessity. At Softbits, we specialize in strategic digital marketing solutions that help businesses expand beyond borders, reaching the right audience at the right time.
          </p>



        </Col>
        <Col lg={6} md={12} className="text-center">
          <img
            src={BlogHero}
            alt="Hero Banner"
            className="img-fluid rounded"
          />
        </Col>
      </Row>
    </Container>
  );
}

export default Hero;