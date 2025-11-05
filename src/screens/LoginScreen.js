import React, { useState } from 'react';
import { TextField, Button, Container, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import * as SecureStore from 'expo-secure-store'; // Secure storage for tokens (optional, if needed)
import axios from 'axios';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle login
  const handleLogin = async () => {
    setLoading(true);
    try {
      const payload = {
        email,
        password,
      };

      // Perform login API request
      const response = await axios.post('http://127.0.0.1:8000/api/login/', payload);

      if (response.status === 200) {
        const token = response.data.token; // Assuming the token is returned

        // Store token securely for React Native or in localStorage for Web
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', token);
          localStorage.setItem('email', email);
        } else {
          await SecureStore.setItemAsync('authToken', token);
        }

        navigate('/home');

      } else {
        setLoading(false);
        console.error('Login failed:', response.data);
        alert('Invalid credentials. Please try again.');
      }
    } catch (error) {
      setLoading(false);
      console.error('Error logging in:', error.response || error.message);
      alert('An error occurred during login. Please try again.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ marginTop: 5 }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h5" gutterBottom>
          Sign In
        </Typography>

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

        {/* Submit button */}
        <Box sx={{ textAlign: 'right', marginTop: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleLogin}
            disabled={loading}
            sx={{ width: '100%' }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Log In'}
          </Button>
        </Box>

        <Typography variant="h8" gutterBottom>
          Don't have an account?
        </Typography>

        <Box sx={{ textAlign: 'right', marginTop: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/signup')}
            disabled={loading}
            sx={{ width: '100%' }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign UP'}
          </Button>
        </Box>

        {/* Forgot password link */}
        <Box sx={{ marginTop: 2, textAlign: 'center' }}>
          <Button variant="text" color="primary">
            Forgot password?
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
