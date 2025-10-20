import React from 'react';
import { Offcanvas, ListGroup, Image, Button, Row, Col } from 'react-bootstrap';

export default function CartDrawer({ show, onHide, items = [] }) {
  // Calculate total price
  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.price * item.qty), 0).toFixed(2);
  };

  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Your Shopping Cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column">
        {items.length === 0 ? (
          <div className="text-center my-5">
            <i className="bi bi-cart-x" style={{ fontSize: '3rem', color: '#6c757d' }}></i>
            <p className="text-muted mt-3">Your cart is empty</p>
            <Button variant="primary" onClick={onHide}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ListGroup variant="flush" className="flex-grow-1">
              {items.map(item => (
                <ListGroup.Item key={item.id} className="d-flex align-items-center py-3">
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    rounded 
                    width={60} 
                    height={60} 
                    className="me-3"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-medium">{item.title}</div>
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <small className="text-muted">Qty: {item.qty}</small>
                      <div className="fw-bold">${item.price}</div>
                    </div>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
            
            {/* Cart Summary */}
            <div className="border-top pt-3 mt-3">
              <Row className="mb-2">
                <Col>
                  <span>Subtotal:</span>
                </Col>
                <Col className="text-end">
                  <span>${calculateTotal()}</span>
                </Col>
              </Row>
              <Row className="mb-2">
                <Col>
                  <span>Shipping:</span>
                </Col>
                <Col className="text-end">
                  <span>$5.00</span>
                </Col>
              </Row>
              <Row className="mb-3 fw-bold">
                <Col>
                  <span>Total:</span>
                </Col>
                <Col className="text-end">
                  <span>${(parseFloat(calculateTotal()) + 5.00).toFixed(2)}</span>
                </Col>
              </Row>
              
              <div className="d-grid gap-2">
                <Button variant="primary" size="lg">
                  Checkout
                </Button>
                <Button variant="outline-secondary" onClick={onHide}>
                  Continue Shopping
                </Button>
              </div>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}