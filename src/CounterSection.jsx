import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import './CounterSection.css'
import Box from '@mui/material/Box';
import LanguageIcon from '@mui/icons-material/Language';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import GroupsIcon from '@mui/icons-material/Groups';
import RecyclingIcon from '@mui/icons-material/Recycling';
import ApartmentIcon from '@mui/icons-material/Apartment';
import Typography from '@mui/material/Typography';
import videoSource from './imgs/volanteer.mp4';

const CounterSection = (props) => {
    // Threshold ko 0.5 ya 0.6 rakhna behtar hota hai taaki 
    // aadha section dikhte hi animation shuru ho jaye.
    const { ref, inView } = useInView({
        triggerOnce: true, 
        threshold: 0.6,    
    });

    return (
        <div ref={ref} style={{ padding: '100px 0', margin:'0px 0px 100px 0px', textAlign: 'center', position: 'relative', overflow: 'hidden', clipPath: 'inset(0 0 0 0)', marginTop:'1px'}} className='main'>
            <video autoPlay muted loop style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: '-1',
            }}>
                <source src={videoSource} type="video/mp4" />
            </video>

            {/* Black Overlay Layer */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6))',
                zIndex: '-1'
            }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
                {props.content1.map((item, index) => (
                    <Box
                        className='Box lato-bold'
                        key={index}
                        sx={{
                            fontSize: { xs: '1rem', md: '2.5rem' },
                            //  fontWeight: 'bold',
                            color: 'white',
                            backgroundColor: '#297A06',
                            width: { xs: '150px', md: '220px' },
                            height: { xs: '150px', md: '220px' },
                            borderRadius: '50%',
                            margin: { xs: '0px auto 20px auto', lg: '0 auto' },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            boxShadow: '0px 10px 30px rgba(0,0,0,0.1)',
                            padding: '5px 0px'
                        }}
                    >
                        <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>
                            {item.num === 'one' && <LanguageIcon sx={{ fontSize: { xs: 20, md: 40 } }} />}
                            {item.num === 'two' && <AutoGraphIcon sx={{ fontSize: { xs: 20, md: 40 } }} />}
                            {item.num === 'three' && <GroupsIcon sx={{ fontSize: { xs: 20, md: 40 } }} />}
                            
                            <Typography className='lato-regular' sx={{ fontSize: { xs: '10px', md: '16px' } }}>
                                {item.item}
                            </Typography>
                        </span>

                        {/* FIX: InView check added for dynamic counters */}
                        {inView ? (
                            <>
                                {item.num === 'one' && <CountUp start={0} end={10} duration={3} suffix="+" />}
                                {item.num === 'two' && <CountUp start={0} end={5000} duration={3} suffix="+" />}
                                {item.num === 'three' && <CountUp start={0} end={150} duration={3} suffix="+" />}
                            </>
                        ) : (
                            "0"
                        )}
                    </Box>
                ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '15px' }}>
                <Box
                    className='Box'
                    sx={{
                        fontSize: { xs: '1rem', md: '2.5rem' },
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: '#297A06',
                        width: { xs: '150px', md: '220px' },
                        height: { xs: '150px', md: '220px' },
                        borderRadius: '50%',
                        margin: { xs: '0px auto 20px auto', md: '0px 0px 0px 20%', lg: '0px 0px 0px 25%' },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0px 10px 30px rgba(0,0,0,0.1)',
                        padding: '5px 0px'
                    }}
                >
                    <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>
                        <RecyclingIcon sx={{ fontSize: { xs: 20, md: 40 } }} />
                        <Typography className='lato-regular' sx={{ fontSize: { xs: '10px', md: '16px' } }}>
                            tonnes of waste turned into resources
                        </Typography>
                    </span>
                    {inView ? <CountUp className='lato-bold' start={0} end={60000} duration={3} suffix="+" /> : "0"}
                </Box>

                <Box
                    className='Box'
                    sx={{
                        fontSize: { xs: '1rem', md: '2.5rem' },
                        // fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: '#297A06',
                        width: { xs: '150px', md: '220px' },
                        height: { xs: '150px', md: '220px' },
                        borderRadius: '50%',
                        margin: { xs: '0px auto 20px auto' },
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0px 10px 30px rgba(0,0,0,0.1)',
                        padding: '5px 0px'
                    }}
                >
                    <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>
                        <ApartmentIcon sx={{ fontSize: { xs: 20, md: 40 } }} />
                        <Typography className='lato-regular' sx={{ fontSize: { xs: '10px', md: '16px' } }}>
                            Bio-CNG Plants commissioned and operational
                        </Typography>
                    </span>
                    {inView ? <CountUp className='lato-bold' start={0} end={10} duration={3} suffix="+" /> : "0"}
                </Box>
            </div>
        </div>
    );
};

export default CounterSection;