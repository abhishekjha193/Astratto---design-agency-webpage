import React, { useState } from "react";

const ArrowBtn = ({
  size = 64,
  bgColor = "bg-blue-500",
  arrowColor = "text-white",
  arrowSize = "text-5xl",
  borderColor = "border-none" 
}) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      className={`flex items-center justify-center rounded-full ${bgColor} cursor-pointer border-2 ${borderColor} `}
      style={{ width: `${size}px`, height: `${size}px` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className={`transform ${
          hover ? "rotate-0" : "-rotate-45"
        } transition-transform duration-300 ${arrowSize} ${arrowColor}`}
      >
        <i class="ri-arrow-right-long-line"></i>
      </div>
    </div>
  );
};

export default ArrowBtn;
