import React, { Component } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import room1 from '../images/room1.jpg';
import room2 from '../images/room2.jpg';
import room3 from '../images/room3.jpg';

class Room extends Component {
  render() {
    return (
      <div style={{ backgroundColor: '#f8f9fa', padding: '3rem 0' }}>
        <Container>
          <h1 style={{ 
            textAlign: 'center', 
            fontWeight: 'bold', 
            marginBottom: '3rem',
            color: '#212529'
          }}>
            Our Rooms & Suites
          </h1>
          
          <Row className="g-4">
            {/* Room 1 */}
            <Col md={4}>
              <Card style={{ 
                width: '100%', 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease'
              }}>
                <Card.Img 
                  variant="top" 
                  src={room1} 
                  style={{
                    height: '250px',
                    objectFit: 'cover',
                    borderTopLeftRadius: '10px',
                    borderTopRightRadius: '10px'
                  }}
                />
                <Card.Body>
                  <Card.Title>Deluxe Room</Card.Title>
                  <Card.Text>
                    Spacious room with a king-size bed and city view. Perfect for couples and business travelers.
                  </Card.Text>
                  <div className="mb-3">
                    <h5 className="text-primary">₹5,999 <small className="text-muted">per night</small></h5>
                  </div>
                  <Button variant="primary" className="w-100">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Room 2 */}
            <Col md={4}>
              <Card style={{ 
                width: '100%', 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease'
              }}>
                <Card.Img 
                  variant="top" 
                  src={room2} 
                  style={{
                    height: '250px',
                    objectFit: 'cover',
                    borderTopLeftRadius: '10px',
                    borderTopRightRadius: '10px'
                  }}
                />
                <Card.Body>
                  <Card.Title>Executive Suite</Card.Title>
                  <Card.Text>
                    Luxurious suite with separate living area, work desk, and premium amenities.
                  </Card.Text>
                  <div className="mb-3">
                    <h5 className="text-primary">₹8,999 <small className="text-muted">per night</small></h5>
                  </div>
                  <Button variant="primary" className="w-100">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Room 3 */}
            <Col md={4}>
              <Card style={{ 
                width: '100%', 
                border: 'none',
                borderRadius: '10px',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease'
              }}>
                <Card.Img 
                  variant="top" 
                  src={room3} 
                  style={{
                    height: '250px',
                    objectFit: 'cover',
                    borderTopLeftRadius: '10px',
                    borderTopRightRadius: '10px'
                  }}
                />
                <Card.Body>
                  <Card.Title>Presidential Suite</Card.Title>
                  <Card.Text>
                    Our most luxurious accommodation with a king-size bed, jacuzzi, and panoramic city views.
                  </Card.Text>
                  <div className="mb-3">
                    <h5 className="text-primary">₹14,999 <small className="text-muted">per night</small></h5>
                  </div>
                  <Button variant="primary" className="w-100">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }
}

export default Room;