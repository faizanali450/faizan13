"use client";
import Image from "next/image";
import React from "react";

const HomePage = () => {
  return (
    <section>
      
      <div className="relative w-full h-300 overflow-hidden rounded-2xl shadow-xl">
        <img
          src="Scr.jpg.png"
          alt="Scr.jpg "
          
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-black px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Empowering Your Business
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            BizPro helps companies grow with strategic web solutions and digital excellence.
          </p>
          <a
            href="/contact"
            className="mt-6 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-black font-semibold transition"
          >
            Let’s Work Together
          </a>
        </div>
      </div>


      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-600">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-black p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Web Development</h3>
            <p className="text-black-600">
              Build responsive and fast business websites tailored to your goals.
            </p>
          </div>
          <div className="bg-black p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Digital Strategy</h3>
            <p className="text-gray-600">
              Data-driven strategies to help your business reach new heights.
            </p>
          </div>
          <div className="bg-black p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Brand Design</h3>
            <p className="text-gray-600">
              We design modern visual identities that strengthen your brand image.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
