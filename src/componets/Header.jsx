import React from 'react';
import { Container, Nav, Navbar, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../images/logo.png";

function Header() {
  const menuItems = ['Home',  'About','Rooms', 'Services' , 'Contact'];

  return (
    <Navbar expand="lg" className="py-2" style={{ 
      backgroundColor: '#1a237e',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }} sticky="top">
      <Container>
        <Navbar.Toggle 
          aria-controls="main-nav" 
          className="border-0"
          style={{ color: 'white' }}
        >
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>

        <Navbar.Brand href="/" className="mx-auto">
          <img
            src={logo}
            alt="Luxury Hotel"
            style={{ 
              height: "50px",
              maxWidth: "180px",
              transition: 'all 0.3s ease'
            }}
            className="hover-scale"
          />
        </Navbar.Brand>

        <Navbar.Collapse id="main-nav">
          <Nav className="mx-auto">
            {menuItems.map((item) => (
              <NavLink key={item} item={item} />
            ))}
          </Nav>
          <div className="d-flex justify-content-center mt-3 mt-lg-0">
            <Button 
              variant="outline-light" 
              className="me-2"
              style={buttonStyle}
            >
              Sign In
            </Button>
            <Button 
              variant="warning" 
              className="text-white"
              style={{...buttonStyle, backgroundColor: '#ff9800', border: 'none'}}
            >
              Book Now
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>

      <style jsx>{`
        .hover-scale:hover {
          transform: scale(1.05);
        }
        .nav-link {
          position: relative;
          margin: 0 8px;
          padding: 8px 12px;
          color: white !important;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .nav-link:hover {
          color: #ffc107 !important;
        }
        .nav-link:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background-color: #ffc107;
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }
        .nav-link:hover:after {
          width: 60%;
        }
        @media (max-width: 991.98px) {
          .navbar-collapse {
            text-align: center;
            padding: 20px 0;
          }
          .nav-link {
            padding: 12px 0;
            display: block;
          }
        }
      `}</style>
    </Navbar>
  );
}

const NavLink = ({ item }) => (
  <Nav.Link href={`#${item.toLowerCase()}`}>
    {item}
  </Nav.Link>
);

const buttonStyle = {
  borderRadius: '30px',
  fontWeight: '500',
  padding: '8px 20px',
  transition: 'all 0.3s ease',
  whiteSpace: 'nowrap'
};

export default Header;