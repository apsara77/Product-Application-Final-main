import React from 'react'
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';


const Adminnav = () => {
  return (
    <div>
         <AppBar>
            <Toolbar>
                <Typography variant='h4'>Admin</Typography>&nbsp; &nbsp;&nbsp;
                <Link to="/add">
                <Button variant='contained' color='secondary'>Add</Button>
                </Link> &nbsp;&nbsp;

                <Link to="/">
                <Button variant='contained' color='secondary'>View</Button>
                </Link> &nbsp;&nbsp;
        <Button variant='contained' color="warning" onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}>Logout</Button>
            </Toolbar>
        </AppBar>&nbsp;
        &nbsp;
        &nbsp;
    </div>
  )
}

export default Adminnav