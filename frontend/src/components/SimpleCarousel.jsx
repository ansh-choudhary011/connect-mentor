import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const SimpleCarousel = () => {
  const slides = [
    { 
      title: 'Get project help fast', 
      text: 'Connect with an experienced mentor to unblock your learning journey.',
      image: '/images/img6.jpg'
    },
    { 
      title: '1:1 Personalized Learning', 
      text: 'Receive actionable feedback and guidance from experienced professionals.',
      image: '/images/img7.jpg'
    },
    { 
      title: 'Learn by doing', 
      text: 'Work alongside a mentor on real educational tasks and projects.',
      image: '/images/img5.jpg'
    }
  ];

  return (
    <div id="mentorCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
      
      {/* Carousel indicators */}
      <div className="carousel-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            data-bs-target="#mentorCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? "active" : ""}
            aria-current={i === 0 ? "true" : undefined}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Carousel slides */}
      <div className="carousel-inner">
        {slides.map((slide, i) => (
          <div key={i} className={`carousel-item ${i === 0 ? "active" : ""}`}>
            <img 
              src={slide.image} 
              className="d-block w-100" 
              alt={slide.title} 
              style={{ 
                height: '600px',       // taller height
                width: '100%',         // full width
                objectFit: 'cover',    // maintain quality and crop nicely
                transition: 'transform 0.6s ease-in-out' // smooth transform
              }} 
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h3>{slide.title}</h3>
              <p>{slide.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel controls */}
      <button 
        className="carousel-control-prev" 
        type="button" 
        data-bs-target="#mentorCarousel" 
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button 
        className="carousel-control-next" 
        type="button" 
        data-bs-target="#mentorCarousel" 
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default SimpleCarousel;
