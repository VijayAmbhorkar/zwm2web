import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import Grid from '@mui/material/Grid';
import './ServicesAccordion.css';
// import './index.css'

export default function ServicesAccordion(props) {
    return (
        <div style={{
            width: '90%',
            margin: 'auto',
            marginBottom: '100px'
        }}>


            <Typography
                className='lato-bold'
                sx={{
                    fontSize: { xs: 22, md: 28 },
                    backgroundColor: '#016533',
                    display: 'inline',
                    padding: '10px',
                    borderRadius: '35px 35px 0px 25px',
                    color: 'white',
                }}

            >
                ♻ Our Services
            </Typography>

            <section
                style={{
                    backgroundColor: '#6ABE52',
                    padding: '50px 25px',
                    borderRadius: '25px',
                }}
            >



                <Accordion defaultExpanded
                    sx={{
                        // border: '1px solid #016533',
                        backgroundColor: '#6ABE52',
                        // borderRadius: '50px',
                        boxShadow: '0px 0px 5px #000'
                    }}>

                    <AccordionSummary className='one'>

                        <Grid
                            container
                            style={{
                                display: 'flex',
                                justifyContent: 'space-around',
                                width: '100%',
                            }}
                        >

                            <Grid size={{ xs: 8, md: 4 }} sx={{
                                display: 'flex',
                                justifyContent: 'space-around',
                                alignItems: 'center'
                            }}>
                                <Typography
                                    className='lato-bold'
                                    sx={{
                                        color: 'white',
                                        padding: '5px'
                                    }}
                                >01</Typography>

                                <Typography
                                    className='lato-regular'
                                    sx={{
                                        fontSize: { xs: 16, md: 28, lg: 32 },
                                        color: 'white',
                                        padding: '5px',
                                        // fontWeight: 'bold'
                                    }}
                                >Waste Solutions</Typography>
                            </Grid>


                            <Grid size={{ md: 7 }}
                                sx={{
                                    display: { xs: 'none', md: 'flex' },
                                    justifyContent: 'end',
                                    alignItems: 'center',
                                    color: 'white'
                                }}
                            >
                                <Typography className='lato-regular'>
                                    The waste producer handles the segregation and temporary storage of waste materials.
                                </Typography>

                            </Grid>

                            <Grid size={1} sx={{ textAlign: 'end' }}>
                                <span
                                    className='item'
                                    style={{
                                        padding: '10px',
                                        border: '1px solid white',
                                        display: 'inline-block',
                                        borderRadius: '25px',
                                        color: 'white'
                                    }}
                                >
                                    <NorthEastIcon />
                                </span>
                            </Grid>


                            {/*  */}
                            <Grid size={{ xs: 12, md: 0 }}
                                sx={{
                                    display: { xs: 'flex', md: 'none' },
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    color: 'white',
                                    padding: '5px 0px',
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: { xs: 12 },
                                    }}
                                >The waste producer handles the segregation and temporary storage of waste materials.</Typography>
                            </Grid>

                        </Grid>

                    </AccordionSummary>

                    <AccordionDetails>
                        <img src={require('./imgs/ServiceAcxordion/img1.jpg')}
                            style={{
                                height: '400px',
                                objectFit: 'cover',
                                width: '100%',
                                borderRadius: '25px'
                            }}
                            alt="" />
                    </AccordionDetails>

                </Accordion>


                {
                    props.content1.map((item, index) => {
                        return <Accordion
                            key={index}
                            sx={{
                                // border: '1px solid #016533',
                                backgroundColor: '#6ABE52',
                                // borderRadius: '50px 50px 0px 0px',
                                margin: '50px 0px',
                                boxShadow: '0px 0px 5px #000'
                            }}>

                            <AccordionSummary className='one'>

                                <Grid
                                    container
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-around',
                                        width: '100%',
                                    }}
                                >

                                    <Grid size={{ xs: 8, md: 4 }} sx={{
                                        display: 'flex',
                                        justifyContent: 'space-around',
                                        alignItems: 'center'
                                    }}>
                                        <Typography
                                            className='lato-bold'
                                            sx={{
                                                color: 'white',
                                                padding: '5px'
                                            }}
                                        >{item.item}</Typography>

                                        <Typography
                                            className='lato-regular'
                                            sx={{
                                                fontSize: { xs: 16, md: 28, lg: 32 },
                                                color: 'white',
                                                padding: '5px',
                                                // fontWeight: 'bold'
                                            }}
                                        >{item.head}</Typography>
                                    </Grid>


                                    <Grid size={{ md: 7 }}
                                        sx={{
                                            display: { xs: 'none', md: 'flex' },
                                            justifyContent: 'end',
                                            alignItems: 'center',
                                            color: 'white'
                                        }}
                                    >
                                        <Typography className='lato-regular'>{item.text}</Typography>
                                    </Grid>

                                    <Grid size={1} sx={{ textAlign: 'end' }}>
                                        <span
                                            className='item'
                                            style={{
                                                padding: '10px',
                                                border: '1px solid white',
                                                display: 'inline-block',
                                                borderRadius: '25px',
                                                color: 'white'
                                            }}
                                        >
                                            <NorthEastIcon />
                                        </span>
                                    </Grid>


                                    {/*  */}
                                    <Grid size={{ xs: 12, md: 0 }}
                                        sx={{
                                            display: { xs: 'flex', md: 'none' },
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            color: 'white',
                                            padding: '5px 0px',
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: { xs: 12 },
                                            }}
                                        >The waste producer handles the segregation and temporary storage of waste materials.</Typography>
                                    </Grid>

                                </Grid>

                            </AccordionSummary>

                            <AccordionDetails>
                                <img src={require('./imgs/ServiceAcxordion/img1.jpg')}
                                    style={{
                                        height: '400px',
                                        objectFit: 'cover',
                                        width: '100%',
                                        borderRadius: '25px'
                                    }}
                                    alt="" />
                            </AccordionDetails>

                        </Accordion>
                    })
                }




            </section>
        </div>
    );
}
