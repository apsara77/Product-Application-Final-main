import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const UserNavbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6">User Dashboard</Typography>&nbsp;&nbsp;&nbsp;&nbsp;
        <Button color="inherit">Home</Button>
        <Link to="/profile">&nbsp;&nbsp;
        <Button color="inherit" sx={{ color: 'white' }}>Profile</Button>
        </Link>&nbsp;&nbsp;
        <Link to="/">
        <Button color="inherit" sx={{ color: 'white' }}>View</Button>
        </Link>&nbsp;&nbsp;
         <Link to="/cart">
        <Button color="inherit"  sx={{ color: 'white' }}>My Cart</Button>
        </Link>&nbsp;&nbsp;
        <Button color="inherit" onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}>Logout</Button>
      </Toolbar>
    </AppBar>

    
  );
};

export default UserNavbar;
