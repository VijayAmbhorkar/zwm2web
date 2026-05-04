import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';

export default function UpperTopaAppBar() {
    return (
        <Box sx={{ bgcolor: '#297A06', color: 'white', py: 1 }}>
            <Container maxWidth="lg">
                <Box className='lato-bold-italic' sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{
                        display: 'flex',
                        alignItems: 'center'
                    }}><EmailIcon /> info@zerowastemanagement.org</span>

                    <span style={{
                        display: 'flex',
                        alignItems: 'center'
                    }}><LocationOnIcon /> Surat, Gujarat</span>
                </Box>
            </Container>
        </Box>
    );
}