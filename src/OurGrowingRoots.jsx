import React, { useState, useEffect, useRef } from 'react';
import IndiaMap from './IndiaMap';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';

// --- Smooth Counter Logic Start ---
const AnimatedNumber = ({ target, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const elementRef = useRef(null);
    const hasStarted = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasStarted.current) {
                    hasStarted.current = true;
                    let startTime = null;

                    const animate = (currentTime) => {
                        if (!startTime) startTime = currentTime;
                        const progress = Math.min((currentTime - startTime) / duration, 1);

                        // Easing function for smoothness (Ease Out Quad)
                        const easeOutProgress = 1 - (1 - progress) * (1 - progress);

                        setCount(Math.floor(easeOutProgress * target));

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.5 } // 50% section visible hone par trigger hoga
        );

        if (elementRef.current) observer.observe(elementRef.current);
        return () => observer.disconnect();
    }, [target, duration]);

    // Number formatting with commas
    return <span ref={elementRef}>{count.toLocaleString()}</span>;
};
// --- Smooth Counter Logic End ---

function OurGrowingRoots(props) {
    return (
        <div className="" style={{ backgroundColor: '#6ABE52', color: 'white',margin:'100px 0px' }}>
            <Box sx={{ flexGrow: 1, width: '95%', margin: 'auto', padding: { xs: '15px 0px', md: '50px 0px' } }}>
                <Grid container sx={{ justifyContent: { xs: 'center', lg: 'start' } }}>
                    <Grid size={{ xs: 12, lg: 4 }} sx={{ textAlign: 'center' }}>
                        <Typography
                        className='lato-bold'
                            sx={{
                                fontSize: { xs: '1.5rem', md: '2rem', lg: '2.3rem' },
                                // fontWeight: 'bold'
                            }}
                        >
                            Our Growing Roots
                        </Typography>
                    </Grid>

                    <Grid size={{ xs: 12, lg: 4 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography className='lato-regular'
                            sx={{ fontSize: '12px', padding: { xs: '0px 0px 10px 0px', lg: '0px' } }}>
                            Across nine facilities, we've helped over 10,000 clients in 19 states
                        </Typography>
                    </Grid>
                </Grid>

                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <IndiaMap />
                    </Grid>

                    <Grid
                        size={{ xs: 12, lg: 6 }}
                        sx={{ display: 'flex', justifyContent: 'end' }}>

                        <Box
                            sx={{
                                width: { xs: '100%', lg: '50%' },
                                height: { xs: '100%', lg: '130%' },
                                backgroundColor: '#025e30',
                                padding: { xs: '15px 15px', lg: '15% 50px' },
                                margin: { xs: '0px', lg: '-25% 0px' },
                                borderRadius: '40px'
                            }}
                        >

                            {
                                props.content1.map((item, index) => {
                                    return <div className="" key={index}>
                                        <Typography className='lato-regular' sx={{ letterSpacing: '3px', fontSize: { xs: '15px', md: '20px', textTransform: 'uppercase' } }}>{item.item}</Typography>
                                        <div style={{ position: 'relative' }}>
                                            <img
                                                src={require('./imgs/OurGrowthRoots/img1.png')}
                                                style={{
                                                    filter: 'invert(30%) sepia(90%) saturate(50%) hue-rotate(145deg) brightness(100%) contrast(105%)'
                                                }}
                                                alt="Growth background"
                                            />
                                            <Typography
                                            className='lato-regular'
                                                sx={{
                                                    position: 'absolute',
                                                    top: '0px',
                                                    left: '0px',
                                                    fontSize: { xs: '32px', md: '50px' },
                                                    margin: 0
                                                }}
                                            >
                                                {
                                                    item.num === 'one' && <AnimatedNumber target={1628426} />
                                                }

                                                {
                                                    item.num === 'two' && <span>~ <AnimatedNumber target={150} /></span>
                                                }

                                                {
                                                    item.num === 'three' && <AnimatedNumber target={250000} />
                                                }

                                            </Typography>

                                            <Typography className='lato-regular' sx={{ fontSize: { xs: '10px', md: '12px' }, opacity: '0.7' }}>{item.text}</Typography>
                                        </div>
                                        <br /><br />
                                    </div>

                                })
                            }

                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </div>
    );
}

export default OurGrowingRoots;