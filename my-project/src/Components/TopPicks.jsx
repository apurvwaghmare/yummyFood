import React from "react";
import { topPicks } from "../Data/data";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TopPicks = ({handleCart}) => {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="w-[90%] mx-auto">
        <h2 className="font-bold text-3xl pl-10">What's on your mind?</h2>
      <div className="py-20">
        <Slider {...settings}>
          {topPicks.map((item) => (
            <div className="bg-white rounded-md p-4" key={item.id}>
              <div className="flex justify-center items-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-40 h-40 rounded-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center items-center gap-2 mt-4">
                <p className="text-xl font-semibold uppercase">
                  {item.title}
                </p>
                <p className="text-xl font-semibold uppercase">
                  {item.price}
                </p>
                <button className="bg-black text-white rounded-md px-6 py-2 hover:text-[#fbc531] cursor-pointer font-semibold" onClick={handleCart}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default TopPicks;
