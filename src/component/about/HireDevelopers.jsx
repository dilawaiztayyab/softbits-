import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

function HireDevelopers() {
  return (
    <Container fluid className='bg-light py-4 my-5'>
      <Row className='align-items-center justify-content-center text-center'>
        <Col md={6}>
          <h2 className='mb-0'>
            Hire the best developers and designers around!
          </h2> 
        </Col>
        
        <Col md={4}>
          <Button 
            className='text-white px-4 py-2 mt-3 mt-md-0' 
            style={{ backgroundColor: '#279112', borderColor: '#005994' }}
          >
            Hire Top Developers
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default HireDevelopers;
