import { Container, Row, Col, Card } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSitemap,
  faMagnifyingGlassChart,
  faLaptopCode,
  faClipboardCheck
} from "@fortawesome/free-solid-svg-icons";

const DesignProcess = () => {
  const steps = [
    {
      icon: faSitemap,
      title: "Connect",
      description:
        "A clear knowledge of client's requirements helps us exercise our efforts in the right direction. All our efforts are dedicated towards the business growth and success of our clients.",
      offset: false
    },
    {
      icon: faMagnifyingGlassChart,
      title: "Industry Research",
      description:
        "Our designers follow a data-driven approach to find what would work for your business and explore latest trends to help your company take the lead in the competitive digital market.",
      offset: true
    },
    {
      icon: faLaptopCode,
      title: "Graphic Designing",
      description:
        "Here comes the most crucial step of implementation of tailored graphic media strategy for producing visuals and graphics that actually speak for your brand even in the most competitive industries!",
      offset: false
    },
    {
      icon: faClipboardCheck,
      title: "Graphics Review & Revisions",
      description:
        "Our creative directors review the final graphics with a keen eye to detail for the content or design issues before sharing on the digital platforms. We ensure that the designed graphics are aligned with the business objectives and goals.",
      offset: true
    }
  ];

  return (
    <section className="py-5 bg-light">
      <Container fluid className="px-4 px-lg-5">
        <Row className="g-4 align-items-start">
          {steps.map((step, index) => (
            <Col
              xs={12}
              md={6}
              lg={3}
              key={index}
              className={step.offset ? "mt-lg-5 pt-lg-4" : ""}
            >
              <Card className="border-0 shadow-sm rounded-3 text-center px-3 py-5 bg-white">
                <Card.Body className="p-0">
                  <div className="mb-4 text-dark">
                    <FontAwesomeIcon icon={step.icon} size="3x" />
                  </div>
                  <Card.Title className="fw-bold text-dark fs-5 mb-3">
                    {step.title}
                  </Card.Title>
                  <Card.Text className="text-secondary small lh-base">
                    {step.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default DesignProcess;



