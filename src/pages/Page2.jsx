import React from 'react'
import ArrowBtn from '../components/Arrowbtn';

const projects = [
  {
    title: "The Lighthouse",
    tag: "2D Animation",
    desc: "Adding a new dimension to projects through thoughtfully designed 2D animations",
    img: "https://astratto-puce.vercel.app/assets/13-wZnIyyA0.png",
  },
  {
    title: "Snowscape Haven",
    tag: "Visual Identity",
    desc: "Crafting a visual identity that mirrors the serenity of a winter sanctuary",
    img: "https://astratto-puce.vercel.app/assets/15-DwPmgRBR.png",
  },
  {
    title: "Navigating Possibilities",
    tag: "Motion Graphics",
    desc: "Blending direction and creativity through motion graphics",
    img: "https://astratto-puce.vercel.app/assets/14-Das6b0ZN.png",
  },
  {
    title: "Nocturnal Symphony",
    tag: "3D Animation",
    desc: "An animated ode to the evening, a dance of shadows and dreams",
    img: "https://astratto-puce.vercel.app/assets/16-19OVqIaP.png",
  },
];


const Page2 = () => {
  return (
    <div className="w-[85%] px-4 py-14">
      <div className="flex flex-col md:flex-row justify-between mb-10 gap-4">
        <h2 className="text-2xl font-medium lg:text-4xl">Recent Projects</h2>
        <p className="text-gray-400 max-w-sm text-sm lg:text-lg">
          Step into the world of our most recent projects, a showcase of our
          commitment to progressive design
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {projects.map((item, index) => (
          <div key={index}>
            <div className="relative rounded-[10%] overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full object-cover"
              />
              <span className="absolute bottom-5 left-5 bg-white text-sm px-3 py-1 rounded-full lg:bottom-10 lg:left-10 lg:text-xl">
                {item.tag}
              </span>
              <div className="absolute top-1 right-1 p-4 lg:p-8">
                <ArrowBtn size={54} bgColor="bg-white" arrowColor="text-black" arrowSize="text-xl" />
              </div>
            </div>
            <h3 className="mt-4 text-lg font-medium text-purple-600 lg:text-3xl">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500 mt-1 lg:text-lg">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page2