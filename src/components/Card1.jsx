import React from "react";
import ArrowBtn from "./Arrowbtn";

const Card = ({
  title,
  subtitle,
  imageSrc,
  arrowSize,
  arrowColor,
  arrowBg,
  arrowCircleSize,
}) => {
  return (
    <div
      className="bg-white rounded-2xl border-2 border-purple-800 flex flex-col items-center p-4 
                    sm:w-80 sm:h-[350px] md:w-96 md:h-[400px] lg:w-1/4 lg:h-[450px] lg:min-w-[30%]"
    >
      <div className="flex justify-between items-center w-full border-b-2 border-purple-800 pb-2">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold w-2/3">
          {title}
        </h2>
        <ArrowBtn
          size={arrowCircleSize}
          bgColor={arrowBg}
          arrowColor={arrowColor}
          arrowSize={arrowSize}
        />
      </div>

      <div className="flex justify-center items-center w-full mt-2 px-1">
        <h4 className="text-center text-sm sm:text-base md:text-lg lg:text-xl">
          {subtitle}
        </h4>
      </div>

      <div className="w-full flex-1 mt-3 rounded-2xl overflow-hidden">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>
    </div>
  );
};

export default Card;
