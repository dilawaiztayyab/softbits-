import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Rectangle10 from '../../assets//Rectangle10.png';
import Rectangle11 from '../../assets//Rectangle11.png';
import Rectangle12 from '../../assets//Rectangle12.png';
import Rectangle13 from '../../assets//Rectangle13.png';
import Rectangle14 from '../../assets//Rectangle14.png';

function Resources() {
  return (
    <Container fluid className="px-4 my-5 py-3">
      <Row>
        <Col  className="text-center">
          <h6>Featured</h6>
          <h1>Resources</h1>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col md={6} lg>
          <img src={Rectangle10} alt="Rectangle" className="img-fluid" />
          <p>
            How to Build a Scalable  Application
            up to 1 Million Users  on AWS
          </p>
          <div>
            <a href="#" className="read-more-link">
              Read More <span>→</span>
            </a>
          </div>
        </Col>

        <Col md={6} lg>
          <img src={Rectangle11} alt="Rectangle" className="img-fluid" />
          <p>
            How to Build a Scalable  Application
            up to 1 Million Users  on AWS
          </p>
          <div>
            <a href="#" className="read-more-link">
              Read More <span>→</span>
            </a>
          </div>
        </Col>

        <Col md={6} lg>
          <img src={Rectangle12} alt="Rectangle" className="img-fluid" />
          <p>
            How to Build a Scalable<br /> Application
            up to 1 Million Users<br /> on AWS
          </p>
          <div>
            <a href="#" className="read-more-link">
              Read More <span>→</span>
            </a>
          </div>
        </Col>

        <Col md={6} lg>
          <img src={Rectangle13} alt="Rectangle" className="img-fluid" />
          <p>
            How to Build a Scalable  Application
            up to 1 Million Users  on AWS
          </p>
          <div>
            <a href="#" className="read-more-link">
              Read More <span>→</span>
            </a>
          </div>
        </Col>

        <Col md={6} lg>
          <img src={Rectangle14} alt="Rectangle" className="img-fluid" />
          <p>
            How to Build a Scalable  Application
            up to 1 Million Users on AWS
          </p>
          <div>
            <a href="#" className="read-more-link">
              Read More <span>→</span>
            </a>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Resources;
