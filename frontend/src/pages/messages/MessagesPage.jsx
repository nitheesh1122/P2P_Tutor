import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { Send, Person, Message as MessageIcon } from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';

const MessagesPage = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Mock data - replace with actual API calls
  useEffect(() => {
    setTimeout(() => {
      const mockConversations = [
        {
          id: '1',
          participant: { name: 'Dr. Smith', role: 'tutor', subject: 'Mathematics' },
          lastMessage: 'Great! See you tomorrow at 10 AM.',
          lastMessageTime: '2024-01-14T15:30:00Z',
          unreadCount: 2
        },
        {
          id: '2',
          participant: { name: 'Prof. Johnson', role: 'tutor', subject: 'Physics' },
          lastMessage: 'The session went really well today.',
          lastMessageTime: '2024-01-14T12:00:00Z',
          unreadCount: 0
        },
        {
          id: '3',
          participant: { name: 'Ms. Williams', role: 'tutor', subject: 'English' },
          lastMessage: 'Can we reschedule for next week?',
          lastMessageTime: '2024-01-13T18:45:00Z',
          unreadCount: 1
        }
      ];
      setConversations(mockConversations);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      // Load messages for selected conversation
      const mockMessages = [
        {
          id: '1',
          text: 'Hi! I have a question about calculus.',
          senderId: user?.id || 'student',
          timestamp: '2024-01-14T14:00:00Z'
        },
        {
          id: '2',
          text: 'Sure! What specific topic are you struggling with?',
          senderId: 'tutor',
          timestamp: '2024-01-14T14:05:00Z'
        },
        {
          id: '3',
          text: 'Integration by parts. I keep getting confused with the formula.',
          senderId: user?.id || 'student',
          timestamp: '2024-01-14T14:10:00Z'
        },
        {
          id: '4',
          text: 'Great! See you tomorrow at 10 AM.',
          senderId: 'tutor',
          timestamp: '2024-01-14T15:30:00Z'
        }
      ];
      setMessages(mockMessages);
    }
  }, [selectedConversation, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: Date.now().toString(),
      text: newMessage.trim(),
      senderId: user?.id || 'student',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Update last message in conversation
    setConversations(prev => 
      prev.map(conv => 
        conv.id === selectedConversation.id 
          ? { ...conv, lastMessage: message.text, lastMessageTime: message.timestamp }
          : conv
      )
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading messages...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Messages
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Stay connected with your tutors and students.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ height: '70vh' }}>
        {/* Conversations List */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ height: '100%', overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="h6">Conversations</Typography>
            </Box>
            <List sx={{ height: 'calc(100% - 70px)', overflow: 'auto' }}>
              {conversations.map((conversation) => (
                <ListItem
                  key={conversation.id}
                  button
                  selected={selectedConversation?.id === conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  sx={{
                    borderBottom: 1,
                    borderColor: 'divider',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: conversation.participant.role === 'tutor' ? 'primary.main' : 'secondary.main' }}>
                      {conversation.participant.name.charAt(0)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {conversation.participant.name}
                        </Typography>
                        {conversation.unreadCount > 0 && (
                          <Chip 
                            label={conversation.unreadCount} 
                            size="small" 
                            color="primary"
                            sx={{ minWidth: 20, height: 20 }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {conversation.participant.subject}
                        </Typography>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            display: 'block',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: 200
                          }}
                        >
                          {conversation.lastMessage}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {formatTime(conversation.lastMessageTime)}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Chat Area */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: selectedConversation.participant.role === 'tutor' ? 'primary.main' : 'secondary.main' }}>
                      {selectedConversation.participant.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6">
                        {selectedConversation.participant.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {selectedConversation.participant.subject}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Messages */}
                <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                  {messages.map((message, index) => {
                    const isOwnMessage = message.senderId === user?.id;
                    const showDate = index === 0 || 
                      formatDate(message.timestamp) !== formatDate(messages[index - 1]?.timestamp);

                    return (
                      <Box key={message.id}>
                        {showDate && (
                          <Box sx={{ textAlign: 'center', my: 2 }}>
                            <Chip 
                              label={formatDate(message.timestamp)} 
                              size="small" 
                              variant="outlined"
                            />
                          </Box>
                        )}
                        <Box sx={{ 
                          display: 'flex', 
                          justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
                          mb: 1
                        }}>
                          <Box sx={{
                            maxWidth: '70%',
                            bgcolor: isOwnMessage ? 'primary.main' : 'grey.100',
                            color: isOwnMessage ? 'white' : 'text.primary',
                            p: 2,
                            borderRadius: 2,
                            position: 'relative'
                          }}>
                            <Typography variant="body2">
                              {message.text}
                            </Typography>
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                display: 'block', 
                                mt: 0.5,
                                color: isOwnMessage ? 'rgba(255,255,255,0.7)' : 'text.secondary'
                              }}
                            >
                              {formatTime(message.timestamp)}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </Box>

                {/* Message Input */}
                <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      fullWidth
                      multiline
                      maxRows={4}
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      variant="outlined"
                      size="small"
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      sx={{ minWidth: 60 }}
                    >
                      <Send />
                    </Button>
                  </Box>
                </Box>
              </>
            ) : (
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                height: '100%',
                color: 'text.secondary'
              }}>
                <MessageIcon sx={{ fontSize: 64, mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Select a conversation
                </Typography>
                <Typography variant="body2">
                  Choose a conversation from the list to start messaging.
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default MessagesPage;
