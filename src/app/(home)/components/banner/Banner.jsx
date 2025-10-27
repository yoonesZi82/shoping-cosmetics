"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

function Banner() {
  return (
    <div className="container">
      <div className="flex laptop:flex-row flex-col justify-between items-center gap-12 pt-40">
        <div className="flex flex-col items-center gap-3 w-full h-full min-h-[450px]">
          <p>hello</p>
        </div>
        <Swiper
          rewind={true}
          autoplay={{ delay: 3000 }}
          loop={true}
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="rounded-xl min-h-[450px] max-h-[450px] overflow-hidden home-slider mySwiper"
        >
          <SwiperSlide className="min-h-[450px] max-h-[450px]">
            <img
              src="/image/banner1.jpg"
              alt="slid"
              className="h-full min-h-[450px] max-h-[450px]"
            />
          </SwiperSlide>
          <SwiperSlide className="min-h-[450px] max-h-[450px]">
            <img
              src="/image/banner2.jpg"
              alt="slid"
              className="h-full min-h-[450px] max-h-[450px]"
            />
          </SwiperSlide>
          <SwiperSlide className="min-h-[450px] max-h-[450px]">
            <img
              src="/image/banner3.jpg"
              alt="slid"
              className="h-full min-h-[450px] max-h-[450px]"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default Banner;
