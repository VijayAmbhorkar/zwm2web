import React from 'react'
import Grid from '@mui/material/Grid';
import { Box, Typography } from '@mui/material';

function FounderSays() {
    return (
        <>

            <section>
                {/* First Founder */}
                <section style={{ width: '80%', margin: 'auto' }}>

                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                        <Typography
                        className='lato-bold'
                            sx={{
                                textAlign: 'center',
                                padding: '0px 0px 25px 0px',
                                display: { xs: 'block', lg: 'none' },
                                // fontWeight: 'bolder',
                                fontSize: { xs: '22px', md: '28px' },
                                // color: 'green'
                            }}
                        >What Founder Say</Typography>


                        {/* Underline Highlight Box */}
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            margin: '-30px 0px 0px 0px'
                        }}>
                            <Box sx={{
                                border: '2px solid #a0cf93',
                                width: { xs: '55px', md: '70px' },
                                display: { xs: 'block', lg: 'none' },
                                height: '0px'
                            }}></Box>

                            <Box sx={{
                                fontSize: { xs: '12px', md: '16px' },
                                display: { xs: 'block', lg: 'none' },

                            }}>☘️</Box>

                            <Box sx={{
                                border: '2px solid #a0cf93',
                                width: { xs: '55px', md: '70px' },
                                height: '0px',
                                display: { xs: 'block', lg: 'none' },
                            }}></Box>
                        </Box>
                    </Box>


                    <Grid container direction={{ xs: 'row-reverse' }}>
                        <Grid size={{ xs: 12, lg: 6 }} sx={{ padding: '10px' }}>
                            <img src={require('./imgs/Founders/img1.png')} style={{ height: '100%', width: '100%', borderRadius: '25px' }} alt="" />
                        </Grid>


                        <Grid size={{ xs: 12, lg: 6 }}>
                            <div className="" style={{
                                padding: '5px 25px'
                            }}>

                                <Box sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'start'
                                }}>
                                    <Typography
                                    className='lato-bold'
                                        sx={{
                                            display: { xs: 'none', lg: 'block' },
                                            fontSize: '25px',
                                            // fontWeight: 'bolder',
                                            // color: 'green'
                                        }}
                                    >What Founder Say</Typography>


                                    {/* Underline Highlight Box */}
                                    <Box sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        margin: '-10px 0px 0px 0px'
                                    }}>
                                        <Box sx={{
                                            border: '2px solid #a0cf93',
                                            width: { xs: '55px', md: '70px' },
                                            display: { xs: 'none', lg: 'block' },
                                            height: '0px'
                                        }}></Box>

                                        <Box sx={{
                                            fontSize: { xs: '12px', md: '16px' },
                                            display: { xs: 'none', lg: 'block' },

                                        }}> <img src={require("./imgs/logo2.png")} style={{ height: '18px' , margin:'0px 1px'}} alt="" /></Box>

                                        <Box sx={{
                                            border: '2px solid #a0cf93',
                                            width: { xs: '55px', md: '70px' },
                                            height: '0px',
                                            display: { xs: 'none', lg: 'block' },
                                        }}></Box>
                                    </Box>
                                </Box>


                                <Typography
                                className='lato-bold'
                                    sx={{
                                        padding: { xs: '25px 0px 5px 0px', md: '20px 0px 5px 0px' },
                                        // fontWeight: 'bold',
                                        fontSize: { xs: '20', md: '28px' },
                                        color:'green'
                                    }}
                                >
                                    The Minds Behind Our Mission
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: { xs: '14px', md: '15px' }
                                    }}
                                    className='lato-regular'
                                >
                                    As the force behind Biofics, Sunil Mahapatra is a visionary leader with an unyielding commitment to the environment. Having a solid operations and strategic planning background, he founded Biofics in 2016 with a single conviction — waste should never be wasted. Having evolved under his leadership from a small startup to a nation-wide leader in Bio-CNG, composting, and circular waste solutions, the company is a testament to his vision and commitment. Sunil leads the team with intention, grit, and an unrelenting commitment to impact
                                </Typography>

                                <Typography className='lato-bold' sx={{ padding: '20px 0px 0px 0px', fontSize: { xs: '16px', md: '20px', color: 'green' } }}>Liladhar Paunikar</Typography>
                                <Typography className='lato-bold' sx={{fontSize: { xs: '18px', md: '22px' } }}>Chief Executive Officer (CEO)</Typography>
                            </div>
                        </Grid>
                    </Grid>



                    {/*  Second Founder */}

                </section>

                <Box sx={{
                    width: '100%',
                    border: '1px solid gray',
                    opacity: '0.3',
                    margin: '10px 0px'
                }}></Box>


                {/* Second Founder */}
                <section style={{ width: '80%', margin: 'auto' }}>

                    {/* <Typography
                        sx={{
                            textAlign: 'center',
                            padding: '0px 0px 25px 0px',
                            display: { xs: 'block', lg: 'none' },
                            fontWeight: 'bolder',
                            fontSize: { xs: '22px', md: '28px' },
                            color: 'green'
                        }}
                    >What Founder Say</Typography> */}

                    <Grid container direction={{ xs: 'row-reverse', lg: 'row' }}>
                        <Grid size={{ xs: 12, lg: 6 }} sx={{ padding: '10px' }}>
                            <img src={require('./imgs/Founders/img1.png')} style={{ height: '100%', width: '100%', borderRadius: '25px' }} alt="" />
                        </Grid>


                        <Grid size={{ xs: 12, lg: 6 }}>
                            <div className="" style={{
                                padding: '5px 25px'
                            }}>
                                {/* <Typography
                                    sx={{
                                        display: { xs: 'none', lg: 'block' },
                                        fontSize: '25px',
                                        fontWeight: 'bolder'
                                    }}
                                >What Founder Say</Typography> */}

                                <Typography
                                className='lato-bold'
                                    sx={{
                                        padding: { xs: '25px 0px 5px 0px', md: '20px 0px 5px 0px' },
                                        // fontWeight: 'bold',
                                        fontSize: { xs: '20', md: '28px' },
                                        color:'green'
                                    }}
                                >
                                    The Visionaries Who Launched Biofics
                                </Typography>

                                <Typography
                                className='lato-regular'
                                    sx={{
                                        fontSize: { xs: '14px', md: '15px' }
                                    }}
                                >
                                    As the force behind Biofics, Sunil Mahapatra is a visionary leader with an unyielding commitment to the environment. Having a solid operations and strategic planning background, he founded Biofics in 2016 with a single conviction — waste should never be wasted. Having evolved under his leadership from a small startup to a nation-wide leader in Bio-CNG, composting, and circular waste solutions, the company is a testament to his vision and commitment. Sunil leads the team with intention, grit, and an unrelenting commitment to impact
                                </Typography>

                                <Typography className='lato-bold' sx={{ padding: '20px 0px 0px 0px',  fontSize: { xs: '16px', md: '20px', color: 'green' } }}>Dharmesh Damdoo</Typography>
                                <Typography className='lato-bold' sx={{ fontSize: { xs: '18px', md: '22px' } }}>Chief Technology Officer (CTO)</Typography>
                            </div>
                        </Grid>
                    </Grid>



                    {/*  Second Founder */}

                </section>


            </section>
        </>
    )
}

export default FounderSays