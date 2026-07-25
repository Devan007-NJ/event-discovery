import React from 'react'
import Image from 'next/image'

export default function ExploreHome() {
  const image = '/media/pic2.png';

  return (
    <section className="w-full h-screen flex flex-col md:flex-row overflow-hidden font-inter">
      {/* LEFT PANEL */}
      <div className="md:flex-[1.05] flex-1 bg-[#f1ff54] flex items-center justify-center py-24 px-8 md:px-16 min-h-full">
        <div className="w-[420px] h-[420px] bg-[#0b0b0b] shadow-[0_18px_40px_rgba(2,6,23,0.5)] translate-y-[10px] flex items-center justify-center overflow-hidden">
          <Image
            src={image}
            alt="Event Image"
            width={600}
            height={600}
            className="object-cover"
          />
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="md:flex-[0.95] flex-1 bg-[#07070b] flex items-center justify-center py-24 px-8 md:px-20 min-h-full">
        <div className="max-w-[520px] px-2">
          <div className="text-[#9fa8b8] text-xs tracking-widest uppercase mb-4">WHO WE ARE</div>
          <h1 className="text-white text-4xl md:text-[44px] leading-tight mb-5 font-semibold">WERE YOU THERE?</h1>
          <p className="text-[#b7c0cc] text-sm leading-7 mb-8">
            The sparks are brighter, the crowd is louder, and the future is being built right here.
            Welcome to a redefined Tathva — an immersive celebration of tech and talent where every
            moment pushes the boundaries of what's possible.
          </p>

          <a
            href="#"
            className="inline-block bg-gradient-to-b from-[#b192f6] to-[#a57be5] text-[#0b0b0f] py-3 px-5 rounded-lg font-semibold shadow-[0_8px_20px_rgba(165,123,229,0.22)] transform transition-transform duration-150 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(165,123,229,0.18)]"
          >
            EXPLORE NOW
          </a>
        </div>
      </div>
    </section>
  )
}
