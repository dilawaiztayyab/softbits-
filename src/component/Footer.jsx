import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Logo from '../assets//Logo.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
    return (
        <Container fluid className='my-4 py-4 px-5'>
            <Row className='g-4'>
                <Col xs={12} md={3}>
                    <div>
                        <img src={Logo} alt="SoftBits Logo" />
                        <p style={{ color: 'grey', fontSize: '14px', marginTop: '12px' }}>
                            Lorem Ipsum is simply dummy text of the
                            printing and typesetting industry.
                        </p>
                    </div>
                </Col>

                <Col xs={12} md={3}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <h3>Links</h3>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>About Us</a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>Services</a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>Case Study</a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>How it Works</a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>Blog</a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>Career</a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '14px' }}>Areas we Serve</a>
                    </div>
                </Col>

                <Col xs={12} md={3}>
                    <div>
                        <h3>Contact Us</h3>
                        <p style={{ color: 'grey', fontSize: '14px' }}>
                            Lorem Ipsum is simply dummy text of the
                            printing and typesetting industry.
                        </p>
                        <span style={{ color: 'grey', fontSize: '14px' }}>
                            +923183561921
                        </span>
                    </div>
                </Col>

                <Col xs={12} md={3} className='d-flex align-items-end'>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <a href="#" style={{ color: 'grey', fontSize: '18px' }}><FaFacebookF /></a>
                        <a href="#" style={{ color: 'grey', fontSize: '18px' }}><FaTwitter /></a>
                        <a href="#" style={{ color: 'grey', textDecoration: 'none', fontSize: '18px' }}><FaInstagram /></a>
                        <a href="#" style={{ color: 'grey', fontSize: '18px' }}><FaLinkedinIn /></a>
                    </div>
                </Col>
            </Row>
            <hr style={{ marginTop: '50px', borderColor: 'black' }} />

             <Row>
        <Col>
        <p className='text-center text-muted mb-3'>© 2023 Copyright by IK Developers. All rights reserved.</p>
        
        </Col>
      </Row>

        </Container>
    );
}

export default Footer;
