import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Team1 from '../../assets/Team1.png';
import Team2 from '../../assets/Team2.png';
import Team3 from '../../assets/Team3.png';

function Team() {
    return (
        <Container>
            <Row className='mx-auto my-5 align-items-center'>
                <Col lg={6} md={12} className="mb-4 mb-lg-0">
                    <h1>
                        Build the right team to scale
                    </h1>
                    <p>
                        Finding the right talent is not easy. We help you find the talent
                        that suits your needs, follows your processes, and sticks with
                        you long term not the case with freelancers
                        Our delivery model helps you cut costs and deliver within
                        budget.

                        "Simform is quick to identify larger problem with the
                        Software so we decided to expand our scope to build
                        new modules"
                    </p>





                </Col>
                <Col lg={6} md={12} className="text-center">
                    <img
                        src={Team1}
                        alt="Hero Banner"
                        className="img-fluid rounded"
                    />
                </Col>
            </Row>

            <Row className='mx-auto my-5 align-items-center'>
                <Col lg={6} md={12} className="mb-4 mb-lg-0">
                      <img
                        src={Team2}
                        alt="Hero Banner"
                        className="img-fluid rounded"
                    />
                </Col>
                <Col lg={6} md={12} className="text-center">
                       <h1>
                        Build the right team to scale
                    </h1>
                    <p>
                        Finding the right talent is not easy. We help you find the talent
                        that suits your needs, follows your processes, and sticks with
                        you long term not the case with freelancers
                        Our delivery model helps you cut costs and deliver within
                        budget.

                        "Simform is quick to identify larger problem with the
                        Software so we decided to expand our scope to build
                        new modules"
                    </p>
                </Col>
            </Row>

              <Row className='mx-auto my-5 align-items-center'>
                <Col lg={6} md={12} className="mb-4 mb-lg-0">
                    <h1>
                        Build the right team to scale
                    </h1>
                    <p>
                        Finding the right talent is not easy. We help you find the talent
                        that suits your needs, follows your processes, and sticks with
                        you long term not the case with freelancers
                        Our delivery model helps you cut costs and deliver within
                        budget.

                        "Simform is quick to identify larger problem with the
                        Software so we decided to expand our scope to build
                        new modules"
                    </p>





                </Col>
                <Col lg={6} md={12} className="text-center">
                    <img
                        src={Team3}
                        alt="Hero Banner"
                        className="img-fluid rounded"
                    />
                </Col>
            </Row>
        </Container>
    );
}

export default Team;