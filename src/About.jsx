import React from 'react'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';


export default function About() {
    return (
        <div>
            <Box sx={{
                flexGrow: 1,
                padding: {
                    xs: '50px 0px'
                },
            }}>


                <Grid container sx={{ width: '80%', margin: 'auto' }} spacing={{ xs: 5, md: 1 }}>
                    {/* Card 1  */}

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            component="img"
                            src={require('./imgs/Biofics/img1.jpeg')}
                            sx={{
                                height: "100%",
                                width: "100%"
                            }}
                        />
                    </Grid>


                    {/* Card 1  */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box className='lato-bold'
                            sx={{
                                fontSize: { xs: '22px', md: '28px' },
                                margin: '15px 0px',
                                padding: { xs: '10px 0px', md: '5px 0px' },
                                //    color:'green'
                            }}>Welcome To
                        </Box>

                        {/* Underline Highlight Box */}
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            margin: '-25px 0px 0px 0px'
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


                        <Box sx={{ color: "#006837", fontSize: { xs: '20px', md: '28px' } }} className='lato-bold'>
                            Zero Waste Management: Transforming Tomorrow
                        </Box>


                        <p className='lato-regular' style={{ color: 'grey' }}><b style={{ color: 'black' }}>Founded in 2016 in Surat, Zero Waste Management</b> is a forward-thinking waste management and bioenergy company committed to transforming organic waste into valuable resources. What started with a single composting unit has grown into a nationwide operation trusted by over <b style={{ color: 'black' }}>5,000 clients</b> and driven by a passionate team of <b style={{ color: 'black' }}>200+ experts.</b></p>

                        <p className='lato-regular' style={{ color: 'grey' }}>
                            At Zero Waste Management, we believe waste is not the end — it,s the beginning of sustainable solutions. Our work centers on creating a <b style={{ color: 'black' }}>Zero Waste to Landfill</b> future by delivering cutting-edge <b style={{ color: 'black' }}>Bio-CNG, biogas, and composting technologies</b> that reduce emissions, replace fossil fuels, and regenerate soil health.
                        </p>

                        <p className='lato-regular' style={{ color: 'grey' }}>By turning everyday organic waste into clean energy and organic fertilizers, we close the loop between cities and farms — creating cleaner communities, greener agriculture, and a more resilient planet.</p>
                    </Grid>





                </Grid>
            </Box>

        </div >
    )
}
