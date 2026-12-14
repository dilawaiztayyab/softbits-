import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Img5 from '../../assets/Img5.png';
import Img6 from '../../assets/Img6.png';
import Img7 from '../../assets/Img7.png';
import Img8 from '../../assets/Img8.png';
import Img9 from '../../assets/Img9.png';

function CustomerReviews() {
  return (
    <Container className='my-5'>
      <Row className='text-center justify-content-center'>
        <Col md={8} lg={6}>
          <h1>Why customers love working with us</h1>
          <p className='text-muted'>
            Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else.
          </p>
        </Col>
      </Row>

      <Row className="justify-content-center pt-4">
        <Col lg={9} md={10}>
          <Row xs={1} sm={2} md={5} className="g-3 justify-content-center">
            <Col>
              <Card className="border-0 text-center">
                <Card.Img variant="top" src={Img5} className="rounded" />
                <Card.Body className="px-0">
                  <h6 className='text-muted fw-bold'>Romina De Silva</h6>
                  <Card.Text className='text-muted'>Jannat Cosmetics</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="border-0 text-center">
                <Card.Img variant="top" src={Img6} className="rounded" />
                <Card.Body className="px-0">
                  <h6 className='text-muted fw-bold'>Romina De Silva</h6>
                  <p className='text-muted'>Jannat Cosmetics</p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="border-0 text-center">
                <Card.Img variant="top" src={Img7} className="rounded" />
                <Card.Body className="px-0">
                  <h6 className='text-info fw-bold'>Imran khan</h6>
                  <p className='text-muted'>Software engineer</p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="border-0 text-center">
                <Card.Img variant="top" src={Img8} className="rounded" />
                <Card.Body className="px-0">
                  <h6 className='text-muted fw-bold'>Romina De Silva</h6>
                  <p className='text-muted'>Jannat Cosmetics</p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="border-0 text-center">
                <Card.Img variant="top" src={Img9} className="rounded" />
                <Card.Body className="px-0">
                  <h6 className='text-muted fw-bold'>Romina De Silva</h6>
                  <p className='text-muted'>Jannat Cosmetics</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}

export default CustomerReviews;
