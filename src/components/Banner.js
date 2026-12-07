import React from "react";
import { Carousel } from "react-bootstrap";
import banner1 from "../lab2_datas/banner1.jpg";
import banner2 from "../lab2_datas/banner2.jpg";
import banner3 from "../lab2_datas/banner3.jpg";
const slides = [
  {
    title: "DISCOVER YOUR MOVIE",
    description: "Enjoy the latest movies and exciting cinema experiences.",
    image: banner1,
  },
  {
    title: "SPECIAL MOVIE TICKET",
    description: "Get special offers when booking your favorite movie tickets.",
    image: banner2,
  },
  {
    title: "BOOK YOUR TICKETS NOW",
    description: "Choose your favorite movie and book your tickets.",
    image: banner3,
  },
];

function Banner() {
  return (
    <Carousel fade controls indicators interval={4500}>
      {slides.map((slide, index) => (
        <Carousel.Item key={index}>
          <div
            className="hero-slide"
            style={{
              backgroundImage: `
                                linear-gradient(
                                    90deg,
                                    rgba(0,0,0,0.9),
                                    rgba(0,0,0,0.3)
                                ),
                                url(${slide.image})
                            `,
            }}
          >
            <div className="hero-content">
              <h1>{slide.title}</h1>

              <p>{slide.description}</p>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Banner;
