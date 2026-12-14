import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import HeroImg1 from "../../assets/about/HeroImg1.png";

function Hero() {
  return (
    <Container className='mt-5'>
      <Row className='mx-auto mt-5'>
        <Col lg={6} md={12} className="mb-4 mb-lg-0">
        <h2>
            We enhance your business's global
           reach with strategic digital
            marketing
        </h2>
        <p className='pt-4'>
            At Softbits, we optimize digital solutions to accelerate your business growth through
          cutting-edge digital marketing services. Our expertise ensures increased revenue and a
          strong online presence. As a leading digital marketing agency, we specialize in strategizing,
        developing, and executing robust and reliable web solutions and marketing systems to drive
        your business success.
        </p>
        
        
        
        </Col>
         <Col lg={6} md={12} className="text-center">
          <img 
              src={HeroImg1} 
              alt="Hero Banner" 
              className="img-fluid rounded" 
            />
         </Col>
      </Row>
    </Container>
  );
}

export default Hero;