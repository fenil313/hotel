import React, { Component } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

class Contact extends Component {
  render() {
    return (
      <div style={{ backgroundColor: '#f8f9fa', padding: '5rem 0' }}>
        <Container>
          <h1 className="text-center mb-5" style={{ fontWeight: '700' }}>Contact Us</h1>
          
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '10px', 
            boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
            overflow: 'hidden'
          }}>
            <Row className="g-0">
              {/* Contact Form Column */}
              <Col lg={7} className="p-5">
                <h3 className="mb-4" style={{ color: '#0d6efd' }}>Send us a Message</h3>
                <Form>
                  <Row className="mb-3">
                    <Col md={6} className="mb-3 mb-md-0">
                      <Form.Group controlId="formName">
                        <Form.Label>Your Name</Form.Label>
                        <Form.Control 
                          type="text" 
                          placeholder="Enter your name" 
                          style={{ 
                            padding: '0.75rem', 
                            border: '1px solid #dee2e6',
                            borderRadius: '5px'
                          }}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="formEmail">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control 
                          type="email" 
                          placeholder="Enter your email" 
                          style={{ 
                            padding: '0.75rem', 
                            border: '1px solid #dee2e6',
                            borderRadius: '5px'
                          }}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3" controlId="formSubject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter subject" 
                      style={{ 
                        padding: '0.75rem', 
                        border: '1px solid #dee2e6',
                        borderRadius: '5px'
                      }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formMessage">
                    <Form.Label>Message</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={4} 
                      placeholder="Type your message here..." 
                      style={{ 
                        padding: '0.75rem', 
                        border: '1px solid #dee2e6',
                        borderRadius: '5px'
                      }}
                    />
                  </Form.Group>

                  <Button 
                    variant="primary" 
                    type="submit" 
                    style={{ 
                      backgroundColor: '#0d6efd', 
                      border: 'none', 
                      padding: '0.75rem 2rem',
                      fontWeight: '500',
                      width: '100%'
                    }}
                  >
                    Send Message
                  </Button>
                </Form>
              </Col>

              {/* Contact Info Column with Image */}
              <Col lg={5} className="p-5" style={{ 
                backgroundImage: 'linear-gradient(rgba(13, 110, 253, 0.9), rgba(13, 110, 253, 0.9))', 
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <div style={{ maxWidth: '400px', margin: '0 auto' }}>
                  <h3 className="mb-4">Contact Information</h3>
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-geo-alt-fill me-3" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <h5 style={{ margin: 0 }}>Our Location</h5>
                        <p style={{ margin: '0.25rem 0 0', opacity: '0.9' }}>123 Hotel Street, Ahmedabad</p>
                      </div>
                    </div>
                    
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-telephone-fill me-3" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <h5 style={{ margin: 0 }}>Phone Number</h5>
                        <p style={{ margin: '0.25rem 0 0', opacity: '0.9' }}>911 934 567 8900</p>
                      </div>
                    </div>
                    
                    <div className="d-flex align-items-center">
                      <i className="bi bi-envelope-fill me-3" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <h5 style={{ margin: 0 }}>Email Address</h5>
                        <p style={{ margin: '0.25rem 0 0', opacity: '0.9' }}>infopatang@gmail.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h5 className="mb-3">Follow Us</h5>
                    <div>
                      <a href="#" className="text-white me-3" style={{ fontSize: '1.5rem' }}>
                        <i className="bi bi-facebook"></i>
                      </a>
                  
                      <a href="#" className="text-white me-3" style={{ fontSize: '1.5rem' }}>
                        <i className="bi bi-instagram"></i>
                      </a>
                      <a href="#" className="text-white" style={{ fontSize: '1.5rem' }}>
                        <i className="bi bi-linkedin"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </div>
    );
  }
}

export default Contact;