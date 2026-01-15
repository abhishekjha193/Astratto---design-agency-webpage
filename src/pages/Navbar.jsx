import React from "react";
import ArrowBtn from "../components/Arrowbtn";

const Navbar = () => {
  return (
    <div className=" w-[90%] h-20 flex justify-between items-center border-b-2 border-gray-400 relative">
      <div className="h-full w-[33%] relative flex items-center gap-10 md:flex hidden">
        <a href="" className="hover:scale-105 hover:font-bold">Service </a>
        <a href="" className="hover:scale-105 hover:font-bold">Work </a>
        <a href="" className="hover:scale-105 hover:font-bold">About </a>
      </div>
      <div className="h-full flex justify-center items-center gap-5 md:flex">
        <img
          src="nav.png"
          alt=""
          className="h-12 w-13 hover:animate-spin"
        />
        <h3 className="font-bold text-2xl">Astratto</h3>
      </div>
      <div className="h-full w-[33%] relative flex justify-end items-center gap-10 md:flex hidden">
        <a href="" className="hover:scale-105 hover:font-bold">careers</a>
        <a
          href="#"
          className="flex items-center gap-2 px-3 py-1 border-2 border-amber-400 rounded-4xl"
        >
          contacts
          <ArrowBtn
            size={34}
            bgColor="bg-white"
            arrowColor="text-purple-800"
            arrowSize="text-xl"
            borderColor="border-none"
          />
        </a>
      </div>
      <div className="flex md:hidden justify-center items-center px-5 h-full">
        <i className="ri-menu-line text-2xl"></i>
      </div>
    </div>
  );
};

export default Navbar;
