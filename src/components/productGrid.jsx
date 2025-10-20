import React from "react";
import { Row, Col } from "react-bootstrap";
import ProductCard from "./productCard";

export default function ProductGrid({ products = [] }) {
  return (
    <Row xs={2} sm={3} lg={4} className="g-3">
      {products.map((p) => (
        <Col key={p.id}>
          <ProductCard product={p} />
        </Col>
      ))}
    </Row>
  );
}
