import React, { Component } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

class Services extends Component {
  render() {
    return (
      <div style={{ backgroundColor: '#f8f9fa', padding: '5rem 0' }}>
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h6 style={{ 
              color: '#e74c3c', 
              fontWeight: '600', 
              letterSpacing: '1px' 
            }}>
              OUR SERVICES
            </h6>
            <h2 style={{ 
              fontWeight: '700', 
              margin: '1rem 0',
              color: '#2c3e50'
            }}>
              Exceptional Services for You
            </h2>
            <div style={{ 
              height: '4px', 
              width: '80px', 
              backgroundColor: '#e74c3c', 
              margin: '0 auto',
              borderRadius: '2px'
            }}></div>
          </div>

          <Row className="g-4">
            {/* Service 1 */}
            <Col md={6} lg={4}>
              <Card style={{ 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                height: '100%',
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#fff',
                borderTop: '4px solid #e74c3c'
              }}>
                <Card.Body>
                  <Card.Title style={{ 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#2c3e50',
                    fontSize: '1.5rem'
                  }}>
                    Restaurant & Bar
                  </Card.Title>
                  <Card.Text style={{ 
                    color: '#7f8c8d',
                    lineHeight: '1.6'
                  }}>
                    Experience fine dining with our exquisite menu and premium selection of beverages.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Service 2 */}
            <Col md={6} lg={4}>
              <Card style={{ 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                height: '100%',
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#fff',
                borderTop: '4px solid #3498db'
              }}>
                <Card.Body>
                  <Card.Title style={{ 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#2c3e50',
                    fontSize: '1.5rem'
                  }}>
                    Free WiFi
                  </Card.Title>
                  <Card.Text style={{ 
                    color: '#7f8c8d',
                    lineHeight: '1.6'
                  }}>
                    Stay connected with our high-speed internet access available throughout the property.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Service 3 */}
            <Col md={6} lg={4}>
              <Card style={{ 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                height: '100%',
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#fff',
                borderTop: '4px solid #2ecc71'
              }}>
                <Card.Body>
                  <Card.Title style={{ 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#2c3e50',
                    fontSize: '1.5rem'
                  }}>
                    Bike Rental
                  </Card.Title>
                  <Card.Text style={{ 
                    color: '#7f8c8d',
                    lineHeight: '1.6'
                  }}>
                    Explore the city at your own pace with our convenient bike rental service.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Service 4 */}
            <Col md={6} lg={4}>
              <Card style={{ 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                height: '100%',
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#fff',
                borderTop: '4px solid #9b59b6'
              }}>
                <Card.Body>
                  <Card.Title style={{ 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#2c3e50',
                    fontSize: '1.5rem'
                  }}>
                    Swimming Pool
                  </Card.Title>
                  <Card.Text style={{ 
                    color: '#7f8c8d',
                    lineHeight: '1.6'
                  }}>
                    Relax and unwind by our crystal-clear swimming pool with stunning views.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Service 5 */}
            <Col md={6} lg={4}>
              <Card style={{ 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                height: '100%',
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#fff',
                borderTop: '4px solid #f39c12'
              }}>
                <Card.Body>
                  <Card.Title style={{ 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#2c3e50',
                    fontSize: '1.5rem'
                  }}>
                    Free Parking
                  </Card.Title>
                  <Card.Text style={{ 
                    color: '#7f8c8d',
                    lineHeight: '1.6'
                  }}>
                    Complimentary parking available for all our guests during their stay.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Service 6 */}
            <Col md={6} lg={4}>
              <Card style={{ 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                height: '100%',
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#fff',
                borderTop: '4px solid #1abc9c'
              }}>
                <Card.Body>
                  <Card.Title style={{ 
                    fontWeight: '700', 
                    marginBottom: '1rem', 
                    color: '#2c3e50',
                    fontSize: '1.5rem'
                  }}>
                    24/7 Reception
                  </Card.Title>
                  <Card.Text style={{ 
                    color: '#7f8c8d',
                    lineHeight: '1.6'
                  }}>
                    Our friendly staff is available around the clock to assist you with any needs.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }
}

export default Services;