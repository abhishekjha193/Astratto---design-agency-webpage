import React from "react";
import ArrowBtn from "./Arrowbtn";

const Card2 = ({
  title = "2D/3D Animation",
  subtitle = "Turn imagination into reality with our stunning 2D/3D animations.",
  imageSrc = "/triangle.png",
  arrowSize = "text-4xl",
  arrowColor = "text-purple-700",
  arrowBg = "bg-white",
  arrowCircleSize = 70,
  borderColor = "border-purple-800",
}) => {
  return (
    <div
      className="bg-purple-800 rounded-2xl flex flex-col items-center p-4 
                 relative rounded-bl-[53%]
                 w-full max-w-xs sm:max-w-sm md:max-w-md lg:min-w-[30%]
                 h-auto"
    >
      <div className="flex justify-between items-center w-full border-b-2 border-white pb-2 relative">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white w-2/3">
          {title}
        </h2>
        <div className="absolute top-50 right-60 lg:top-80 lg:left-1">
          <ArrowBtn
            size={arrowCircleSize}
            bgColor={arrowBg}
            arrowColor={arrowColor}
            arrowSize={arrowSize}
            borderColor={borderColor}
          />
        </div>
      </div>
      <div className="w-full flex justify-center items-center mt-2 px-2 text-white">
        <h4 className="text-sm sm:text-base md:text-lg lg:text-xl text-center">
          {subtitle}
        </h4>
      </div>
      <div className="w-full mt-3 rounded-bl-[65%] overflow-hidden flex-1">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>
    </div>
  );
};

export default Card2;
