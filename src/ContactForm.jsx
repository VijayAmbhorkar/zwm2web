import React, { useState } from 'react';
import {
  Box, TextField, Button, Typography,
  Grid, Paper, Stack
} from '@mui/material';
import { LocationOn, Phone, Email, CheckCircle } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const OWNER_PHONE = "9909628028";

  const validate = () => {
    let temp = {};
    temp.name = formData.name ? "" : "Name is required.";
    temp.email = (/$^|.+@.+..+/).test(formData.email) ? "" : "Email is not valid.";
    temp.phone = formData.phone.length === 10 ? "" : "Exactly 10 digits required.";
    temp.message = formData.message ? "" : "Message is required.";
    setErrors(temp);
    return Object.values(temp).every(x => x === "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true); // Celebration animation start karega

      setTimeout(() => {
        const msg = `Hi, I'm ${formData.name}.%0aEmail: ${formData.email}%0aPhone: ${formData.phone}%0aMsg: ${formData.message}`;
        window.open(`https://wa.me/${OWNER_PHONE}?text=${msg}`, '_blank');
        setSubmitted(false); // Reset state
      }, 2000);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', p: 2 }}>
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              zIndex: 9999, textAlign: 'center'
            }}
          >
            <Paper sx={{ p: 5, borderRadius: '50%', bgcolor: 'white', boxShadow: 10 }}>
              <CheckCircle sx={{ fontSize: 80, color: '#4caf50' }} />
              <Typography variant="h5" fontWeight="bold">Sending...</Typography>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>

      <Paper
        component={motion.div}
        animate={submitted ? { scale: 0.9, opacity: 0.5 } : { scale: 1, opacity: 1 }}
        elevation={4}
        sx={{ maxWidth: 950, mx: 'auto', p: { xs: 3, md: 5 }, borderRadius: 5, overflow: 'hidden' }}
      >
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Typography className='lato-bold' variant="h4" fontWeight="900" color="#558b2f" gutterBottom>
              Get In Touch
            </Typography>
            <form onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  label="Name" fullWidth required
                  name="name" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  error={!!errors.name} helperText={errors.name}
                />
                <TextField
                  label="Email" fullWidth required
                  name="email" value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  error={!!errors.email} helperText={errors.email}
                />
                <TextField
                  label="Phone Number" fullWidth required type="number"
                  name="phone" value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  error={!!errors.phone} helperText={errors.phone}
                />
                <TextField
                  label="Message" fullWidth required multiline rows={3}
                  name="message" value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  error={!!errors.message} helperText={errors.message}
                />
                <Button
                className='lato-bold'
                  type="submit" variant="contained"
                  sx={{ bgcolor: '#7cb342', '&:hover': { bgcolor: '#558b2f' }, py: 1.5, fontWeight: 'bold' }}
                >
                  SEND MESSAGE
                </Button>
              </Stack>
            </form>
          </Grid>

          <Grid item xs={12} md={5} sx={{ bgcolor: '#f9fbe7', borderRadius: 4, p: 3 }}>
            {/* <Box component="img" src="image_e2edfc.jpg" sx={{ width: '100%', borderRadius: 2, mb: 2 }} /> */}

            <Box>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119298.75407702212!2d72.91035549726563!3d20.868581000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0f3b032595e51%3A0x769270736a065b57!2sZero%20Waste%20Management%20LLP!5e0!3m2!1sen!2sin!4v1777701995541!5m2!1sen!2sin" width='100%' heighy='100%' title='Google Direction' allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </Box>
            <Stack spacing={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <LocationOn color="success" /> <Typography className='lato-regular' variant="body2">Block No. 302-304,<br /> Village Matwad,Nr. Paras Hotel,<br /> N.H. 8, Dist.Navsari-396430,<br /> Gujarat, India.</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Phone color="success" /> <Typography className='lato-regular' variant="body2"> +91 99096 28028 / +91 99134 28028</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Email color="success" /> <Typography className='lato-regular' variant="body2">info@zerowastemanagement.org</Typography>
              </Box>


              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography className='lato-regular' variant="body2">Follow Us: </Typography>
                <a href="https://www.facebook.com/Zerowastemgt/" target='_blank' rel="noreferrer"> <FacebookIcon color="success" /></a>
                <a href="https://www.linkedin.com/company/zero-waste-management/" target='_blank' rel="noreferrer"> <LinkedInIcon color="success" /></a>
                <a href="https://www.youtube.com/@zerowastemanagement7272" target='_blank' rel="noreferrer"> <YouTubeIcon color="success" /></a>
              </Box>


            </Stack>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ContactForm;