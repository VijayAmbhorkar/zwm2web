import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import './OurProducts.css'
import { Box, Typography } from '@mui/material';
import { Card, CardContent } from '@mui/material';

function OurProducts(props) {
  // Custom Next Arrow component
  function NextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{ ...style, display: "block", background: "green", borderRadius: "50%" }}
        onClick={onClick}
      />
    );
  }

  // Custom Prev Arrow component
  function PrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{ ...style, display: "block", background: "green", borderRadius: "50%" }}
        onClick={onClick}
      />
    );
  }


  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 2000,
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
        breakpoint: 667,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ],
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />
  };

  return (
    <>
      <section style={{
        margin: '-50px auto 100px auto',
        width: '90%',

      }}>


        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography
            className='lato-bold'
            sx={{
              // fontWeight: 'bold',
              // color:'green',
              fontSize: { xs: '22px', md: '28px' }
            }}
          >Our Products</Typography>

          {/* Underline Highlight Box */}
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            margin: '-3px 0px 0px 0px'
          }}>
            <Box sx={{
              border: '2px solid #a0cf93',
              width: { xs: '55px', md: '70px' },
              height: '0px'
            }}></Box>

            <Box sx={{
              fontSize: { xs: '12px', md: '16px' }
            }}> <img src={require("./imgs/logo2.png")} style={{ height: '20px', margin: '0px 1px' }} alt="" /></Box>

            <Box sx={{
              border: '2px solid #a0cf93',
              width: { xs: '55px', md: '70px' },
              height: '0px'
            }}></Box>
          </Box>

        </Box>


        <div className="slider-container" id='one'>

          <Slider {...settings}>

            {
              props.content1.map((item, index) => {
                return <div>
                  <div className="one">
                    <div className="">
                      <img src={require(`${item.img}`)} className='img-height' style={{ width: '100%' }} alt="" />
                    </div>

                    <Card sx={{ maxWidth: '100%' }}>
                      <CardContent>
                        <Typography className='lato-bold' variant="h5" component="div">
                          {item.head}
                        </Typography>

                        {/* The sx prop handles the line clamping */}
                        <Typography
                          className='lato-regular'
                          color="text.secondary"
                          sx={{
                            display: '-webkit-box',
                            overflow: 'hidden',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 2, // Change this number for more/fewer lines
                          }}
                        >
                          {item.item}
                        </Typography>
                      </CardContent>
                    </Card>


                  </div>
                </div>
              })
            }




          </Slider>
        </div>

      </section>
    </>
  );
}

export default OurProducts