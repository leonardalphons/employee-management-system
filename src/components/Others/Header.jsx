import React from "react";

const Header = () => {
  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl text-shadow-black font-extrabold">
        Hello <br />
        <span className="font-semibold text-3xl">Leonard Alphons</span>
      </h1>
      <button className="bg-red-800 px-4 py-2 rounded-3xl text-white transition-colors">
        Log out
      </button>
    </div>
  );
};

export default Header;
