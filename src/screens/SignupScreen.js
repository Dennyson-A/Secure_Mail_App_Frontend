import React, { useState } from 'react';
import { TextField, Button, Container, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginScreen() {
  const [username, setUsername]=useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    setLoading(true);
    try {
        // Prepare payload
        const payload = {
            username,
            password,
            email,
        };

        // Perform signup API request
        const response = await axios.post('http://127.0.0.1:8000/api/register/', payload);

        if (response.status === 201) {  
            // Store token securely
            // await SecureStore.setItemAsync('authToken', response.data.token);
            // localStorage.setItem('token', response.data.token);
            alert('Signup Successfull');

            setLoading(false);

            // Navigate to Login page
            navigate('/'); 
        } else {
            setLoading(false);
            console.error('Signup failed:', response.data);
            alert('Signup failed. Please try again.');
        }
    } catch (error) {
        setLoading(false);
        console.error('Error signing up:', error.response || error);
        alert('An error occurred during signup. Please try again.');
    }
};

  return (
    <Container maxWidth="sm" sx={{ marginTop: 5 }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h5" gutterBottom>
          Sign Up
        </Typography>

        {/* Username field */}
        <TextField
          label="Username"
          fullWidth
          variant="outlined"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Email field */}
        <TextField
          label="Email"
          fullWidth
          variant="outlined"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password field */}
        <TextField
          label="Password"
          fullWidth
          variant="outlined"
          margin="normal"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />


        <Box sx={{ textAlign: 'right', marginTop: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSignup}
            disabled={loading}
            sx={{ width: '100%' }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign UP'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
