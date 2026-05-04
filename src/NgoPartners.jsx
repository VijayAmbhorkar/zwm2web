import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import './OurProducts.css'
import { Box, Typography } from '@mui/material';


function NgoPartners(props) {
    var settings = {
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,        // Bina ruke chalne ke liye
        speed: 8000,             // Is value ko badhane se motion aur slow/smooth hoga
        cssEase: 'linear',       // Constant speed ke liye
        infinite: true,
        arrows: false,
        dots: false,
        pauseOnHover: false,
        pauseOnFocus: false,
        draggable: false,        // Smoothness ke liye drag band karna behtar hai
        swipe: false,
        touchMove: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 467,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ],
    };

    return (
        <div>
            <section style={{
                margin: '0px auto 50px auto',
                width: '90%',
                // border: '1px solid red'
            }}>

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <Typography
                    className='lato-bold'
                        sx={{
                            // fontWeight: 'bold',
                            fontSize: { xs: '22px', md: '28px' }
                        }}
                    >OUR NGO & PARTNER</Typography>

                    {/* Underline Highlight Box */}
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        margin: '-2px 0px 0px 0px'
                    }}>
                        <Box sx={{
                            border: '2px solid #a0cf93',
                            width: { xs: '55px', md: '70px' },
                            height: '0px'
                        }}></Box>

                        <Box sx={{
                            fontSize: { xs: '12px', md: '16px' }
                        }}> <img src={require("./imgs/logo2.png")} style={{ height: '20px' , margin:'0px 1px'}} alt="" /></Box>

                        <Box sx={{
                            border: '2px solid #a0cf93',
                            width: { xs: '55px', md: '70px' },
                            height: '0px'
                        }}></Box>
                    </Box>

                </Box>


                <div className="slider-container">

                    <Slider {...settings}>

                        {
                            props.path.map((item, index) => {
                                return <div key={index}>
                                    <div className="one">
                                        <div className="" style={{ display: 'flex', justifyContent: 'center' }}>
                                            <img src={require(`${item.link}`)} style={{ height: '80px', width: '50%' }} alt="sd" />
                                        </div>
                                    </div>
                                </div>
                            })
                        }




                    </Slider>
                </div>

            </section>
        </div>
    )
}

export default NgoPartners