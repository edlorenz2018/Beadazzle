import React, { useState } from "react";
import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";
import bracelet1 from "../assets/carousel1.png";
import bracelet2 from "../assets/carousel2.png";
import bracelet3 from "../assets/carousel3.png";
import bracelet4 from "../assets/carousel4.png";
import "./products.css";

const Products = () => {
  const products = [
    { id: 1, image: product1 },
    { id: 2, image: product2 },
    { id: 3, image: product3 },
  ];

  // Carousel items with title and description
  const carouselItems = [
    {
      image: bracelet1,
      title: "Black Beaded Butterfly Bracelet",
      description:
        "Chic black bracelet that goes with any outfit.",
    },
    {
      image: bracelet2,
      title: "White Beaded Butterfly Bracelet",
      description:
        "Elegant white beaded bracelet. Perfect for a clean, minimalist look.",
    },
    {
      image: bracelet3,
      title: "Purple Beaded Butterfly Bracelet",
      description:
        "Vibrant purple beads to add a pop of color to your style.",
    },
    {
      image: bracelet4,
      title: "Pink Beaded Butterfly Bracelet",
      description:
        "Soft pink beads for a cute and playful vibe.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? carouselItems.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === carouselItems.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* Products Section */}
      <section className="products">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={`Product ${item.id}`} />
            <button>Check More Products →</button>
          </div>
        ))}
      </section>

      {/* Phrase Section */}
      <section className="products-phrase-section">
        <div className="products-phrase">
          <h2>Let your style take flight! 🦋</h2>
          <p>
            Get your beaded butterfly bracelet in White, Purple, Pink, Black<br />
            Grab one now before they flutter away! ✨
          </p>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="bracelet-carousel-section">
        <div className="carousel-container">
          <div className="carousel-card">
            <img
              src={carouselItems[currentIndex].image}
              alt={carouselItems[currentIndex].title}
            />
            <div className="carousel-description">
              <h3>{carouselItems[currentIndex].title}</h3>
              <p>{carouselItems[currentIndex].description}</p>
            </div>
            <div className="carousel-buttons">
              <button onClick={prevImage}>←</button>
              <button onClick={nextImage}>→</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
