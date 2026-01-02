import React from "react";

const Delivery = () => {
    return (
        <>
            <div className="w-full">
                <h3 className="text-[#fbc531] font-bold text-2xl text-center">Quick Delivery App</h3>
                <div className="grid grid-cols-2 w-[70%] mx-auto my-10 gap-10">
                    <img src="https://res.cloudinary.com/ehizeex-shop/image/upload/v1672676822/NetflixApp/FC_two_phones.
6ec9a842f905769677f9_m91off.webp" className="w-137.5"/>
                    <div className="flex flex-col justify-center">
                        <p className="font-bold text-[green] text-[20px] md:text-[30px]">Get the App</p>
                        <h2 className="md:text-3xl sm:text-2xl lg:text-5x lpy-2 font-bold">The Fastest Food Delivery in India</h2>
                        <button className="bg-black sm:w-25 md:w-37.5 text-white rounded-md my-6 py-3.75 sm:text-[10px] md:text-[20px] hover:text-[#fbc531] cursor-pointer">Get Started</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Delivery;