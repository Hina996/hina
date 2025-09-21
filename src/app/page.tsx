"use client";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg mb-6">This is a simple Next.js 15 + Tailwind project.</p>
      <div className="flex justify-center">
        <Image
          src="/hero.jpg"
          alt="Hero"
          width={600}
          height={400}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default Home;
