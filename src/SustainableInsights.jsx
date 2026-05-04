import React from 'react';
import './SustainableInsights.css'
import { Box, Grid, Typography } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';

function SustainableInsights(props) {
    return (
        <section className='bg-img main-section'>
            <div className="dark-div"></div>


            <div className="" style={{
                width: '80%',
                margin: 'auto',
                // border: '1px solid red',
                position: 'relative',
                zIndex: '5',
                padding: '25px 0px'
            }}>

                <div className="" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',

                }}>
                    <Box>
                        <Typography
                            className='white-text-shadow'
                            sx={{
                                color: '#2a835a',
                                fontWeight: 'bolder',
                                fontSize: '28px'
                            }}
                        >
                            Sustainable Insights
                        </Typography>
                    </Box>

                    <Box>
                        <Box sx={{ display: 'flex', flexDirection: 'row', p: 1, gap: 1 }}>
                            <FacebookIcon sx={{
                                filter: 'drop-shadow(0px 0px 3px white) drop-shadow(0px 0px 5px white)',
                                margin: '0px 10px',
                                backgroundColor: 'black',
                                borderRadius: '50px',
                                color: 'white',
                                padding: '5px'
                            }} />


                            <XIcon sx={{
                                filter: 'drop-shadow(0px 0px 3px white) drop-shadow(0px 0px 5px white)',
                                margin: '0px 10px',
                                backgroundColor: 'black',
                                borderRadius: '50px',
                                color: 'white',
                                padding: '5px'
                            }} />


                            <InstagramIcon sx={{
                                filter: 'drop-shadow(0px 0px 3px white) drop-shadow(0px 0px 5px white)',
                                margin: '0px 10px',
                                backgroundColor: 'black',
                                borderRadius: '50px',
                                color: 'white',
                                padding: '5px'
                            }} />

                        </Box>

                        <Typography sx={{
                            color: 'white',
                            padding: '0px 10px 0px 0px',
                            fontWeight: '550'
                        }}>
                            Join Us in Making a Difference
                        </Typography>
                    </Box>



                </div>

                <Grid container sx={{
                    padding: '25px 0px'
                }}>

                    <Grid size={{ xs: 12, lg: 6 }}>

                        <Typography
                            className='white-text-shadow'
                            sx={{
                                fontSize: { xs: '25px' },
                                fontWeight: 'bold',
                                color: "#2a835a"
                            }}
                        >
                            EcoLogue: The EcoFlow Blog
                        </Typography>

                        <Grid container sx={{ justifyContent: { xs: 'center', lg: 'start' } }}>

                            {
                                props.content1.map((item, index) => {
                                    return <Grid size={{ xs: 12, md: 5 }} key={index} sx={{ padding: '5px' }}>
                                        <Box sx={{
                                            padding: '5px 10px',
                                            backgroundColor: '#6ABE52',
                                            borderRadius: '25px',
                                            overflow: 'hidden'
                                        }}>

                                            <img src={require('./imgs/SustainableInsights/img1.jpg')}
                                                style={{
                                                    height: '100%',
                                                    width: '100%',
                                                    borderRadius: '15px'
                                                }}
                                                alt="" />

                                            <Typography sx={{
                                                color: 'white',
                                                fontWeight: 'bold'
                                            }}>Community Cleanup: Our Recent Success</Typography>

                                            <Typography sx={{
                                                color: 'white',
                                                fontSize: '12px'
                                            }}>Learn how our Surat team rallied to community cleanup in...</Typography>

                                            <Typography className='read-more-hover-text' sx={{
                                                color: '#025E30',
                                                backgroundColor: 'white',
                                                display: 'inline-block',
                                                fontSize: '10px',
                                                padding: '5px 10px',
                                                borderRadius: '25px',
                                                cursor: 'pointer'
                                            }}>
                                                <span
                                                    className='read-more-hover-span'
                                                    style={{
                                                        padding: '3px',
                                                        borderRadius: '25px'
                                                    }}>→</span> &nbsp;
                                                Read More
                                            </Typography>
                                        </Box>
                                    </Grid>
                                })
                            }
                        </Grid>
                    </Grid>



                    <Grid size={{ xs: 12, lg: 6 }} sx={{
                        // border: '1px solid red'
                    }}>

                        <div className="" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%' }}>
                            <Typography
                                className='white-text-shadow'
                                sx={{
                                    fontSize: { xs: '2rem', md: '2rem' },
                                    fontWeight: 'bold',
                                    color: "#2a835a",
                                    padding: { xs: '50px 0px 0px 0px', lg: '0px' }
                                }}
                            >Our Story in Action</Typography>


                            <Box sx={{
                                backgroundColor: '#6ABE52',
                                padding: '15px',
                                height: '100%',
                                width: '100%',
                                borderRadius: '15px'
                            }}>
                                <br />

                                <Box sx={{ /*border: '1px solid red', */ height: '70%' }}>
                                    <iframe style={{
                                        height: '300px',
                                        width: '100%',
                                        borderRadius: '25px'
                                    }} src="https://www.youtube.com/embed/kdK7U6JjQ5A?si=POUUV3VVCqcFtGN5" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                                </Box>
                                <br />
                                <br />
                                <Typography
                                    sx={{
                                        color: 'white',
                                        fontWeight: 'bolder'
                                    }}
                                >Watch how we create a cleaner future for Surat and beyond.</Typography>

                            </Box>
                        </div>
                    </Grid>
                </Grid>

            </div>


        </section>
    )
}

export default SustainableInsights