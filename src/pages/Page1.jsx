import React from "react";
import Card from "../components/Card1";
import Card2 from "../components/Card2";

const Page1 = () => {
  return (
    <div className="w-[90%] rounded-4xl border-2 border-gray-300 flex flex-col items-center relative overflow-hidden gap-5">
      <div className="w-[90%] flex flex-col items-center justify-center gap-5 py-5 lg:flex-row lg:gap-100">
        <p className="text-4xl">Our Services</p>
        <p>
          Discover a wide range of opportunities through a comprehensive range
          of qualified services
        </p>
      </div>

      <div className="w-[95%] py-5 flex flex-col gap-10 lg:flex-row">
        <Card
          title="Framer Design"
          subtitle="Bring your ideas to life through dynamic visuals and engaging animations"
          imageSrc="boat.png"
          arrowSize={48}
          arrowColor="white"
          arrowBg="black"
          arrowCircleSize={80}
        />
        <Card2 />
        <Card
          title="Framer Design"
          subtitle="Bring your ideas to life through dynamic visuals and engaging animations"
          imageSrc="boat.png"
          arrowSize={48}
          arrowColor="white"
          arrowBg="black"
          arrowCircleSize={80}
        />
      </div>
      <div className="w-full flex justify-center px-4 py-12">
        <div className="max-w-4xl text-center">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
            — About Astratto
          </p>

          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-relaxed font-light">
            Our <span className="font-medium">visionary</span>{" "}
            <span className="text-orange-500 font-medium">artisans</span>{" "}
            collaborate{" "}
            <span className="text-pink-500 font-medium">seamlessly</span> to
            craft inspiring <span className="text-gray-400">experiences</span>,{" "}
            <span className="text-orange-400 font-medium">leaving</span> lasting
            imprints on{" "}
            <span className="text-purple-500 font-medium">brands</span> and
            spaces.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page1;
