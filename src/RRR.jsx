import React from 'react'
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import './RRR.css'

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles('dark', {
        backgroundColor: '#1A2027',
    }),
}));


export default function RRR() {
    return (
        <div>
            <Box sx={{
                flexGrow: 1,
                marginTop: {
                    xs: '25px', md: '50px'
                },
                padding: {
                    xs: '50px 0px'
                },
                backgroundColor: '#EAEAEA',
                boxShadow: '0px 0px 60px 30px #f8f3f3'
            }}>


                <Grid container sx={{ width: '80%', margin: 'auto' }} spacing={{ xs: 5, md: 1 }}>
                    {/* Card 1  */}
                    <Grid size={{ md: 4, xs: 12 }}
                        sx={{
                            // transform: 'scaleY(0.9)',
                            // border: '1px solid #6ABE52',
                        }}
                        className='box'
                    >
                        <Item
                            sx={{
                                color: 'white',
                                padding: "25px 0px",
                                borderRadius: "15px"
                            }}>

                            <div className="">
                                <Box
                                    component="img"
                                    src={require("./imgs/RRR/img1.png")}
                                    sx={{
                                        height: { xs: "80px" }, // Responsive height
                                        // border: "1px solid black"
                                    }}
                                    alt="RRR Image"
                                    className='img1'

                                />

                                <h1 style={{ color: 'black' }} className='lato-bold'>Reduce</h1>
                            </div>

                        </Item>
                    </Grid>



                    {/* Card 2  */}
                    <Grid size={{ md: 4, xs: 12 }}
                        sx={{
                            transform: 'scaleY(1.2)',
                            marginTop: { xs: '10px 10px', md: '10px' }
                            // border: '1px solid #6ABE52',
                        }}
                        className='box'
                    >
                        <Item
                            sx={{
                                backgroundColor: '#6ABE52',
                                color: 'white',
                                padding: "25px 0px",
                                borderRadius: "15px"
                            }}>

                            <div className="">
                                <img src={require("./imgs/RRR/img2.png")} alt="" className='img1' />
                            </div>

                            <div className="">
                                <h1 className='lato-bold'>Reuse</h1>
                            </div>
                        </Item>
                    </Grid>


                    {/* Card 3  */}
                    <Grid size={{ md: 4, xs: 12 }}
                        sx={{
                            // transform: 'scaleY(0.9)',
                            // border: '1px solid #6ABE52',
                        }}
                        className='box3'
                    >
                        <Item
                            sx={{
                                color: 'white',
                                padding: "25px 0px",
                                borderRadius: "15px"
                            }}>

                            <div className="">
                                <Box
                                    component="img"
                                    src={require("./imgs/RRR/img3.png")}
                                    sx={{
                                        height: { xs: "80px" }, // Responsive height
                                        // border: "1px solid black"
                                    }}
                                    alt="RRR Image"
                                    className='img3'
                                />

                                <h1 style={{ color: 'black' }} className='lato-bold'>Recycle</h1>
                            </div>

                        </Item>
                    </Grid>



                </Grid>
            </Box>

        </div >
    )
}
