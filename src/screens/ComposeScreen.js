import React, { useState } from 'react';
import { TextField, Button, Container, Paper, Box, Typography, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


export default function ComposeScreen() {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [to, setTo] = useState('');
  const [file, setFile] = useState(null); // State to store the file
  const [loading, setLoading] = useState(false); // Loading state
  const navigate = useNavigate();

  // Fetch user email and token from localStorage
  const fromEmail = localStorage.getItem('email') || '';
  const authToken = localStorage.getItem('token') || '';

  const handleSendMessage = async () => {
    if (!authToken) {
      alert('You must be logged in to send a message.');
      navigate('/login');
      return;
    }
  
    if (!to || !subject || !body) {
      alert('Please fill in all fields.');
      return;
    }
  
    const formData = new FormData();
    formData.append('sender', fromEmail);
    formData.append('recipient', to); // Match backend field name
    formData.append('subject', subject);
    formData.append('body', body);
    formData.append('timestamp', new Date().toISOString()); // Add timestamp
    if (file) {
      formData.append('file', file);
    }
  
    try {
      setLoading(true); // Set loading state to true
  
      const response = await axios.post(
        'http://127.0.0.1:8000/api/send-message/', // Replace with your API endpoint
        formData,
        {
          headers: {
            Authorization: `Bearer ${authToken}`, // Add authentication token
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      console.log('Message sent:', response.data);
      navigate('/home'); // Redirect to the inbox after sending
    } catch (error) {
      console.error('Error sending message:', error); // Log the full error object
      if (error.response) {
        console.error('Error response:', error.response.data); // Log the error response data from the server
        alert(`Failed to send message: ${error.response.data.detail || error.response.data.message || error.message}`);
      } else {
        console.error('Error message:', error.message); // If there's no response, log the message
        alert('Failed to send message. Please try again later.');
      }
    } finally {
      setLoading(false); // Reset loading state after request
    }
  };
  

  const handleFileChange = (e) => {
    setFile(e.target.files[0]); // Save the selected file
  };

  return (
    <Container maxWidth="lg" sx={{ marginTop: 5 }}>
      <Paper elevation={3} sx={{ padding: 3 }}>
        <Typography variant="h6" gutterBottom>
          Compose Message
        </Typography>

        {/* From field (read-only) */}
        <TextField
          label="From"
          fullWidth
          variant="outlined"
          margin="normal"
          value={fromEmail}
          InputProps={{
            readOnly: true,
          }}
        />

        {/* To field */}
        <TextField
          label="To"
          fullWidth
          variant="outlined"
          margin="normal"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        {/* Subject field */}
        <TextField
          label="Subject"
          fullWidth
          variant="outlined"
          margin="normal"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        {/* Message field */}
        <TextField
          label="Message"
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          margin="normal"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        {/* File attachment */}
        <Box sx={{ marginTop: 2 }}>
          <Button variant="outlined" component="label">
            Attach File
            <input type="file" hidden onChange={handleFileChange} />
          </Button>
          {file && <Typography variant="body2" sx={{ marginTop: 1 }}>{file.name}</Typography>}
        </Box>

        {/* Send button with loading indicator */}
        <Box sx={{ textAlign: 'right', marginTop: 3 }}>
          <Button 
            variant="contained" 
            color="primary" 
            onClick={handleSendMessage} 
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Send'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
