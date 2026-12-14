import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import ServicesImg3 from '../../assets/services/ServicesImg3.png';

function CreativeDesign() {
  return (
    <Container>
      <Row>
        <h2>Our Creative Graphic Designing Process</h2>
        <p>At Softbits, we provide you with distinct small business graphic design services and come up with eye-catching designs. Let our professional graphic designers take the pain out of your</p>
         <img src={ServicesImg3}/>
      </Row>
    </Container>
  );
}

export default CreativeDesign;