import React from "react";

const Hero = () => {
  return (
    <div className="w-full h-screen flex flex-col relative">
      <div className="w-full  h-[25%] flex justify-center items-center flex-col gap-6 pt-4 lg:flex-row lg:justify-end lg:px-100 lg:gap-30 lg:h-[15%]">
        <div>Igniting the Spark of Inspiration</div>
        <div className="flex flex-col items-center gap-3">
          {" "}
          <p className="p-2 bg-purple-500 rounded-4xl">
            Via della Creativita. 23
          </p>{" "}
          <p className="p-2 bg-purple-500 rounded-4xl">20121 Mitano </p>
        </div>
      </div>
      <div className="w-full h-[75%]  flex items-center justify-center flex-col p-9 ">
        <div className="flex flex-col items-center gap-3 ">
          <div className="text-4xl lg:text-6xl">Unleash Your</div>
          <div className="flex text-4xl gap-3 items-center lg:justify-center lg:text-6xl">
            Brand{" "}
            <img
              className="w-[10%] border-2 border-purple-600 rounded-full hover:animate-spin"
              src="orange.png"
              alt=""
            />{" "}
            with Our
          </div>

          <div className="text-4xl flex gap-7 lg:text-6xl">
            <span className="p-2 px-5 bg-amber-200 rounded-4xl rotate-5">
              Magico
            </span>{" "}
            Design
          </div>
        </div>

        <div className="flex items-center flex-col lg:justify-center lg:flex-row">
          <div className="flex items-center lg:justify-center">
            <p className="text-3xl p-2 bg-amber-50 border-orange-500 border-1 rounded-4xl px-4 hover:bg-amber-500 hover:text-white lg:text-2xl -rotate-6">create magic</p>
          <img className="w-[30%] lg:w-[20%] hover:scale-105" src="hand.png" alt="" />
          </div>

          <div>
             <img className="w-[80%]" src="leftLine.png" alt="" />
          </div>
        </div>


      </div>
      <img className="hidden lg:block absolute w-[25%] left-30 top-25" src="left.png" alt="" />
      <img className="hidden lg:block absolute w-[25%] left-30 top-95 rotate-25" src="leftLine.png" alt="" />
      <img className="hidden lg:block absolute w-[25%] right-30 top-25" src="right.png" alt="" />
    </div>
  
  );
};

export default Hero;
