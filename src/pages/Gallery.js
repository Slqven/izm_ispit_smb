import React, { useState } from 'react';
import './Gallery.css';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Import all gallery images
  const images = [];
  for (let i = 1; i <= 28; i++) {
    try {
      images.push({
        id: i,
        src: require(`../assets/gallery-${i}.jpg`),
        alt: `Gallery image ${i}`
      });
    } catch (error) {
      console.log(`Image gallery-${i}.jpg not found`);
    }
  }

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="gallery-page">
      <div className="container">
        <h1>Naša Galerija</h1>
        <p className="gallery-intro">
          Istražite našu kolekciju prekrasnih frizura i transformacija
        </p>

        <div className="gallery-grid">
          {images.map((image) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => openModal(image)}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span>Pogledaj</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>&times;</span>
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
