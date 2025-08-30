import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Divider,
  CircularProgress,
  Alert
} from '@mui/material';
import { Send, AttachFile } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { useGetMessagesQuery, useSendMessageMutation } from '../../features/api/messageApi';
import { io } from 'socket.io-client';

const ChatWindow = ({ bookingId, onClose }) => {
  const { userInfo } = useSelector((state) => state.auth);
  const [message, setMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const { data: messagesData, isLoading, error } = useGetMessagesQuery({ bookingId });
  const [sendMessage, { isLoading: sendingMessage }] = useSendMessageMutation();

  const messages = messagesData?.messages || [];

  // Socket.IO connection
  useEffect(() => {
    const newSocket = io('http://localhost:4000');
    setSocket(newSocket);

    // Join the booking room
    newSocket.emit('join_room', bookingId);

    // Listen for new messages
    newSocket.on('receive_message', (newMessage) => {
      // Handle new message (you might want to update the cache here)
      console.log('New message received:', newMessage);
    });

    // Listen for typing indicators
    newSocket.on('user_typing', (data) => {
      if (data.userId !== userInfo?.user?._id) {
        setTypingUsers(prev => [...prev.filter(u => u.userId !== data.userId), data]);
      }
    });

    newSocket.on('user_stop_typing', (data) => {
      setTypingUsers(prev => prev.filter(u => u.userId !== data.userId));
    });

    return () => {
      newSocket.disconnect();
    };
  }, [bookingId, userInfo?.user?._id]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle typing indicator
  const handleTyping = () => {
    if (socket) {
      socket.emit('typing_start', {
        bookingId,
        userId: userInfo?.user?._id,
        userName: userInfo?.user?.name
      });

      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set timeout to stop typing indicator
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing_stop', {
          bookingId,
          userId: userInfo?.user?._id
        });
      }, 1000);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim() || !userInfo?.user) return;

    try {
      // Find the other user in the booking
      const otherUser = messages.find(m => 
        m.senderId._id !== userInfo.user._id || m.receiverId._id !== userInfo.user._id
      );

      const receiverId = otherUser?.senderId._id === userInfo.user._id 
        ? otherUser.receiverId._id 
        : otherUser?.senderId._id;

      await sendMessage({
        receiverId,
        bookingId,
        content: message.trim(),
        messageType: 'text'
      }).unwrap();

      // Stop typing indicator
      if (socket) {
        socket.emit('typing_stop', {
          bookingId,
          userId: userInfo.user._id
        });
      }

      setMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        Failed to load messages: {error.data?.message || 'Something went wrong'}
      </Alert>
    );
  }

  return (
    <Paper sx={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6">Chat</Typography>
        {typingUsers.length > 0 && (
          <Typography variant="caption" color="text.secondary">
            {typingUsers.map(u => u.userName).join(', ')} typing...
          </Typography>
        )}
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
        <List>
          {messages.map((msg, index) => (
            <React.Fragment key={msg._id}>
              <ListItem
                sx={{
                  flexDirection: 'column',
                  alignItems: msg.senderId._id === userInfo?.user?._id ? 'flex-end' : 'flex-start',
                  mb: 1
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    gap: 1,
                    maxWidth: '70%'
                  }}
                >
                  {msg.senderId._id !== userInfo?.user?._id && (
                    <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                      {msg.senderId.name.charAt(0)}
                    </Avatar>
                  )}
                  <Paper
                    sx={{
                      p: 1.5,
                      backgroundColor: msg.senderId._id === userInfo?.user?._id 
                        ? 'primary.main' 
                        : 'grey.100',
                      color: msg.senderId._id === userInfo?.user?._id 
                        ? 'white' 
                        : 'text.primary',
                      borderRadius: 2,
                      maxWidth: '100%'
                    }}
                  >
                    <Typography variant="body2">{msg.content}</Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        opacity: 0.7,
                        display: 'block',
                        mt: 0.5
                      }}
                    >
                      {formatTime(msg.createdAt)}
                    </Typography>
                  </Paper>
                  {msg.senderId._id === userInfo?.user?._id && (
                    <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                      {msg.senderId.name.charAt(0)}
                    </Avatar>
                  )}
                </Box>
              </ListItem>
              {index < messages.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
        <div ref={messagesEndRef} />
      </Box>

      {/* Message Input */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton size="small">
            <AttachFile />
          </IconButton>
          <TextField
            fullWidth
            multiline
            maxRows={3}
            placeholder="Type a message..."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              handleTyping();
            }}
            onKeyPress={handleKeyPress}
            disabled={sendingMessage}
            size="small"
          />
          <IconButton
            color="primary"
            onClick={handleSendMessage}
            disabled={!message.trim() || sendingMessage}
          >
            {sendingMessage ? <CircularProgress size={20} /> : <Send />}
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
};

export default ChatWindow;
