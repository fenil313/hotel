import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../images/logo.png';

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: '#0a1f44',
        color: '#fff',
        padding: '4rem 0 2rem',
        position: 'relative',
      }}
    >
      <Container>
        <Row className="mb-4">
          {/* Logo and Description */}
          <Col lg={4} className="mb-4 mb-lg-0">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                marginBottom: '1.5rem',
              }}
            >
              <img
                src={logo}
                alt="Hotel Logo"
                style={{
                  height: '45px',
                  width: '45px',
                  objectFit: 'contain',
                  marginRight: '12px',
                }}
              />
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  background: 'linear-gradient(90deg, #4a90e2, #6a11cb)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              ></h3>
            </div>
            <p
              style={{
                color: '#d1d5db',
                lineHeight: '1.7',
                maxWidth: '300px',
              }}
            >
              Experience luxury redefined in the heart of Ahmedabad. Your
              perfect stay begins here.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={6} lg={4} className="mb-4 mb-md-0">
            <h5
              style={{
                color: '#fff',
                fontSize: '1.1rem',
                marginBottom: '1.5rem',
                position: 'relative',
                display: 'inline-block',
              }}
            >
              Quick Links
              <span
                style={{
                  content: '""',
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #4a90e2, #6a11cb)',
                  borderRadius: '3px',
                }}
              ></span>
            </h5>

            <ul
              style={{
                padding: 0,
                margin: 0,
                textAlign: 'left',
                listStyle: 'none',
              }}
            >
              <li style={{ marginBottom: '0.8rem' }}>
                <a href="/" style={{ color: '#d1d5db', textDecoration: 'none' }}>
                  Home
                </a>
              </li>

              <li style={{ marginBottom: '0.8rem' }}>
                <a
                  href="/rooms"
                  style={{ color: '#d1d5db', textDecoration: 'none' }}
                >
                  Rooms
                </a>
              </li>

              <li style={{ marginBottom: '0.8rem' }}>
                <a
                  href="/services"
                  style={{ color: '#d1d5db', textDecoration: 'none' }}
                >
                  Services
                </a>
              </li>

              <li style={{ marginBottom: '0.8rem' }}>
                <a
                  href="/about"
                  style={{ color: '#d1d5db', textDecoration: 'none' }}
                >
                  About Us
                </a>
              </li>

              <li style={{ marginBottom: '0.8rem' }}>
                <a
                  href="/contact"
                  style={{ color: '#d1d5db', textDecoration: 'none' }}
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={6} lg={4}>
            <h5
              style={{
                color: '#fff',
                fontSize: '1.1rem',
                marginBottom: '1.5rem',
                position: 'relative',
                display: 'inline-block',
              }}
            >
              Contact Us
              <span
                style={{
                  content: '""',
                  position: 'absolute',
                  bottom: '-8px',
                  left: 0,
                  width: '40px',
                  height: '3px',
                  background: 'linear-gradient(90deg, #4a90e2, #6a11cb)',
                  borderRadius: '3px',
                }}
              ></span>
            </h5>
            <div style={{ color: '#d1d5db' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '1rem',
                }}
              >
                <i
                  className="bi bi-geo-alt-fill"
                  style={{
                    color: '#4a90e2',
                    marginRight: '12px',
                    marginTop: '4px',
                    fontSize: '1.2rem',
                  }}
                ></i>
                <div>
                  <p style={{ margin: 0, lineHeight: '1.6' }}>
                    123 Hotel Street,
                    <br />
                    Ahmedabad, Gujarat 380001
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '0.8rem',
                }}
              >
                <i
                  className="bi bi-telephone-fill"
                  style={{
                    color: '#4a90e2',
                    marginRight: '12px',
                    fontSize: '1.1rem',
                  }}
                ></i>
                <a
                  href="tel:+911234567890"
                  style={{ color: '#d1d5db', textDecoration: 'none' }}
                >
                  +91 12345 67890
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <i
                  className="bi bi-envelope-fill"
                  style={{
                    color: '#4a90e2',
                    marginRight: '12px',
                    fontSize: '1.1rem',
                  }}
                ></i>
                <a
                  href="mailto:infopatang@gmail.com"
                  style={{ color: '#d1d5db', textDecoration: 'none' }}
                >
                  infopatang@gmail.com
                </a>
              </div>
            </div>
          </Col>
        </Row>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            margin: '2rem 0',
          }}
        ></div>

        {/* Copyright */}
        <Row className="align-items-center">
          <Col md={6} className="mb-3 mb-md-0">
            <p
              style={{
                color: '#9ca3af',
                margin: 0,
                fontSize: '0.9rem',
              }}
            >
              &copy; {new Date().getFullYear()} Hotel Patang. All rights
              reserved.
            </p>
          </Col>

          {/* Social Icons */}
          <Col md={6} className="text-md-end">
            <div>
              {['facebook', 'instagram', 'linkedin'].map((social, index) => (
                <a
                  key={index}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#d1d5db',
                    fontSize: '1.2rem',
                    marginLeft: '1rem',
                    transition: 'color 0.3s ease',
                  }}
                >
                  <i className={`bi bi-${social}`}></i>
                </a>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
