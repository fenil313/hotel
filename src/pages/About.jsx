import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import aboutImage1 from '../images/about1.jpg'; 
import aboutImage2 from '../images/about2.jpg'; 
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
      <Container>
        {/* Hero Section */}
        <Row className="align-items-center mb-5">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h1 className="display-4 fw-bold mb-4">About Our Hotel</h1>
            <p className="lead text-muted mb-4">
              Experience the perfect blend of luxury, comfort, and exceptional service at our hotel.
            </p>
            <Button variant="primary" size="lg" className="px-4">
              Explore More
            </Button>
          </Col>
          <Col lg={6}>
            <img
              src={aboutImage1}
              alt="Luxury Hotel"
              className="img-fluid rounded shadow"
              style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
            />
          </Col>
        </Row>

        {/* Our Story */}
        <Row className="py-5 align-items-center">
          <Col lg={6} className="order-lg-2 mb-4 mb-lg-0">
            <h2 className="fw-bold mb-4">Our Story</h2>
            <p className="text-muted mb-4">
              Founded in 2010, our hotel has been providing exceptional hospitality services to guests from around the world. 
              What started as a small boutique hotel has now grown into one of the most prestigious hospitality brands.
            </p>
            <p className="text-muted">
              Our commitment to excellence and attention to detail has earned us numerous awards and a loyal customer base.
            </p>
          </Col>
          <Col lg={6} className="order-lg-1">
            <img
              src={aboutImage2}
              alt="Hotel Interior"
              className="img-fluid rounded shadow"
              style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
            />
          </Col>
        </Row>

      
      </Container>
    </div>
  );
}

export default About;