
import { Container, Row, Col, Card, Carousel } from 'react-bootstrap';

import Group from '../../assets/Group.png';
import Group1 from '../../assets/Group1.png';
import Group2 from '../../assets/Group2.png';

function Services() {
  const servicesData = [
    {
      id: 1,
      title: 'Mobile App Development',
      description: 'A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.',
      img: Group,
    },
    {
      id: 2,
      title: 'Web Design & Development',
      description: 'A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.',
      img: Group1,
    },
    {
      id: 3,
      title: 'Web Design & Development',
      description: 'A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.',
      img: Group2,
    },
  ];

  return (
    <section className="py-5 bg-light" id="services">
      <Container>

        <div className="text-center mb-5">
          <h2 className="fw-bold">Services we offer</h2>
        </div>

        <Carousel 
          indicators={true}
          controls={true}
          interval={3000}
        >
          {[1, 2, 3].map((slide) => (
            <Carousel.Item key={slide}>
              <Row className="g-4 pb-4">

                {servicesData.map((service) => (
                  <Col key={service.id} lg={4} md={6} sm={12}>
                    <Card className="h-100 shadow-sm border-0 text-center p-3">

                      <Card.Img
                        variant="top"
                        src={service.img}
                        style={{
                          height: '90px',
                          width: '60px',
                          display: 'block',
                          margin: '0 auto'
                        }}
                      />

                      <Card.Body className="d-flex flex-column">
                        <Card.Title className="fw-bold mb-3">
                          {service.title}
                        </Card.Title>

                        <Card.Text className="text-muted mb-4">
                          {service.description}
                        </Card.Text>
                      </Card.Body>

                    </Card>
                  </Col>
                ))}

              </Row>
            </Carousel.Item>
          ))}
        </Carousel>

      </Container>
    </section>
  );
}

export default Services;
