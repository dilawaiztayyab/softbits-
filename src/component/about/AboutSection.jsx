import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AboutImg1 from '../../assets/about/AboutImg1.png';
import AboutImg2 from '../../assets/about/AboutImg2.png';
import AboutImg3 from '../../assets/about/AboutImg3.png';

function AboutSection() {
  return (
    <>
      <Container fluid className='bg-light p-5'>
        <Container>
          <Row>
            <h2 className='text-center'>About Softbits</h2>
            <p>
              Our dynamic team of project managers, software and data engineers, web and mobile app developers, digital strategists, creative leads, media managers, and content specialists is dedicated to driving exceptional business growth. We deliver web solutions and IT services that adhere to industry standards and best practices, ensuring a customer-centric approach and a commitment to meeting deadlines with precision.
            </p>
            <p>
              What sets us apart from other digital marketing agencies is our holistic and personalized approach, tailored to each client’s unique needs. We achieve this through in-depth research, data-driven strategies, creative innovation, and an unwavering commitment to delivering high-quality services. To further enhance customer confidence, we <br />provide cost-effective, results-oriented solutions designed to maximize impact and drive success.
            </p>
          </Row>
          <Row className='mt-4'>
            <Col md={4} className='text-center'>
              <img src={AboutImg1} alt='Accelerators of success' className='w-100 mb-3' style={{ height: '220px', objectFit: 'cover' }} />
              <h3>We serve as accelerators of success.</h3>
            </Col>
            <Col md={4} className='text-center'>
              <img src={AboutImg2} alt='Impactful engagements' className='w-100 mb-3' style={{ height: '220px', objectFit: 'cover' }} />
              <h3>We facilitate impactful engagements.</h3>
            </Col>
            <Col md={4} className='text-center'>
              <img src={AboutImg3} alt='Wide range of clients' className='w-100 mb-3' style={{ height: '220px', objectFit: 'cover' }} />
              <h3>We support a wide range of clients.</h3>
            </Col>
          </Row>
        </Container>
      </Container>
    </>
  );
}

export default AboutSection;
