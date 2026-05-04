import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import './Footer.css'
function Footer(props) {
    return (
        <section className='footer-main-section' style={{
            width: '100%',
            position: 'relative',
            border: '1px solid yellow'
        }}>

            <Box sx={{
                position: 'absolute',
                top: '-50px',
                left: '0%',
                width: '100%',
                height: '50px', // Jitni image ki height hai
                // border: '1px solid red',
                // Main Logic yahan hai:
                backgroundImage: `url(${require('./imgs/footerpng.png')})`,
                backgroundRepeat: 'repeat-x', // Sirf width me repeat hoga
                backgroundSize: 'contain', // Ya fir pixel size de sakte ho (e.g., 'auto 50px')
            }}>
            </Box>

            {/* Content Box */}
            <Box sx={{
                width: '80%',
                margin: 'auto',
                // border: '1px solid red'
            }}>

                <Grid container>

                    <Grid size={{ xs: 12, md: 3 }}>
                        <Box sx={{
                            // border: '1px solid yellow'
                        }}>
                            <Box>
                                <Box
                                    component="img"
                                    sx={{
                                        height: { xs: '50px', lg: '80px' },
                                        // width: 350,
                                    }}
                                    alt="The house from the offer."
                                    src={require('./imgs/logo.png')}
                                />
                            </Box>

                            <Box>
                                <ul style={{ listStyle: 'none', color: 'white' }}>
                                    <li style={{ margin: '10px 0px' }}>
                                        <Typography className='lato-bold' sx={{
                                            // fontWeight: 'bolder'
                                        }}>Our Services</Typography>
                                    </li>
                                    {
                                        props.OurServices.map((item, index) => {
                                            return <li key={index} className='res-fontSize lato-regular' style={{ padding: '5px' }}> <span style={{ color: 'orange', fontWeight: 'bolder' }}>✓</span> {item.item}</li>
                                        })
                                    }
                                </ul>
                            </Box>
                        </Box>
                    </Grid>



                    <Grid size={{ xs: 12, md: 4 }}>
                        <Box sx={{
                            // border: '1px solid yellow'
                        }}>
                            <Box>
                                <ul style={{ listStyle: 'none', color: 'white' }}>
                                    <li style={{ margin: '10px 0px' }}>
                                        <Typography className='lato-bold' sx={{
                                            // fontWeight: 'bolder'
                                        }}>Our Products</Typography>
                                    </li>

                                    {
                                        props.OurProducts.map((item, index) => {
                                            return <li key={index} className='res-fontSize lato-regular' style={{ padding: '5px' }}> <span style={{ color: 'orange', fontWeight: 'bolder' }}>✓</span> {item.item}</li>
                                        })
                                    }
                                </ul>
                            </Box>
                        </Box>
                    </Grid>



                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box sx={{
                            // border: '1px solid yellow'
                        }}>
                            <Box>
                                <ul style={{ listStyle: 'none', color: 'white' }}>
                                    <li style={{ margin: '10px 0px' }}>
                                        <Typography className='lato-bold' sx={{
                                            // fontWeight: 'bolder'
                                        }}>Contact Us</Typography>
                                    </li>

                                    {
                                        props.ContactUs.map((item, index) => {
                                            return <li  key={index} className='res-fontSize' style={{ padding: '5px', }}>
                                                <span style={{ color: 'orange', fontWeight: 'bolder' }}>✓ </span>
                                                <a href={item.link} className='lato-regular' rel="noreferrer" style={{ textDecoration: 'none', color: 'white' }}>{item.item}</a>
                                            </li>

                                        })
                                    }
                                </ul>
                            </Box>
                        </Box>
                    </Grid>

                </Grid>

            </Box>

        </section>
    )
}

export default Footer