import React, { useState, useEffect } from 'react';

const ImageSlider = () => {
  const images = [
    'https://is1-ssl.mzstatic.com/image/thumb/xgmyxKCnxBEpCJmLwQc2sg/1200x675sr.webp',
    'https://is1-ssl.mzstatic.com/image/thumb/UXj3PtZzZXXCe7WWr9xwJQ/1200x675sr.webp',
    'https://is1-ssl.mzstatic.com/image/thumb/0Ja-TFyMUdvQb-Y6y9mhqQ/1200x675sr.webp',
    'https://is1-ssl.mzstatic.com/image/thumb/hQqpr9YmMq36FRaK0qhbtw/1200x675sr.webp',
    'https://is1-ssl.mzstatic.com/image/thumb/dG80duFeD819nlX0NJJ2RQ/1200x675sr.webp'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [images.length]);

  const nextSlide = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  return (
    <>
    <style>
      {`
      
.content img{
    width: 400px;
    height: 800px;
    margin-left: 10px;
}

  .slider {
      width: 500px;
      height: 300px;
      overflow: hidden;
      position: relative;
      margin: auto;
    }

    .slides {
      display: flex;
      width: 100%;
      transition: transform 0.5s ease-in-out;
    }

    .slides img {
      width: 500px;
      height: 300px;
    }

    .nav {
      position: absolute;
      top: 50%;
      width: 100%;
      display: flex;
      justify-content: space-between;
      transform: translateY(-50%);
    }

    .nav button {
      background-color: rgba(0,0,0,0.5);
      color: white;
      border: none;
      padding: 10px;
      cursor: pointer;
    }

      
      `}
    </style>

    
    <div style={styles.slider}>
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        style={styles.image}
      />
      <div style={styles.nav}>
        <button onClick={prevSlide} style={styles.button}>❮</button>
        <button onClick={nextSlide} style={styles.button}>❯</button>
      </div>
      
    </div>
    </>
  );
};

const styles = {
  slider: {
    width: '95%',
    height: '600px',
    position: 'relative',
    margin: '20px auto',
    overflow: 'hidden',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  nav: {
    position: 'absolute',
    top: '50%',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    transform: 'translateY(-50%)',
    padding: '0 15px'
  },
  button: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'white',
    border: 'none',
    padding: '10px',
    fontSize: '18px',
    cursor: 'pointer',
    borderRadius: '50%'
  }
};

export default ImageSlider;
