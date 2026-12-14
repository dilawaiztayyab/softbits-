import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import HeroImg from '../../assets/HeroImg.png';

function Hero() {
  return (
    <Container className='mt-5'>
      <Row className='mx-auto'>
        <Col lg={6} md={12} className="mb-4 mb-lg-0">
        <h1 className='fw-light pb-3'>
            Great <span className='fw-bold' style={{ color: '#7FB958' }}>Product</span> is<br/>
   <span className='fw-bold'> built by great</span> <span  className='fw-bold' style={{ color: '#378564' }}>teams</span>
        </h1>
        <p>
            At Softbits, we optimize digital solutions to accelerate your business growth through
          cutting-edge digital marketing services. Our expertise ensures increased revenue and a
          strong online presence. As a leading digital marketing agency, we specialize in strategizing,
        developing, and executing robust and reliable web solutions and marketing systems to drive
        your business success.
        </p>
        
        
        
        
        
        </Col>
         <Col lg={6} md={12} className="text-center">
          <img 
              src={HeroImg} 
              alt="Hero Banner" 
              className="img-fluid rounded" 
            />
         </Col>
      </Row>
    </Container>
  );
}

export default Hero;