import * as React from 'react';
import {
    AppBar, Box, CssBaseline, Divider, Drawer, IconButton, List,
    ListItem, ListItemButton, ListItemText, Toolbar,
    Typography, Button, useScrollTrigger, Slide, Menu, MenuItem, Collapse
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close'; // Cross icon ke liye
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const drawerWidth = 280;

const navConfig = [
    { label: 'Home', dropdown: false },
    { label: 'About', dropdown: true, subItems: ['Our Story', 'Team', 'Mission'] },
    { label: 'Services', dropdown: true, subItems: ['Web Dev', 'App Dev', 'SEO'] },
    {
        label: 'Our Products',
        dropdown: true,
        subItems: [
            'Decentralised Waste Management System',
            'Material Recovery Facilities (MRF Plant)',
            'Shredding Machine',
            'Screw Extruder Machine',
            'Agglomerator Machine',
            'Composting',
            'Biogas'
        ]
    },
    { label: 'Contact', dropdown: false },
];

// --- Scroll Logic ---
function HideOnScroll(props) {
    const { children } = props;
    const trigger = useScrollTrigger();
    return (
        <Slide appear={false} direction="down" in={trigger}>
            {children}
        </Slide>
    );
}

// --- Desktop Dropdown Component ---
const DesktopNavButton = ({ item }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    return (
        <Box onMouseEnter={handleOpen} onMouseLeave={handleClose} sx={{ display: 'inline-block' }}>
            <Button
                sx={{ color: 'black', textTransform: 'none', fontWeight: 500, mx: 1 }}
                endIcon={item.dropdown ? <KeyboardArrowDownIcon /> : null}
            >
                {item.label}
            </Button>
            {item.dropdown && (
                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    disableScrollLock={true}
                    MenuListProps={{ onMouseLeave: handleClose }}
                    sx={{ pointerEvents: 'none' }}
                    PaperProps={{ sx: { pointerEvents: 'auto', mt: 1, minWidth: 180, boxShadow: 3 } }}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                >
                    {item.subItems.map((sub) => (
                        <MenuItem key={sub} onClick={handleClose} sx={{ fontSize: '14px' }}>
                            {sub}
                        </MenuItem>
                    ))}
                </Menu>
            )}
        </Box>
    );
};

function Header(props) {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [mobileDropdown, setMobileDropdown] = React.useState("");

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
        if (mobileOpen) setMobileDropdown("");
    };

    const handleMobileDropdown = (label) => {
        setMobileDropdown(mobileDropdown === label ? "" : label);
    };

    // --- Mobile Drawer Content ---
    const drawer = (
        <Box sx={{ textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
                <Typography variant="h6" className='lato-regular' sx={{ fontWeight: 'bold' }}>MENU</Typography>
                {/* Yahan MenuIcon ko CloseIcon se replace kiya gaya hai */}
                <IconButton onClick={handleDrawerToggle}>
                    <CloseIcon sx={{ color: 'black' }} />
                </IconButton>
            </Box>
            <Divider />
            <List sx={{ pt: 0 }}>
                {navConfig.map((item) => (
                    <React.Fragment key={item.label}>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={() => item.dropdown ? handleMobileDropdown(item.label) : handleDrawerToggle()}
                                sx={{ py: 1.5 }}
                            >
                                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 500 }} />
                                {item.dropdown ? (mobileDropdown === item.label ? <ExpandLess /> : <ExpandMore />) : null}
                            </ListItemButton>
                        </ListItem>
                        {item.dropdown && (
                            <Collapse in={mobileDropdown === item.label} timeout="auto" unmountOnExit>
                                <List component="div" disablePadding sx={{ bgcolor: '#f5f5f5' }}>
                                    {item.subItems.map((sub) => (
                                        <ListItemButton key={sub} sx={{ pl: 4 }} onClick={handleDrawerToggle}>
                                            <ListItemText primary={sub} primaryTypographyProps={{ fontSize: '14px' }} />
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Collapse>
                        )}
                    </React.Fragment>
                ))}
            </List>
        </Box>
    );

    // Navbar Content
    const navContent = (
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: '64px', sm: '70px' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography variant="h6" component="div" sx={{ color: 'black', fontWeight: 'bold' }}>
                    <img src={require("./imgs/logo.png")} height={"50px"} alt="" />
                </Typography>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                {navConfig.map((item) => (
                    <DesktopNavButton key={item.label} item={item} />
                ))}
            </Box>

            <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{ display: { md: 'none' }, color: 'black' }}
            >
                <MenuIcon />
            </IconButton>
        </Toolbar>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />

            <AppBar component="nav" position="static" sx={{ bgcolor: 'white', borderBottom: '1px solid #eee' }} elevation={0}>
                {navContent}
            </AppBar>

            <HideOnScroll {...props}>
                <AppBar sx={{ bgcolor: 'white', boxShadow: 3 }}>
                    {navContent}
                </AppBar>
            </HideOnScroll>

            <Box component="nav">
                <Drawer
                    variant="temporary"
                    anchor="right"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
            </Box>
        </Box>
    );
}

export default Header;