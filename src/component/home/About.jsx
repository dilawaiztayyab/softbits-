import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AboutImg from "../../assets/AboutImg.png";

function About() {
  return (
    <Container>
      <Row className='my-5 d-flex align-items-center justify-contnt-center gap-5 mx-auto'>
        <Col lg={5} md={12} className="mb-4 mb-lg-0">
        <h1>
           Leading companies trust us
            to develop software
        </h1>
        <p>
            We add <span className='text-success' >development capacity </span> to tech teams. Our value isn’t
          limited to building teams but is equally distributed across the
           project lifecycle. We are a custom software development
        company that guarantees the successful delivery of your
         project.
        </p>
        
        
        
        
        </Col>
         <Col lg={6} md={12} className="text-center">
          <img 
              src={AboutImg} 
              alt="Hero Banner" 
              className="img-fluid rounded" 
            />
         </Col>
      </Row>
    </Container>
  );
}

export default About;