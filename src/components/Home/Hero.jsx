import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Hero = ({ hero }) => {
  if (!hero?.banner) {
    return <p>Loading hero...</p>;
  }

  return (
    <>
      <section className="flex flex-row min-h-[calc(100vh-80px)] gap-12 px-6 lg:px-20 items-center bg-linear-to-b from-[#171717] to-[#0a0a0a]">
        <div className="flex-1 px-4 space-y-6">
          <h3 className="text-orange-400 uppercase text-sm tracking-[0.3em] font-bold">
            {hero.title}
          </h3>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-3">
            {hero.heading}{" "}
            <span className="block text-orange-400">{hero.span}</span>
          </h1>
          <p className="text-gray-400 max-w-xl leading-relaxed">
            {hero.description}
          </p>
        </div>
        <div className="flex-1 min-w-0">
          <div className="bg-[#dedee0] rounded-3xl overflow-hidden aspect-4/3 relative">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              loop={hero.banner.thumbnails.length > 1}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              className="w-full h-full"
            >
              {hero.banner.thumbnails.map((item, index) => (
                <SwiperSlide key={index} className="h-full">
                  <img
                    src={item}
                    alt={`Featured thumbnail ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <p className="text-gray-400 text-sm text-right mt-4 uppercase tracking-widest">
            {hero.banner.desc}
          </p>
        </div>
      </section>
    </>
  );
};

export default Hero;
