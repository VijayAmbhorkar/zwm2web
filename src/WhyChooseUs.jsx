import React from 'react'
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Fab from '@mui/material/Fab';
import PhoneForwardedIcon from '@mui/icons-material/PhoneForwarded';
import './WhyChooseUs.css';
import CompostIcon from '@mui/icons-material/Compost';
import Box from '@mui/material/Box';
import AirlineStopsIcon from '@mui/icons-material/AirlineStops';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';


function WhyChooseUs(props) {
    return (
        <div style={{ width: '90%', marginBottom: '100px', margin: 'auto' }}>

            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
            }}>

                <Typography
                    className='lato-bold'
                    sx={{
                        textTransform: 'uppercase', // Corrected property name
                        // fontWeight:'bold',
                        // color: 'gray'
                    }}
                >
                    ♻ Why Choose Us
                </Typography>



                {/* Underline Highlight Box */}
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    margin: '-2px 0px 0px 0px'
                }}>
                    <Box sx={{
                        border: '2px solid #a0cf93',
                        width: { xs: '70px' },
                        height: '0px'
                    }}></Box>

                    <Box sx={{
                        fontSize: { xs: '12px', md: '16px' }
                    }}> <img src={require("./imgs/logo2.png")} style={{ height: '16px', margin: '0px 1px' }} alt="" /></Box>

                    <Box sx={{
                        border: '2px solid #a0cf93',
                        width: { xs: '70px' },
                        height: '0px'
                    }}></Box>
                </Box>
            </Box>


            <Grid container>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography
                        className='lato-bold'
                        sx={{
                            fontSize: { xs: 16, md: 32 },
                            color:'green'
                        }}
                    >
                        Choose Our Eco Friendly Waste Management Solutions
                    </Typography>
                </Grid>


                <Grid size={{ xs: 12, md: 6 }}
                    sx={{
                        display: 'flex',
                        justifyContent: 'end'
                    }}
                >
                    <Fab variant="extended"
                        className='contact lato-bold'
                        sx={{
                            backgroundColor: 'green',
                            color: 'white',
                        }}>
                        <PhoneForwardedIcon sx={{ mr: 1 }} />
                        Contact Us
                    </Fab>
                </Grid>
            </Grid>


            {/*  */}
            <Grid container>

                <Grid size={{ lg: 3 }}
                    sx={{
                        display: { xs: 'none', lg: 'block' }
                    }}>

                    <img src={require('./imgs/img2.jpg')}
                        style={{
                            height: '99%',
                            width: '100%'
                        }}
                        alt="" />

                </Grid>


                <Grid size={{ xs: 12, lg: 9 }}
                    sx={{
                        // border: '1px solid red',
                        padding: '10px'
                    }}>


                    <Box className=""
                        sx={{
                            backgroundColor: '#6abe52',
                            height: { xs: '950px', md: '100vh' },
                            padding: '10px'
                        }}>


                        <Grid container sx={{
                            height: '100%'
                        }}>


                            {
                                props.content1.map((item, index) => {
                                    return <Grid size={{ xs: 6, md: 4 }}
                                        key={index}
                                    >
                                        <Grid container
                                            sx={{
                                                position: 'relative',
                                                // border: '1px solid black',
                                                height: '100%',
                                                padding: '5px'
                                            }}

                                            className='one'

                                        >
                                            <Grid size={6}
                                                className='two'
                                            ></Grid>


                                            <Grid size={6}
                                                className='three'
                                            ></Grid>



                                            <div
                                                className='four'

                                                style={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    height: '100%',
                                                    width: '100%',
                                                    // border: '1px solid yellow',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    textAlign: 'center',
                                                    padding: '50px 15px',
                                                }}
                                            >

                                                <div className="five">
                                                    {
                                                        item.id === 'one' && <ModelTrainingIcon
                                                            sx={{
                                                                fontSize: { xs: 32, md: 40, lg: 46 }
                                                            }}
                                                        />
                                                    }

                                                    {
                                                        item.id === 'two' && <AirlineStopsIcon
                                                            sx={{
                                                                fontSize: { xs: 32, md: 40, lg: 46 }
                                                            }}
                                                        />
                                                    }


                                                    {
                                                        item.id === 'three' && <CompostIcon
                                                            sx={{
                                                                fontSize: { xs: 32, md: 40, lg: 46 }
                                                            }}
                                                        />
                                                    }

                                                    {
                                                        item.id === 'four' && <Typography
                                                            sx={{
                                                                fontSize: { xs: 32, md: 40, lg: 46 }
                                                            }}
                                                        >♻</Typography>
                                                    }


                                                    {
                                                        item.id === 'five' && <AcUnitIcon
                                                            sx={{
                                                                fontSize: { xs: 32, md: 40, lg: 46 }
                                                            }}
                                                        />
                                                    }

                                                    {
                                                        item.id === 'six' && <AutorenewIcon
                                                            sx={{
                                                                fontSize: { xs: 32, md: 40, lg: 46 }
                                                            }}
                                                        />
                                                    }

                                                    <Typography
                                                        className='lato-bold'
                                                        sx={{
                                                            // fontWeight: 'bold',
                                                            fontSize: { xs: 14, lg: 16 }
                                                        }}
                                                    >{item.head}</Typography>

                                                    <Typography
                                                        className='lato-regular'
                                                        sx={{
                                                            fontSize: { xs: 12, lg: 14 }
                                                        }}
                                                    >{item.item}</Typography>
                                                </div>

                                            </div>
                                        </Grid>
                                    </Grid>
                                })
                            }








                        </Grid>

                    </Box>
                </Grid>


            </Grid>


        </div>
    )
}

export default WhyChooseUs