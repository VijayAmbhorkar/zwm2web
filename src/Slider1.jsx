import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './Slider1.css';

// import required modules
import { Pagination } from 'swiper/modules';
import { Autoplay, Navigation } from 'swiper/modules';

export default function App() {
    return (
        <>
            <Swiper
                direction={'vertical'}
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper-slider"
            >

                <SwiperSlide className='swiper-slide-slider'>
                    <picture>
                        {/* If screen width is 560px or less */}
                        <source
                            media="(max-width: 560px)"
                            srcSet={require("./imgs/Slider1/img5.jpeg")}
                        />
                        {/* Default / Above 560px */}
                        <img
                            src={require("./imgs/Slider1/img3.jpg")}
                            style={{ objectPosition: "top", width: "100%" }}
                            alt="Slider"
                        />
                    </picture>
                </SwiperSlide>

                <SwiperSlide className='swiper-slide'>
                    <img src={require("./imgs/SustainableInsights/img2.jpg")} style={{ objectPosition: "center" , height:'100%', width:'100%'}} alt="Slider" />
                </SwiperSlide>



                <SwiperSlide className='swiper-slide'>
                    <picture>
                        {/* If screen width is 560px or less */}
                        <source
                            media="(max-width: 560px)"
                            srcSet={require('./imgs/Slider1/img7.png')}
                        />
                        {/* Default / Above 560px */}
                        <img
                            src={"https://content.jdmagicbox.com/comp/def_content/waste-disposal-services/7-waste-disposal-services-7-v62sc.jpg"}
                            style={{ objectPosition: "top", height:'100%', width: "100%"}}
                            alt="Slider"
                        />
                    </picture>
                </SwiperSlide>


            </Swiper>
        </>
    );
}
