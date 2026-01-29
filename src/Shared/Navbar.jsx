import React, { useState } from 'react';
import { Link } from "react-router-dom";
import Button_Customize from "../Shared/Button_Customize";
import useAuth from "../hooks/useAuth";
import useAdmin from "../hooks/useAdmin"
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
  Typography,
  styled,
  ClickAwayListener,
  Paper,
} from '@mui/material';
import { FaHome, FaCalendarAlt, FaPlayCircle, FaImages, FaTachometerAlt, FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';
import { HiMenu } from 'react-icons/hi';
import useModerator from '../hooks/useModerator';
import { useTheme } from '../Providers/ThemeProvider';
import { motion } from 'framer-motion';

const CustomAppBar = styled(AppBar)(() => ({
  backgroundColor: 'white',
  color: 'black',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  transition: 'background-color 0.3s ease, color 0.3s ease',
}));

const IconWrapper = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  fontSize: '1.25rem',
  color: '#2463ea',
});

const Navbar = () => {
  const { logout, user } = useAuth();
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [isAdmin] = useAdmin()
  const [isModerator] = useModerator()

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setIsOpen(open);
  };

  const handleAvatarClick = () => {
    setShowLogout((prev) => !prev);
  };

  const handleLogout = () => {
    setShowLogout(false);
    logout();
  };

  const menuItems = user ? [
    { text: 'Home', icon: <FaHome />, path: '/' },
    { text: 'Events', icon: <FaCalendarAlt />, path: '/event' },
    { text: 'Reels', icon: <FaPlayCircle />, path: '/reels' },
    { text: 'Gallery', icon: <FaImages />, path: '/gallery' },
    { text: 'Dashboard', icon: <FaTachometerAlt />, path: isAdmin && '/dashboard/admin-profile' || isModerator && '/dashboard/mod/user-profile' || user && '/dashboard/user/user-profile' },
  ] : [];

  const drawerContent = (
    <Box
      sx={{
        width: 280,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      {user && (
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            src={user?.photoURL || 'https://avatars.githubusercontent.com/u/86664820?v=4'}
            alt="User avatar"
            sx={{ width: 40, height: 40 }}
          />
          <Typography variant="subtitle1" fontWeight="medium">
            {user?.displayName || 'User'}
          </Typography>
        </Box>
      )}

      <Divider />

      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              sx={{
                borderRadius: 1,
                mx: 1,
                '&:hover': {
                  backgroundColor: 'rgba(36, 99, 234, 0.08)',
                  '& .MuiListItemIcon-root': {
                    color: '#2463ea',
                  },
                  '& .MuiListItemText-primary': {
                    color: '#2463ea',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                <IconWrapper>{item.icon}</IconWrapper>
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {user ? (
          <Button_Customize
            onClick={handleLogout}
            name={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FaSignOutAlt />
                Logout
              </Box>
            }
            className="w-full"
          />
        ) : (
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <Button_Customize
              component={Link}
              to="/login"
              name={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FaSignInAlt />
                  Login
                </Box>
              }
              className="w-full bg-[#2463ea] text-white hover:bg-[#1a4fc7]"
            />
          </Link>

        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <CustomAppBar position="sticky">
        <Box sx={{ px: { xs: 2, lg: 1, xl: 20 }, py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Typography
                  variant="h6"
                  component="h1"
                  sx={{
                    fontFamily: 'serif',
                    fontStyle: 'italic',
                    fontWeight: 600,
                    color: '#2463ea',
                    fontSize: 32
                  }}
                >
                  Eventify
                </Typography>
              </motion.div>
            </Link>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3, minHeight: '64px' }}>
              {menuItems.map((item) => (
                <motion.div
                  key={item.text}
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Link to={item.path} style={{ textDecoration: 'none' }}>
                    <Typography sx={{
                      fontWeight: 600,
                      color: 'black',
                      '&:hover': { color: '#2463ea' }
                    }}>
                      {item.text}
                    </Typography>
                  </Link>
                </motion.div>
              ))}


              {user ? (
                <ClickAwayListener onClickAway={() => setShowLogout(false)}>
                  <Box sx={{ position: 'relative' }}>
                    <IconButton sx={{ p: 0 }} onClick={handleAvatarClick}>
                      <Avatar src={user?.photoURL || 'https://avatars.githubusercontent.com/u/86664820?v=4'} alt="User avatar" />
                    </IconButton>
                    {showLogout && (
                      <Paper sx={{
                        position: 'absolute',
                        right: 0,
                        top: '100%',
                        mt: 1,
                        p: 1,
                        zIndex: 10,
                        backgroundColor: 'white',
                        color: 'black',
                      }}>
                        <Button_Customize
                          onClick={handleLogout}
                          name="Logout"
                          className="w-full"
                          icon={<FaSignOutAlt />}
                        />
                      </Paper>
                    )}
                  </Box>
                </ClickAwayListener>
              ) : (
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <Button_Customize name="Login" className="bg-[#2463ea] text-white hover:bg-[#1a4fc7]" />
                </Link>
              )}
            </Box>

            <IconButton sx={{ display: { md: 'none' } }} onClick={toggleDrawer(true)} color="inherit">
              {isOpen ? <IoClose size={24} /> : <HiMenu size={24} />}
            </IconButton>
          </Box>
        </Box>
      </CustomAppBar>

      <Drawer anchor="right" open={isOpen} onClose={toggleDrawer(false)} sx={{ '& .MuiDrawer-paper': { boxSizing: 'border-box' }, display: { md: 'none' } }}>
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Navbar;
