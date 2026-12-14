import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AboutImg11 from '../../assets/about/AboutImg11.png';

function Domain() {
  return (
    <Container fluid className='d-flex align-items-center justify-content-center min-vh-100'>
      <Row className='text-center my-4 pb-4 justify-content-center align-items-center w-100'>
        <h3 className='pb-5'>
          Domain & <br /> Web Hosting
        </h3>
        <Col md={6}>
          <h2 Cl>Build the right team to scale</h2>
          <p>
            Finding the perfect hosting and domain solutions isn’t easy. We help you secure reliable, scalable, and high-performance services tailored to your needs—ensuring long-term stability and seamless operations.<br/> Our delivery model helps you cut costs and deliver within budget.<br/>
           <br/> <span className='text-success'>"Softbits quickly identified key improvements in our hosting infrastructure, leading us to expand our scope for better scalability."
       </span>    </p>
        </Col>
        <Col md={5}>
          <img src={AboutImg11} className='img-fluid' />
        </Col>
      </Row>
    </Container>
  );
}

export default Domain;
