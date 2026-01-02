import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState, useEffect } from "react";

const Hero = () => {
  const imgData = [
    {
      url: "https://res.cloudinary.com/ehizeex-shop/image/upload/v1672672076/NetflixApp/burger_emxbtv.jpg",
    },
    {
      url: "https://res.cloudinary.com/ehizeex-shop/image/upload/v1672672452/NetflixApp/pizza_osjb4f.jpg",
    },
    {
      url: "https://res.cloudinary.com/ehizeex-shop/image/upload/v1672672612/NetflixApp/ric_a4ewxo.jpg",
    },
  ];

  const [slider, setSlider] = useState(0);
  const handleLeft = () => {
    setSlider(slider === 0 ? imgData.length - 1 : slider - 1);
  };
  const handleRight = () => {
    setSlider(slider === imgData.length - 1 ? 0 : slider + 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleRight();
    }, 2000);

    return () => clearInterval(interval);
  }, [slider]);

  return (
    <>
      <div className="mt-25">
        <div className="w-[90%] mx-auto h-[80vh] my-5 relative">
          {imgData.map((item, i) => (
            <div key={i} className={`${slider === i ? "block" : "hidden"}`}>
              <img
                src={item.url}
                alt=""
                className="w-full h-[80vh] rounded-2xl object-cover"
              />
            </div>
          ))}
        <div className="w-full mx-auto h-[80vh] bg-black opacity-50 absolute top-0 left-0 rounded-2xl"></div>
        <p className="absolute top-[50%] text-center w-full text-white text-2xl">Welcome to the World of Foods & More</p>
        <div className="absolute inset-0 flex items-center justify-between px-5 text-white">
          <FaChevronLeft
            size={30}
            className="cursor-pointer"
            onClick={handleLeft}
          />
          <FaChevronRight
            size={30}
            className="cursor-pointer"
            onClick={handleRight}
          />
        </div>
      </div>
    </div>
    </>
  );
};

export default Hero;
