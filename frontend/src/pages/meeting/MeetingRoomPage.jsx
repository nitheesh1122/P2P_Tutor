import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  Button,
  IconButton,
  TextField,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Chip,
  Divider,
  Drawer,
  AppBar,
  Toolbar,
  Fab,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Mic,
  MicOff,
  Videocam,
  VideocamOff,
  ScreenShare,
  StopScreenShare,
  Chat,
  Brush,
  Close,
  Send,
  ExitToApp,
  Settings,
  People
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';

const MeetingRoomPage = () => {
  const { meetingId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user } = useAuth();
  
  // State
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isWhiteboardOpen, setIsWhiteboardOpen] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [meetingInfo, setMeetingInfo] = useState(null);
  
  // Refs
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const chatEndRef = useRef(null);

  // Mock data - replace with actual API calls
  useEffect(() => {
    setTimeout(() => {
      setMeetingInfo({
        id: meetingId,
        title: 'Mathematics Tutoring Session',
        tutor: 'Dr. Sarah Johnson',
        student: 'Alex Chen',
        subject: 'Calculus',
        startTime: new Date().toISOString()
      });
      
      setParticipants([
        { id: '1', name: 'Dr. Sarah Johnson', role: 'tutor', isOnline: true },
        { id: '2', name: 'Alex Chen', role: 'student', isOnline: true }
      ]);
      
      setMessages([
        { id: '1', sender: 'Dr. Sarah Johnson', text: 'Hello Alex! Ready to start our calculus session?', timestamp: new Date().toISOString() },
        { id: '2', sender: 'Alex Chen', text: 'Hi Dr. Johnson! Yes, I\'m ready. I have some questions about integration.', timestamp: new Date().toISOString() }
      ]);
    }, 1000);
  }, [meetingId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      id: Date.now().toString(),
      sender: user?.name || 'You',
      text: chatMessage.trim(),
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setChatMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    // Here you would typically toggle the actual audio stream
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
    // Here you would typically toggle the actual video stream
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    // Here you would typically toggle screen sharing
  };

  const leaveMeeting = () => {
    if (window.confirm('Are you sure you want to leave the meeting?')) {
      navigate('/bookings');
    }
  };

  if (!meetingInfo) {
    return (
      <Container maxWidth="xl" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h6">
          Loading meeting...
        </Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Meeting Header */}
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" noWrap>
              {meetingInfo.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {meetingInfo.subject} • {meetingInfo.tutor} & {meetingInfo.student}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={() => setIsParticipantsOpen(true)}
              color="primary"
            >
              <People />
            </IconButton>
            
            <IconButton
              onClick={() => setIsChatOpen(true)}
              color="primary"
            >
              <Chat />
            </IconButton>
            
            <IconButton
              onClick={() => setIsWhiteboardOpen(true)}
              color="primary"
            >
              <Brush />
            </IconButton>
            
            <Button
              variant="contained"
              color="error"
              startIcon={<ExitToApp />}
              onClick={leaveMeeting}
            >
              Leave
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Video Area */}
        <Box sx={{ flexGrow: 1, position: 'relative', bgcolor: 'black' }}>
          {/* Remote Video (Main) */}
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            <Box
              ref={remoteVideoRef}
              sx={{
                width: '100%',
                height: '100%',
                bgcolor: 'grey.800',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}
            >
              <Typography variant="h6">
                {isVideoEnabled ? 'Remote Video Stream' : 'Video Off'}
              </Typography>
            </Box>
            
            {/* Local Video (Picture-in-Picture) */}
            <Box
              sx={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 200,
                height: 150,
                bgcolor: 'grey.700',
                borderRadius: 2,
                overflow: 'hidden',
                border: '2px solid white'
              }}
            >
              <Box
                ref={localVideoRef}
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}
              >
                <Typography variant="body2">
                  {isVideoEnabled ? 'Local Video' : 'Video Off'}
                </Typography>
              </Box>
            </Box>
            
            {/* Meeting Info Overlay */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                bgcolor: 'rgba(0,0,0,0.7)',
                color: 'white',
                p: 2,
                borderRadius: 2
              }}
            >
              <Typography variant="h6">
                {meetingInfo.title}
              </Typography>
              <Typography variant="body2">
                {meetingInfo.subject} • {meetingInfo.tutor} & {meetingInfo.student}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Side Panels */}
        {!isMobile && (
          <>
            {/* Chat Panel */}
            {isChatOpen && (
              <Paper
                sx={{
                  width: 350,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderLeft: 1,
                  borderColor: 'divider'
                }}
              >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                  <Typography variant="h6">Chat</Typography>
                </Box>
                
                <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                  <List>
                    {messages.map((message) => (
                      <ListItem key={message.id} sx={{ px: 0 }}>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                              <Typography variant="subtitle2" fontWeight="bold">
                                {message.sender}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(message.timestamp).toLocaleTimeString()}
                              </Typography>
                            </Box>
                          }
                          secondary={message.text}
                        />
                      </ListItem>
                    ))}
                    <div ref={chatEndRef} />
                  </List>
                </Box>
                
                <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Type a message..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                    />
                    <IconButton onClick={handleSendMessage} color="primary">
                      <Send />
                    </IconButton>
                  </Box>
                </Box>
              </Paper>
            )}

            {/* Whiteboard Panel */}
            {isWhiteboardOpen && (
              <Paper
                sx={{
                  width: 400,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderLeft: 1,
                  borderColor: 'divider'
                }}
              >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                  <Typography variant="h6">Whiteboard</Typography>
                </Box>
                
                <Box sx={{ flexGrow: 1, p: 2 }}>
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      bgcolor: 'white',
                      border: 1,
                      borderColor: 'grey.300',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'text.secondary'
                    }}
                  >
                    <Typography variant="body2">
                      Whiteboard functionality coming soon...
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            )}
          </>
        )}
      </Box>

      {/* Control Bar */}
      <Paper
        elevation={3}
        sx={{
          p: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2
        }}
      >
        <IconButton
          onClick={toggleAudio}
          color={isAudioEnabled ? 'primary' : 'error'}
          sx={{ bgcolor: isAudioEnabled ? 'primary.light' : 'error.light', color: 'white' }}
        >
          {isAudioEnabled ? <Mic /> : <MicOff />}
        </IconButton>
        
        <IconButton
          onClick={toggleVideo}
          color={isVideoEnabled ? 'primary' : 'error'}
          sx={{ bgcolor: isVideoEnabled ? 'primary.light' : 'error.light', color: 'white' }}
        >
          {isVideoEnabled ? <Videocam /> : <VideocamOff />}
        </IconButton>
        
        <IconButton
          onClick={toggleScreenShare}
          color={isScreenSharing ? 'secondary' : 'primary'}
          sx={{ bgcolor: isScreenSharing ? 'secondary.light' : 'primary.light', color: 'white' }}
        >
          {isScreenSharing ? <StopScreenShare /> : <ScreenShare />}
        </IconButton>
        
        <IconButton color="primary">
          <Settings />
        </IconButton>
      </Paper>

      {/* Mobile Drawers */}
      {isMobile && (
        <>
          {/* Chat Drawer */}
          <Drawer
            anchor="right"
            open={isChatOpen}
            onClose={() => setIsChatOpen(false)}
            PaperProps={{ sx: { width: '100%' } }}
          >
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6">Chat</Typography>
                <IconButton onClick={() => setIsChatOpen(false)}>
                  <Close />
                </IconButton>
              </Box>
              
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                <List>
                  {messages.map((message) => (
                    <ListItem key={message.id} sx={{ px: 0 }}>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            <Typography variant="subtitle2" fontWeight="bold">
                              {message.sender}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </Typography>
                          </Box>
                        }
                        secondary={message.text}
                      />
                    </ListItem>
                  ))}
                  <div ref={chatEndRef} />
                </List>
              </Box>
              
              <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Type a message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <IconButton onClick={handleSendMessage} color="primary">
                    <Send />
                  </IconButton>
                </Box>
              </Box>
            </Box>
          </Drawer>

          {/* Participants Drawer */}
          <Drawer
            anchor="left"
            open={isParticipantsOpen}
            onClose={() => setIsParticipantsOpen(false)}
            PaperProps={{ sx: { width: '100%' } }}
          >
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6">Participants</Typography>
                <IconButton onClick={() => setIsParticipantsOpen(false)}>
                  <Close />
                </IconButton>
              </Box>
              
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                <List>
                  {participants.map((participant) => (
                    <ListItem key={participant.id} sx={{ px: 0 }}>
                      <Avatar sx={{ mr: 2, bgcolor: participant.role === 'tutor' ? 'primary.main' : 'secondary.main' }}>
                        {participant.name.charAt(0)}
                      </Avatar>
                      <ListItemText
                        primary={participant.name}
                        secondary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip 
                              label={participant.role} 
                              size="small" 
                              color={participant.role === 'tutor' ? 'primary' : 'secondary'}
                            />
                            <Chip 
                              label={participant.isOnline ? 'Online' : 'Offline'} 
                              size="small" 
                              color={participant.isOnline ? 'success' : 'default'}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Box>
          </Drawer>
        </>
      )}

      {/* Floating Action Buttons for Mobile */}
      {isMobile && (
        <>
          <Fab
            color="primary"
            sx={{ position: 'fixed', bottom: 100, right: 16 }}
            onClick={() => setIsChatOpen(true)}
          >
            <Chat />
          </Fab>
          
          <Fab
            color="secondary"
            sx={{ position: 'fixed', bottom: 180, right: 16 }}
            onClick={() => setIsParticipantsOpen(true)}
          >
            <People />
          </Fab>
        </>
      )}
    </Box>
  );
};

export default MeetingRoomPage;
