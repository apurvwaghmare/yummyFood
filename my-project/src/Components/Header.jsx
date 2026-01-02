import React, { useState } from "react";
import { FaCartShopping } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";

const Header = ({count}) => {
  const [sideNav, setSideNav] = useState(false);

  return (
    <div className="fixed z-50 top-0 left-0 w-full bg-white">
      <div className="flex justify-between py-5 px-10 text-[18px] font-semibold relative z-50">
        <div>
          <Link to="/">
            <p className="cursor-pointer">
              Yummy<span className="text-orange-600">Food</span>
            </p>
          </Link>
        </div>

        <ul className="hidden sm:flex gap-8 cursor-pointer">
          <Link to="/">
            <li className="hover:text-orange-600">Home</li>
          </Link>
          <Link to="/aboutus">
            <li className="hover:text-orange-600">About Us</li>
          </Link>
          <Link to="/ourfood">
            <li className="hover:text-orange-600">Our Food</li>
          </Link>
          <Link to="/signin">
            <li className="hover:text-orange-600">Sign In</li>
          </Link>
        </ul>

        {sideNav ? (
          <div className="bg-gray-300 h-screen w-64 absolute top-0 right-0 z-40 text-black">
            <RxCross2
              size={25}
              className="absolute top-5 right-5 cursor-pointer"
              onClick={() => setSideNav(false)}
            />
            <Link></Link>
            <ul className="flex flex-col gap-10 items-center justify-center h-full">
              <Link to="/">
                <li
                  className="hover:text-orange-600"
                  onClick={() => setSideNav(false)}
                >
                  Home
                </li>
              </Link>
              <Link to="/aboutus">
                <li
                  className="hover:text-orange-600"
                  onClick={() => setSideNav(false)}
                >
                  About Us
                </li>
              </Link>
              <Link to="/ourfood">
                <li
                  className="hover:text-orange-600"
                  onClick={() => setSideNav(false)}
                >
                  Our Food
                </li>
              </Link>
              <Link to="/signin">
                <li
                  className="hover:text-orange-600"
                  onClick={() => setSideNav(false)}
                >
                  Sign In
                </li>
              </Link>
            </ul>
          </div>
        ) : null}

        <div className="flex gap-8">
          <p>
            <GiHamburgerMenu
            size={30}
            className="cursor-pointer sm:hidden"
            onClick={() => setSideNav(true)}
          />
          </p>
          <p>
            {count}
            <FaCartShopping size={30} className="cursor-pointer" />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
