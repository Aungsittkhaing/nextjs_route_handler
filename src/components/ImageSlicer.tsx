"use client";
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
const ImageSlicer = () => {
  const settings = {
    dots: true,
  };
  return (
    <div className="image-slider-container">
      <Slider {...settings}>
        <div>
          <img src="/window.svg" />
        </div>
        <div>
          <img src="/file.svg" />
        </div>
        <div>
          <img src="/vercel.svg" />
        </div>
        <div>
          <img src="/globe.svg" />
        </div>
      </Slider>
    </div>
  );
};

export default ImageSlicer;
