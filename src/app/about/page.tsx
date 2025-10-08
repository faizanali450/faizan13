"use client";
import React from "react";

const AboutPage = () => {
  return (
    <section className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4 text-blue-600">About BizPro</h2>
      <p className="text-gray-700 mb-8 leading-relaxed">
        BizPro is a modern business solutions agency committed to helping
        organizations thrive in the digital world. Our team focuses on clean
        design, performance, and client satisfaction — delivering custom-built
        websites and digital strategies that get real results.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-blue-200 transition">
          <h3 className="font-bold text-xl mb-2 text-blue-600">Our Vision</h3>
          <p className="text-gray-600">
            To become the most trusted digital partner for small and large
            businesses globally.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-blue-200 transition">
          <h3 className="font-bold text-xl mb-2 text-blue-600">Our Mission</h3>
          <p className="text-gray-600">
            We aim to empower businesses by delivering cutting-edge web and
            digital solutions that drive growth.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
