import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import ContactMap from '../../assets/contact/ContactMap.png';

function ContactForm() {
  return (
    <Container className='my-5'>
      <Row className="justify-content-center g-0">
        <Col md={4}>
          <Card className="shadow-lg border-0 p-4 rounded-0 h-100 d-flex flex-column justify-content-center">
            <h1 className="mb-4">Keep In Touch</h1>
            <Form>
              <Form.Group className="mb-3" controlId="formGroupName">
                <Form.Label className="mb-0">Your Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" size="sm" className="border-0 border-bottom border-dark rounded-0 shadow-none px-0 py-1 bg-transparent" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGroupEmail">
                <Form.Label className="mb-0">Your Email</Form.Label>
                <Form.Control type="email" placeholder="Enter email" size="sm" className="border-0 border-bottom border-dark rounded-0 shadow-none px-0 py-1 bg-transparent" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGroupPassword">
                <Form.Label className="mb-0">Password</Form.Label>
                <Form.Control type="password" placeholder="Password" size="sm" className="border-0 border-bottom border-dark rounded-0 shadow-none px-0 py-1 bg-transparent" />
              </Form.Group>

              <Form.Group className="mb-2" controlId="formGroupMessage">
                <Form.Label className="mb-0">Your Message</Form.Label>
                <Form.Control as="textarea" rows={1} placeholder="Write your message" className="border-0 border-bottom border-dark rounded-0 shadow-none px-0 py-1 bg-transparent" />
              </Form.Group>
            </Form>
          </Card>
        </Col>

        <Col md={5}>
          <img src={ContactMap} alt="My Image" className="w-100 h-100" style={{ objectFit: 'cover' }} />
        </Col>
      </Row>
    </Container>
  );
}

export default ContactForm;
