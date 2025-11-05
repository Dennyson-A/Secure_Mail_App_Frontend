import React, { useState, useEffect } from 'react';
import { 
  Button, Typography, List, ListItem, ListItemText, 
  Container, Paper, Box, Divider, IconButton, CircularProgress, Alert 
} from '@mui/material';
import * as SecureStore from 'expo-secure-store'; 
import { useNavigate } from 'react-router-dom'; 
import { Inbox, ChevronLeft, ChevronRight, Refresh } from '@mui/icons-material';
import axios from 'axios';

export default function HomeScreen() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1); // Pagination state
  const navigate = useNavigate();

  // Fetch messages from API
  const fetchMessages = async () => {
    setLoading(true);
    setError(null); // Clear previous errors
    try {
      const token = await localStorage.getItem('token'); // Use getItemAsync
      if (!token) {
        setError('No auth token found.');
        return;
      }

      const response = await axios.get('http://127.0.0.1:8000/api/messages/', {
        headers: {
          Authorization: `Bearer ${token}` // Pass the token in the Authorization header
        }
      });

      setMessages(response.data); // Use response.data as that's the response body
    } catch (error) {
      console.error('Error fetching messages:', error);
      setError('Failed to load messages. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch messages on component mount or when `page` changes
  useEffect(() => {
    fetchMessages();
  }, [page]);

  return (
    <Container maxWidth="lg" sx={{ marginTop: 5 }}>
      <Paper elevation={3} sx={{ padding: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <IconButton onClick={() => navigate('/compose')} color="primary">
            <Inbox />
          </IconButton>
          <Typography variant="h6">Inbox</Typography>
          <Box>
            <IconButton onClick={() => setPage((prev) => Math.max(prev - 1, 1))}>
              <ChevronLeft />
            </IconButton>
            <IconButton onClick={() => setPage((prev) => prev + 1)}>
              <ChevronRight />
            </IconButton>
            <IconButton onClick={fetchMessages} color="primary">
              <Refresh />
            </IconButton>
          </Box>
        </Box>
        <Divider sx={{ marginY: 2 }} />

        {/* Show loading spinner */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', marginY: 2 }}>
            <CircularProgress />
          </Box>
        )}

        {/* Show error message */}
        {error && (
          <Alert severity="error" sx={{ marginY: 2 }}>
            {error}
          </Alert>
        )}

        {/* List messages */}
        <List>
          {messages.length > 0 ? (
            messages.map((item) => (
              <ListItem 
                key={item.id} 
                sx={{ borderBottom: '1px solid #ddd' }} 
                onClick={() => navigate(`/message/${item.id}`)}
              >
                <Paper sx={{ padding: 2, width: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        {item.subject}
                      </Typography>
                      {/* Display sender's email */}
                      <Typography variant="body2" color="text.secondary">
                        From: {item.sender}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.body.length > 100 ? `${item.body.slice(0, 100)}...` : item.body}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(item.timestamp).toLocaleDateString()} {/* Corrected key for timestamp */}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </ListItem>
            ))
          ) : (
            !loading && (
              <Typography variant="body2" color="text.secondary" textAlign="center">
                No messages to display.
              </Typography>
            )
          )}
        </List>

        {/* Compose button */}
        <Box sx={{ textAlign: 'center', marginTop: 3 }}>
          <Button variant="contained" color="primary" onClick={() => navigate('/compose')} sx={{ width: '100%' }}>
            Compose Message
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
