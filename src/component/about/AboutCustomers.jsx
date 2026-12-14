import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AboutImg4 from '../../assets/about/AboutImg4.png';
import AboutImg5 from '../../assets/about/AboutImg5.png';
import AboutImg6 from '../../assets/about/AboutImg6.png';
import AboutImg7 from '../../assets/about/AboutImg7.png';
import AboutImg8 from '../../assets/about/AboutImg8.png';
import AboutImg9 from '../../assets/about/AboutImg9.png';

function AboutCustomers() {
  return (

    <Container fluid className='p-4'>
        <Row className='pb-4'>
            <p className='text-center'>Our Customers</p>
            <h4 className='text-center'>
Serving a Diverse Range of <br/> Clients with Tailored <br/> Solutions</h4>
        </Row>
      {[1, 2, 3, 4].map((item) => (
        <Row key={item}>
          <Col><img src={AboutImg4} alt="" /></Col>
          <Col><img src={AboutImg5} alt="" /></Col>
          <Col><img src={AboutImg6} alt="" /></Col>
          <Col><img src={AboutImg7} alt="" /></Col>
          <Col><img src={AboutImg8} alt="" /></Col>
          <Col><img src={AboutImg9} alt="" /></Col>
        </Row>
      ))}
    </Container>
  );
}

export default AboutCustomers;
