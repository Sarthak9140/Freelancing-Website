import React from "react";
import Slider from "react-slick";
import ProjectCard from "../ProjectCard/ProjectCard";
import {projects } from "../../data";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./SlideBottom.scss";

export default function SlideBottom() {
  const settings = {
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,            
    autoplaySpeed: 2000,        
    arrows: true,               
    dots: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 900, settings: { slidesToShow: 3 } },
      { breakpoint: 600, settings: { slidesToShow: 2 } },
      { breakpoint: 400, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="slide" style={{ marginTop: "40px" }}>
      <div className="container">
        <Slider {...settings}>
          {projects.map((card) => (
            <ProjectCard item={card} key={card.id} />
          ))}
        </Slider>
        
      </div>
    </div>
  );
}
