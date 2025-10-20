import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="h-100 shadow-sm border-0 position-relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        transform: isHovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: isHovered
          ? "0 8px 20px rgba(0,0,0,0.15)"
          : "0 4px 10px rgba(0,0,0,0.05)",
      }}
    >
      {/* Product Image */}
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.title}
          style={{
            height: "220px",
            objectFit: "cover",
            borderTopLeftRadius: "0.5rem",
            borderTopRightRadius: "0.5rem",
          }}
        />

        {/* Quick View Button - show on hover */}
        {isHovered && (
          <Button
            variant="dark"
            size="sm"
            className="position-absolute top-50 start-50 translate-middle"
          >
            <i className="bi bi-eye me-1"></i> Quick View
          </Button>
        )}
      </div>

      {/* Body */}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6 text-truncate">{product.name}</Card.Title>

        {/* Rating */}
        <div className="text-warning mb-2">
          <i className="bi bi-star-fill"></i>
          <i className="bi bi-star-fill"></i>
          <i className="bi bi-star-fill"></i>
          <i className="bi bi-star-fill"></i>
          <i className="bi bi-star-half"></i>
        </div>

        <Card.Text className="fw-bold text-primary mb-3">
          ${product.price}
        </Card.Text>

        {/* Add to cart */}
        <Button
          variant={isHovered ? "primary" : "outline-primary"}
          size="sm"
          className="mt-auto"
        >
          <i className="bi bi-cart-plus me-2"></i> Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}
