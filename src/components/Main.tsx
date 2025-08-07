import React from "react";
import Cover from "../assets/images/cover.png";
import Avatar from "../assets/images/avatar.png";
import Button from "./Button";
import Logo from "../assets/images/logo.svg";

const Dot = () => {
  return <div className="w-1 h-1 bg-neutral-400 rounded-full mt-1" />;
};

const Main = () => {
  return (
    <div className="">
      <div className="w-full h-full mx-auto">
        <img src={Cover} alt="Cover" className="w-full h-auto object-contain" />
      </div>
      <div className="flex flex-col bg-white px-8 pb-8">
        <div className="relative mt-2">
          {/* profile + upload button */}
          <div className="absolute -top-16 flex items-center justify-between border-4 border-white rounded-full w-fit object-cover">
            <img
              src={Avatar}
              alt="Profile"
              className="w-36 h-36 rounded-full object-cover "
            />
          </div>
          <div className="flex justify-end">
            <Button variant="Secondary">Upload Image</Button>
          </div>
        </div>
        <div className="mt-16 flex flex-col">
          {/* info */}
          <h5 className="text-3xl font-semibold text-neutral-900">
            Jack Smith
          </h5>
          <div className="flex items-center gap-4 mt-2 text-xl font-normal">
            <span>@kingjack</span>
            <Dot />
            <span>Senior Product Designer</span>
            <span>at</span>
            <div className="flex items-center">
              <img
                src={Logo}
                alt="Company Logo"
                className="w-4 h-4 object-cover mt-1"
              />
            </div>
            <span>Webflow</span>
            <Dot />
            <span className="text-neutral-600">He/Him</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
