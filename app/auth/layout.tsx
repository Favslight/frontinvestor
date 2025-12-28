"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const authImages = [
  { src: "/auth1.png", alt: "Auth Image 1" },
  { src: "/auth2.jpg", alt: "Auth Image 2" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % authImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex p-6">
      {/* Left Side - Image Slider */}
      <div className="hidden rounded-[20px] lg:flex lg:w-[40%] relative overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src={authImages[currentImageIndex].src}
            alt={authImages[currentImageIndex].alt}
            fill
            className="object-cover transition-opacity duration-500"
            priority
          />
        </div>

        {/* Pagination Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {authImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? "bg-white"
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-[60%] flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-2xl">{children}</div>
      </div>
    </div>
  );
}
