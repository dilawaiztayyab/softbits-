import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Logo from '../assets//logo.png';
import {Link } from "react-router-dom";
function TopBar() {
  return (
    <Navbar expand="lg" className="bg-body-dark shadow-sm">
      <Container fluid className="px-4 px-md-5" style={{ fontSize: '15px' }}>
        <Link to="/">
          <img 
            src={Logo} 
            alt="Company Logo" 
            style={{ height: '120px', width: 'auto' }} 
          />
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto gap-5">
            <Link to="/" className="text-secondary text-decoration-none">Home</Link>
<Link to="/about" className="text-secondary text-decoration-none">About</Link>
<Link to="/services" className="text-secondary text-decoration-none">Services</Link>
<Link to="/blog" className="text-secondary text-decoration-none">Blog</Link>
<Link to="/contact" className="text-secondary text-decoration-none">Contact</Link>

          </Nav>
           <Button 
            className='text-white' 
            style={{ backgroundColor: '#005994', borderColor: '#005994' }}
          >
            Request A Quote
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default TopBar;
