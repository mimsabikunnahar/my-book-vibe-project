import React from 'react';
import banner from './../../../assets/hero.png'

const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen p-10 rounded-2xl container mx-auto my-8">
  <div className="hero-content flex-col lg:flex-row-reverse gap-20">
    <img
      src={banner}
      className="max-w-sm"
    />
    <div>
      <h1 className="text-5xl font-bold">Books to freshen up <br /> your bookshelf.</h1>
   <button className="btn btn-primary bg-[#23BE0A] m-5">View The List</button>
    </div>
  </div>
</div>
      
    </div>
  );
};

export default Banner;