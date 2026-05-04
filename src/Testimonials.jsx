import React from 'react';
import Box from '@mui/material/Box';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import './Testimonials.css';

// import required modules
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import Typography from '@mui/material/Typography';

function Testimonials(props) {
    return (
        <>

            <section
                style={{
                    margin: '50px 0px'
                }}
            >

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <Typography
                        sx={{
                            textAlign: 'center',
                            fontSize: { xs: '18px', md: '22px' },
                            fontWeight: 'bolder',
                            // color: 'gray'
                        }}
                    >
                        Testimonials
                    </Typography>

                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        margin: '-6px 0px 0px 0px'
                    }}>
                        <Box sx={{
                            border: '2px solid green',
                            width: { xs: '25px', md: '40px' },
                            height: '0px'
                        }}></Box>

                        <Box sx={{
                            fontSize: { xs: '12px' }
                        }}>
                            <img src={require("./imgs/logo2.png")} style={{ height: '18px' , margin:'0px 1px'}} alt="" />
                        </Box>

                        <Box sx={{
                            border: '2px solid green',
                            width: { xs: '25px', md: '40px' },
                            height: '0px'
                        }}></Box>
                    </Box>
                </Box>

                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    loop={true} // Ye line slides ko infinite loop mein dal degi
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={true}
                    Autoplay settings
                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                    }}
                    modules={[EffectCoverflow, Pagination, Autoplay]}
                    className="mySwiperTestimonial"
                >

                    {
                        props.content1.map((item, index) => {
                            return <SwiperSlide className='swiper-slide-Testimonial'>

                                <div className="testimonial-div">
                                    <Box className="" sx={{ margin: { md: '50px 0px' } }}>
                                        <Typography
                                            className='text-size'>
                                            "{item.item}"
                                        </Typography>
                                    </Box>

                                    {/* <Box sx={{ border: '1px solid gray', margin: '5px 0px' }}></Box> */}


                                    <Box className="" sx={{
                                        display: 'flex',
                                        justifyContent: 'start',
                                        alignItems: 'end',
                                        // border: '1px solid red',
                                        padding: { xs: '10px 5px', md: '0px 10px' },
                                        margin: '25px 0px'
                                    }}>
                                        <img src={require(`${item.path}`)} alt='Testinomils' style={{
                                            height: '50px',
                                            width: '50px',
                                            borderRadius: '50px'
                                        }} />

                                        <div className="testimonial-card" style={{ margin: '0px 25px' }}>

                                            <Typography className='testimonial-card-name' sx={{
                                                fontWeight: 'bold'
                                            }}>{item.name}</Typography>


                                            <Typography className='testimonial-card-post'>{item.post}</Typography>
                                        </div>

                                    </Box>

                                </div>

                            </SwiperSlide>


                        })
                    }



                </Swiper>


            </section>
        </>
    )
}

export default Testimonials