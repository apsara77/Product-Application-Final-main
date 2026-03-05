import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const View = () => {
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")); // ✅ Add this line

  useEffect(() => {
    axios.get("http://localhost:3004/view")
      .then((res) => {
        console.log(res.data);
        setProduct(res.data);
      });
  }, []);

  const deleteProduct = (id) => {
    axios.delete("http://localhost:3004/delete/" + id)
      .then((res) => {
        alert(res.data.message);
        window.location.reload();
      });
  };

  const updateProduct = (val) => {
    navigate("/add", { state: { val } });
  };

  const addProduct = (productId) => {
    if (!user || !user.id) {
      alert("Please login first");
      return;
    }

    axios.post("http://localhost:3004/cart", {
      userId: user.id,
      productId: productId
    }).then((res) => {
      alert(res.data.message);
      navigate("/cart"); // Optional: redirect to cart
    });
  };

  return (
    <div style={{ padding: '80px' }}>
      <Grid container spacing={2}>
        {product.map((val) => (
          <Grid item xs={12} md={4} sm={6} key={val._id}>
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia sx={{ height: 140 }} image={val.Image} />
              <CardContent>
                <Typography gutterBottom variant="h5">{val.Pname}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{val.Disc}</Typography>
              </CardContent>
              <CardActions>
                {user?.userType === "admin" ? (
                  <>
                    <Button size="small" variant='contained' color='error' onClick={() => deleteProduct(val._id)}>Delete</Button>
                    <Button size="small" variant='contained' color='success' onClick={() => updateProduct(val)}>Update</Button>
                  </>
                ) : (
                  <>
                    <Button size="small" variant='contained' color='warning' onClick={() => addProduct(val._id)}>Add To Cart</Button>
                    <Button size="small" variant='contained' color='primary'>Share</Button>
                  </>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

    </div>
  );
};

export default View;
