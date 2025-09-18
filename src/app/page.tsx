// src/app/page.tsx
"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-yellow-200 text-yellow-600 px-6">
      <section className="flex flex-col md:flex-row items-center blue-500">
        {/* Left Side - Text */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl font-bold mb-4">Welcome</h2>
          <h1 className="text-2xl font-semibold">Muhammad Hasnain</h1>
          <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Right Side - Image */}
        <img
          src="/book.jpg" // apni image public folder main rakho
          alt="Profile"
          className="w-48 h-48 object-cover shadow-md"
        />
      </section>
    </main>
  );
};

export default HomePage;
