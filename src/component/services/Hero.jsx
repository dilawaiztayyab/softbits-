import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ServicesImg1 from "../../assets/services/ServicesImg1.png";
import Button from 'react-bootstrap/Button';


function Hero() {
    return (
        <Container className='mt-5'>
            <Row className='mx-auto'>
                <Col lg={7} md={12} className="mb-4 mb-lg-0">
                    <h2 className='mt-5'>
                        Top-notch <span className='text-success'>Graphic Design</span><br/> Services in Pakistan          </h2>
                    <p className='pt-4'>
                        Whether you’re a small business or a large enterprise, it’s important that your online presence doesn’t just look
                        good but is also innovative and aesthetically pleasing. Contact us right away for premium graphic design services
                        in Islamabad!          </p>
                    
                      <Button 
            className='text-white mt-3' 
            style={{ backgroundColor: '#005994', borderColor: '#005994' }}
          >
           Let's Get Started!
          </Button>


                </Col>
                <Col lg={5} md={12} className="text-center">
                    <img
                        src={ServicesImg1}
                        alt="image"
                        className="img-fluid rounded"
                    />
                </Col>
            </Row>
        </Container>
    );
}

export default Hero;