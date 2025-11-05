import React, { useState, useEffect } from 'react';
import { Container, Paper, Typography, Box, Button } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { getRequest } from './api'; // Your API function

export default function MessageDetailScreen() {
  const { id } = useParams(); // Get message ID from URL
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await getRequest(`messages/${id}`);
        setMessage(response);
      } catch (error) {
        console.error('Error fetching message:', error);
      }
    };

    fetchMessage();
  }, [id]);

  if (!message) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="lg" sx={{ marginTop: 5 }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h6" gutterBottom>
          {message.subject}
        </Typography>

        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
          From: {message.sender}
        </Typography>

        <Typography variant="body2" sx={{ marginTop: 2 }}>
          {message.body}
        </Typography>

        <Box sx={{ marginTop: 3, display: 'flex', justifyContent: 'space-between' }}>
          <Button variant="contained" color="primary" onClick={() => navigate('/compose')}>
            Reply
          </Button>
          <Button variant="outlined" color="error">
            Delete
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
