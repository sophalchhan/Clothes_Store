import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
    const [hoveredLink, setHoveredLink] = useState(null);
    const [hoveredIcon, setHoveredIcon] = useState(null);

    return (
        <footer className="pt-5" style={{ backgroundColor: "#202121ff", color: "#fff" }}>
            <Container>
                <Row className="mb-4">
                    {/* Loyalty Section */}
                    <Col md={3} className="mb-4">
                        <h5 className="mb-3">
                            <i className="bi bi-award-fill me-2"></i>
                            LOYALTY
                        </h5>
                        <p style={{ lineHeight: "1.6" }}>
                            <i className="bi bi-person-badge me-2"></i>
                            Membership and
                            <br />
                            <i className="bi bi-gift-fill me-2" style={{ opacity: 0 }}></i>
                            Benefits
                        </p>
                    </Col>

                    {/* Follow Us Section */}
                    <Col md={3} className="mb-4">
                        <h5 className="mb-3">
                            <i className="bi bi-people-fill me-2"></i>
                            FOLLOW US
                        </h5>
                        <div className="d-flex flex-column gap-2">
                            {[
                                { name: "TikTok", icon: "bi-tiktok" },
                                { name: "Instagram", icon: "bi-instagram" },
                                { name: "Facebook", icon: "bi-facebook" }
                            ].map((platform, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    style={{
                                        color: hoveredLink === `social-${index}` ? "#0d6efd" : "#fff",
                                        textDecoration: "none",
                                        transition: "color 0.3s",
                                    }}
                                    onMouseEnter={() => setHoveredLink(`social-${index}`)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                >
                                    <i className={`${platform.icon} me-2`}></i>
                                    {platform.name}
                                </a>
                            ))}
                        </div>
                    </Col>

                    {/* Location Section */}
                    <Col md={3} className="mb-4">
                        <h5 className="mb-3">
                            <i className="bi bi-geo-alt-fill me-2"></i>
                            LOCATION
                        </h5>
                        <a
                            href="#"
                            style={{
                                color: hoveredLink === "location" ? "#0d6efd" : "#fff",
                                textDecoration: "none",
                                transition: "color 0.3s",
                            }}
                            onMouseEnter={() => setHoveredLink("location")}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            <i className="bi bi-shop me-2"></i>
                            Find a store
                        </a>
                    </Col>

                    {/* Contact Us Section */}
                    <Col md={3} className="mb-4">
                        <h5 className="mb-3">
                            <i className="bi bi-envelope-fill me-2"></i>
                            CONTACT US
                        </h5>
                        <div style={{ lineHeight: "1.8" }}>
                            <div>
                                <i className="bi bi-envelope me-2"></i>
                                clothe2store@gmail.com
                            </div>
                            <div>
                                <i className="bi bi-telephone-fill me-2"></i>
                                0987654321 / 0123456789
                            </div>
                            <div>
                                <i className="bi bi-send-fill me-2"></i>
                                Telegram
                            </div>
                        </div>
                    </Col>
                </Row>

                <Row className="mb-4">
                    <Col>
                        {/* We Accept Section */}
                        <h5 className="mb-3">
                            <i className="bi bi-credit-card-fill me-2"></i>
                            WE ACCEPT
                        </h5>
                        <div className="d-flex gap-3">
                            {[
                                { icon: "bi-credit-card", label: "Visa" },
                                { icon: "bi-credit-card-2-front", label: "Mastercard" },
                                { icon: "bi-paypal", label: "PayPal" },
                                { icon: "bi-currency-bitcoin", label: "Bitcoin" },
                                { icon: "bi-apple", label: "Apple Pay" }
                            ].map((payment, index) => (
                                <div
                                    key={index}
                                    className="text-center"
                                    style={{
                                        color: hoveredIcon === index ? "#0d6efd" : "#fff",
                                        transition: "color 0.3s",
                                        cursor: "pointer"
                                    }}
                                    onMouseEnter={() => setHoveredIcon(index)}
                                    onMouseLeave={() => setHoveredIcon(null)}
                                    title={payment.label}
                                >
                                    <i className={`bi ${payment.icon} fs-2`}></i>
                                    <div className="small mt-1">{payment.label}</div>
                                </div>
                            ))}
                        </div>
                    </Col>
                </Row>

                <hr className="my-4" style={{ borderColor: "#6c757d" }} />

                <Row className="pt-2 pb-4">
                    <Col className="text-center">
                        <h4>
                            <i className="bi bi-shop me-2"></i>
                            CLOTHES STORE
                        </h4>
                        <p className="mb-0">&copy; 2025 CLOTHES STORE. All rights reserved.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}