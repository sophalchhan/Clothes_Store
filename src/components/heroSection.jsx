import React, { useState, useEffect } from "react";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://leadshoppers.com/wp-content/uploads/2022/10/Step-out-in-Style-with-Designer-Fashion-Clothing-ENG.jpg",
      title: "New Season Arrivals",
      description: "Discover the latest trends in fashion and upgrade your wardrobe"
    },
    {
      image: "https://experiencequeenstown.com/assets/Uploads/_resampled/ds/GeneratedWyIxNTYwIiwiNzY2IixudWxsLG51bGxd/Queenstown-boutique-fashion2.jpeg",
      title: "Summer Collection",
      description: "Stay cool and stylish with our exclusive summer outfits"
    },
    {
      image: "https://people.com/thmb/WMWd2amcW8f9Y8eNGEZaCYXkjRM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(2999x0:3001x2)/peo-wrinkle-free-travel-clothes-tout-32c4d1f4ff74457784616c2a535ecb03.jpg",
      title: "Exclusive Discounts",
      description: "Get up to 50% off on selected items for a limited time"
    }
  ];

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="hero-section d-flex align-items-center"
      style={{
        minHeight: "70vh",
        backgroundImage: `url(${slides[currentSlide].image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fefdfdff",
        position: "relative",
        overflow: "hidden",
        transition: "background-image 0.8s ease-in-out"
      }}
    >
      {/* Blur Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          backdropFilter: "blur(1px)",
          zIndex: 1,
        }}
      ></div>

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="row">
          <div className="col-lg-6">
            <h1
              className="display-4 fw-bold mb-3"
              style={{ 
                textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
                animation: "fadeIn 0.8s ease-in-out"
              }}
            >
              {slides[currentSlide].title}
            </h1>
            <p
              className="lead mb-4"
              style={{ 
                textShadow: "1px 1px 2px rgba(0,0,0,0.7)",
                animation: "fadeIn 1s ease-in-out"
              }}
            >
              {slides[currentSlide].description}
            </p>
            <button className="btn btn-primary btn-lg">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {/* <button 
        className="btn btn-light position-absolute top-50 start-0 translate-middle-y ms-3"
        style={{ zIndex: 3 }}
        onClick={goToPrevSlide}
      >
        <i className="bi bi-chevron-left"></i>
      </button> */}
      {/* <button 
        className="btn btn-light position-absolute top-50 end-0 translate-middle-y me-3"
        style={{ zIndex: 3 }}
        onClick={goToNextSlide}
      >
        <i className="bi bi-chevron-right"></i>
      </button> */}

      {/* Slide Indicators */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3" style={{ zIndex: 3 }}>
        <div className="d-flex">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`btn p-1 mx-1 ${currentSlide === index ? 'text-white' : 'text-secondary'}`}
              onClick={() => goToSlide(index)}
            >
              <i className={`bi ${currentSlide === index ? 'bi-circle-fill' : 'bi-circle'}`}></i>
            </button>
          ))}
        </div>
      </div>

      {/* CSS for fade animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}