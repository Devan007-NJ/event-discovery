"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Anton } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
});


const images={
    background: "/media/bg.png",
    gdsc: "/media/gdsc.png",
    banner: "/media/nit-banner.png",
}

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Infinite marquee
    gsap.to(trackRef.current, {
      x: "-50%",
      duration: 18,
      ease: "none",
      repeat: -1,
    });

    // Reveal page after 3 seconds
    gsap.to(overlayRef.current, {
      y: "-100%",
      duration: 1.5,
      delay: 3,
      ease: "power4.inOut",
    });
  }, []);
  return (
    <section className="relative w-full h-screen bg-black">

    {/* Background */}
    <Image
        src={images.background}
        alt="Background"
        fill
        className="object-cover opacity-50"

    />
    {/* Foreground */}
    <div className="relative z-10 flex justify-between items-center w-full px-4 py-8">
        <Image
        src={images.gdsc}
        alt="GDSC Logo"
        width={75}
        height={75}
        />

        <Image
        src={images.banner}
        alt="NIT Banner"
        width={300}
        height={150}
        />
    </div>

    </section>
  );
}
