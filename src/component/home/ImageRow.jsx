import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Img1 from '../../assets/img1.png';
import Img2 from '../../assets/img2.png';
import Img3 from '../../assets/img3.png';
import Img4 from '../../assets/img4.png';

function ImageRow() {
  return (
    <Container fluid className='my-5 bg-light p-4'>
      <Container>
        <Row>
          <Col xs={12} md={2}>
            <Image src={Img1} fluid rounded />
          </Col>
          <Col xs={12} md={2}>
            <Image src={Img2} fluid rounded />
          </Col>
          <Col xs={12} md={2}>
            <Image src={Img3} fluid rounded />
          </Col>
          <Col xs={12} md={2}>
            <Image src={Img4} fluid rounded />
          </Col>
          <Col xs={12} md={2}>
            <Image src={Img2} fluid rounded />
          </Col>
          <Col xs={12} md={2}>
            <Image src={Img1} fluid rounded />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default ImageRow;
