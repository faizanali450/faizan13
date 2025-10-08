"use client";
import React from "react";

const ContactPage = () => {
  return (
    <section className="max-w-2xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4 text-blue-600">Get in Touch</h2>
      <p className="text-gray-600 mb-8">
        Have a project in mind? Let’s discuss how BizPro can help your business grow.
      </p>

      <form className="bg-white p-8 rounded-xl shadow-lg space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-md transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
