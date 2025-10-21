import React from "react";
import Light from "../assets/icons/light.svg"
function Home() {
  return (
    <div>
      <div className="container">
        <div className=" mx-auto w-[854px] flex items-center justfy-center gap-[10px] bg-white rounded-[15px]">
        <img src={Light} alt="" />
        <p className="text-[48px] font-medium "><span className="text-[#FF9500]">Unlock</span>Your Creative Potential</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
