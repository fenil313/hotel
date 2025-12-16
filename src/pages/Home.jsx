import React from 'react';
import { Navbar, Nav, Container, Carousel, Button } from 'react-bootstrap';
import hotel1 from '../images/hotel1.jpg';
import hotel2 from '../images/hotel2.jpg';
import hotel3 from '../images/hotel3.jpg';

function HotelCarousel() {
  return (
    <div>
  

      {/* Carousel */}
      <div style={{ maxWidth: '100%', margin: 0, overflow: 'hidden' }}>
        <Carousel>
          {/* Slide 1 */}
          <Carousel.Item style={{ height: '90vh' }}>
            <div style={{
              height: '100%',
              backgroundImage: `url(${hotel1})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'white',
                textAlign: 'center',
                padding: '0 20px'
              }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Welcome to Our Hotel</h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '700px', marginBottom: '2rem' }}>
                  Experience luxury and comfort in the heart of the city. Our hotel offers the perfect blend of modern amenities and classic elegance.
                </p>
                <Button variant="light" size="lg">Explore Rooms</Button>
              </div>
            </div>
          </Carousel.Item>

          {/* Slide 2 */}
          <Carousel.Item style={{ height: '90vh' }}>
            <div style={{
              height: '100%',
              backgroundImage: `url(${hotel2})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'white',
                textAlign: 'center',
                padding: '0 20px'
              }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Luxury Rooms</h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '700px', marginBottom: '2rem' }}>
                  Indulge in our spacious rooms with stunning views, plush bedding, and premium amenities for a perfect stay.
                </p>
                <Button variant="light" size="lg">View Rooms</Button>
              </div>
            </div>
          </Carousel.Item>

          {/* Slide 3 */}
          <Carousel.Item style={{ height: '90vh' }}>
            <div style={{
              height: '100%',
              backgroundImage: `url(${hotel3})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'white',
                textAlign: 'center',
                padding: '0 20px'
              }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Fine Dining</h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '700px', marginBottom: '2rem' }}>
                  Savor exquisite culinary creations prepared by our award-winning chefs in our elegant restaurant.
                </p>
                <Button variant="light" size="lg">View Menu</Button>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
      </div>
    </div>
  );
}

export default HotelCarousel;