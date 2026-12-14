import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CaseStudy1 from '../../assets/CaseStudy1.png';
import CaseStudy2 from '../../assets/CaseStudy2.png';
import CaseStudy3 from '../../assets/CaseStudy3.png';

function CaseStudy() {
  return (
    <>
      <Container fluid style={{ backgroundColor: '#F1F2FF', padding: '20px' }}>
        <Container>
          <Row>
            <Col lg={6} md={12} className="mb-4 mb-lg-0">
              <img src={CaseStudy1} alt="casestudy" className="img-fluid rounded" />
            </Col>
            <Col lg={6} md={12} className="mb-4 mb-lg-0 d-flex flex-column justify-content-center align-items-center text-center">
              <h1> Website Design for SCFC Canada </h1>
              <p> Born out of a vision, a single-minded objective that puts service before anything else, Swift Clearance and Forwarding Corp. surging forth to deliver the best services in the shipping and logistics scenario. Its meteoric rise stems out of a solid foundation. The management boasts of over 20 years of rich and varied experience in the shipping and freight forwarding industry. </p>
            </Col>
          </Row>
        </Container>
      </Container>

      <Container fluid style={{ backgroundColor: '#F0FFF7', padding: '20px', marginTop: '60px', marginBottom: '60px' }}>
        <Container>
          <Row>
            <Col lg={6} md={12} className="mb-4 mb-lg-0">
              <img src={CaseStudy3} alt="casestudy" className="img-fluid rounded" />
            </Col>
            <Col lg={6} md={12} className="mb-4 mb-lg-0 d-flex flex-column justify-content-center align-items-center text-center">
              <h1> Website Design for SCFC Canada </h1>
              <p> Born out of a vision, a single-minded objective that puts service before anything else, Swift Clearance and Forwarding Corp. surging forth to deliver the best services in the shipping and logistics scenario. Its meteoric rise stems out of a solid foundation. The management boasts of over 20 years of rich and varied experience in the shipping and freight forwarding industry. </p>
            </Col>
          </Row>
        </Container>
      </Container>

      <Container fluid style={{ backgroundColor: '#FFF4F4', padding: '20px' }}>
        <Container>
          <Row>
            <Col lg={6} md={12} className="mb-4 mb-lg-0">
              <img src={CaseStudy2} alt="casestudy" className="img-fluid rounded" />
            </Col>
            <Col lg={6} md={12} className="mb-4 mb-lg-0 d-flex flex-column justify-content-center align-items-center text-center">
              <h1> Website Design for SCFC Canada </h1>
              <p> Born out of a vision, a single-minded objective that puts service before anything else, Swift Clearance and Forwarding Corp. surging forth to deliver the best services in the shipping and logistics scenario. Its meteoric rise stems out of a solid foundation. The management boasts of over 20 years of rich and varied experience in the shipping and freight forwarding industry. </p>
            </Col>
          </Row>
        </Container>
      </Container>
    </>
  );
}

export default CaseStudy;
