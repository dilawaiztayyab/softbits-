import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptopCode, faCube, faPenNib } from "@fortawesome/free-solid-svg-icons";

const DesignServices = () => {
  const services = [
    {
      icon: faLaptopCode,
      title: "2D Animations",
      description:
        "Each project is unique, so let us know what you're looking for. We are here to provide you with highly customizable video animation services so that you can get exactly what you need. Our skilled team takes your idea and turns it into a 2D animated story. The experienced animators at CXS have got all the necessary skill sets and work with you to create an animated story that captures the attention of your audience and keeps them entertained."
    },
    {
      icon: faCube,
      title: "3D Animations",
      description:
        "Creating 3 dimensional animation is a complicated process as it requires a lot of time, skills, and knowledge. Our team of animators can create amazing 3D animations for your brand or company in the shortest time possible. We have been creating awe-inspiring animations for businesses helping them generate more engagements and leads then they initially expected."
    },
    {
      icon: faPenNib,
      title: "Logos",
      description:
        "What if there was a way to make your logo designs easier, more cost-effective, and more on-brand? What if you get a logo with complex design concepts without much hassle? This is what we do at our company! We have a team of talented graphic designers who will help you accomplish your goals and provide your business with the matchless depiction of your brand in the market."
    },
    {
      icon: faLaptopCode,
      title: "2D Animations",
      description:
        "Each project is unique, so let us know what you're looking for. We are here to provide you with highly customizable video animation services so that you can get exactly what you need. Our skilled team takes your idea and turns it into a 2D animated story. The experienced animators at CXS have got all the necessary skill sets and work with you to create an animated story that captures the attention of your audience and keeps them entertained."
    },
    {
      icon: faCube,
      title: "3D Animations",
      description:
        "Creating 3 dimensional animation is a complicated process as it requires a lot of time, skills, and knowledge. Our team of animators can create amazing 3D animations for your brand or company in the shortest time possible. We have been creating awe-inspiring animations for businesses helping them generate more engagements and leads then they initially expected."
    },
    {
      icon: faPenNib,
      title: "Logos",
      description:
        "What if there was a way to make your logo designs easier, more cost-effective, and more on-brand? What if you get a logo with complex design concepts without much hassle? This is what we do at our company! We have a team of talented graphic designers who will help you accomplish your goals and provide your business with the matchless depiction of your brand in the market."
    },
    {
      icon: faLaptopCode,
      title: "2D Animations",
      description:
        "Each project is unique, so let us know what you're looking for. We are here to provide you with highly customizable video animation services so that you can get exactly what you need. Our skilled team takes your idea and turns it into a 2D animated story. The experienced animators at CXS have got all the necessary skill sets and work with you to create an animated story that captures the attention of your audience and keeps them entertained."
    },
    {
      icon: faCube,
      title: "3D Animations",
      description:
        "Creating 3 dimensional animation is a complicated process as it requires a lot of time, skills, and knowledge. Our team of animators can create amazing 3D animations for your brand or company in the shortest time possible. We have been creating awe-inspiring animations for businesses helping them generate more engagements and leads then they initially expected."
    },
    {
      icon: faPenNib,
      title: "Logos",
      description:
        "What if there was a way to make your logo designs easier, more cost-effective, and more on-brand? What if you get a logo with complex design concepts without much hassle? This is what we do at our company! We have a team of talented graphic designers who will help you accomplish your goals and provide your business with the matchless depiction of your brand in the market."
    }
  ];

  return (
    <section className="py-5">
      <Container fluid className="px-4 px-lg-5">
        <Row className="gy-5 gx-4">
          {services.map((item, index) => (
            <Col xs={12} md={6} lg={4} key={index}>
              <div className="d-flex align-items-start gap-3">
                <div className="flex-shrink-0 pt-1">
                  <FontAwesomeIcon icon={item.icon} className="fs-1 text-dark" />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-2">{item.title}</h5>
                  <p className="text-secondary small lh-base mb-0">
                    {item.description}
                  </p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default DesignServices;
