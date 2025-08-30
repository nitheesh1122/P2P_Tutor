import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Alert,
  Snackbar,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Badge,
  Tooltip,
  Switch,
  FormControlLabel,
  LinearProgress,
  CircularProgress
} from '@mui/material';
import {
  People,
  BookOnline,
  Star,
  TrendingUp,
  Delete,
  Edit,
  CheckCircle,
  Cancel,
  Visibility,
  Analytics,
  Settings,
  Dashboard,
  School,
  VideoCall,
  Schedule,
  PersonAdd,
  AdminPanelSettings,
  Warning
} from '@mui/icons-material';

// Mock data for demonstration - replace with actual API calls
const mockStats = {
  totalUsers: 1247,
  totalTutors: 89,
  totalStudents: 1158,
  totalBookings: 2341,
  totalRevenue: 45678,
  pendingApprovals: 12,
  activeSessions: 23,
  monthlyGrowth: 15.4
};

const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'student',
    status: 'active',
    joinDate: '2024-01-15',
    lastActive: '2024-01-20'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'tutor',
    status: 'pending',
    subjects: ['Math', 'Physics'],
    hourlyRate: 45,
    joinDate: '2024-01-10',
    lastActive: '2024-01-19'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike@example.com',
    role: 'tutor',
    status: 'approved',
    subjects: ['Chemistry', 'Biology'],
    hourlyRate: 55,
    rating: 4.8,
    joinDate: '2024-01-05',
    lastActive: '2024-01-20'
  }
];

const mockBookings = [
  {
    id: 1,
    student: 'Alice Brown',
    tutor: 'Mike Johnson',
    subject: 'Chemistry',
    date: '2024-01-25',
    time: '14:00',
    status: 'confirmed',
    amount: 55
  },
  {
    id: 2,
    student: 'Bob Wilson',
    tutor: 'Sarah Davis',
    subject: 'Mathematics',
    date: '2024-01-26',
    time: '10:00',
    status: 'pending',
    amount: 40
  }
];

const mockAnalytics = {
  userGrowth: [120, 150, 180, 220, 280, 320, 380, 450, 520, 600, 680, 750],
  revenueGrowth: [5000, 6500, 8000, 9500, 12000, 14000, 16000, 18000, 20000, 22000, 24000, 26000],
  popularSubjects: [
    { subject: 'Mathematics', bookings: 156, revenue: 7800 },
    { subject: 'Physics', bookings: 134, revenue: 6700 },
    { subject: 'Chemistry', bookings: 98, revenue: 4900 },
    { subject: 'English', bookings: 87, revenue: 4350 }
  ]
};

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AdminDashboardPage() {
  const [tabValue, setTabValue] = useState(0);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setEditDialogOpen(true);
  };

  const handleSaveUser = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSnackbar({
        open: true,
        message: 'User updated successfully!',
        severity: 'success'
      });
      setEditDialogOpen(false);
      setSelectedUser(null);
      setLoading(false);
    }, 1000);
  };

  const handleApproveTutor = (userId) => {
    setSnackbar({
      open: true,
      message: 'Tutor approved successfully!',
      severity: 'success'
    });
  };

  const handleRejectTutor = (userId) => {
    setSnackbar({
      open: true,
      message: 'Tutor rejected successfully!',
      severity: 'success'
    });
  };

  const handleDeleteUser = (userId) => {
    setSnackbar({
      open: true,
      message: 'User deleted successfully!',
      severity: 'success'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
      case 'approved':
        return 'success';
      case 'pending':
        return 'warning';
      case 'blocked':
        return 'error';
      default:
        return 'default';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return <AdminPanelSettings color="error" />;
      case 'tutor':
        return <School color="primary" />;
      case 'student':
        return <PersonAdd color="secondary" />;
      default:
        return <PersonAdd />;
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Dashboard color="primary" />
          Admin Dashboard
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Manage your platform, users, and monitor performance
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <People sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h4" gutterBottom>
                {mockStats.totalUsers.toLocaleString()}
              </Typography>
              <Typography color="text.secondary">Total Users</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <BookOnline sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h4" gutterBottom>
                {mockStats.totalBookings.toLocaleString()}
              </Typography>
              <Typography color="text.secondary">Total Bookings</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUp sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography variant="h4" gutterBottom>
                ${mockStats.totalRevenue.toLocaleString()}
              </Typography>
              <Typography color="text.secondary">Total Revenue</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Warning sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
              <Typography variant="h4" gutterBottom>
                {mockStats.pendingApprovals}
              </Typography>
              <Typography color="text.secondary">Pending Approvals</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content Tabs */}
      <Paper elevation={2} sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="admin tabs">
          <Tab icon={<People />} label="User Management" />
          <Tab icon={<BookOnline />} label="Booking Management" />
          <Tab icon={<Analytics />} label="Analytics" />
          <Tab icon={<Settings />} label="Platform Settings" />
        </Tabs>

        {/* User Management Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5">User Management</Typography>
            <Button variant="contained" startIcon={<PersonAdd />}>
              Add New User
            </Button>
          </Box>

          <TableContainer component={Paper} elevation={1}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>User</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Join Date</TableCell>
                  <TableCell>Last Active</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar>{user.name[0]}</Avatar>
                        <Box>
                          <Typography variant="subtitle2">{user.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {user.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getRoleIcon(user.role)}
                        <Chip label={user.role} size="small" />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={user.status}
                        color={getStatusColor(user.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{user.joinDate}</TableCell>
                    <TableCell>{user.lastActive}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton size="small">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit User">
                          <IconButton size="small" onClick={() => handleEditUser(user)}>
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        {user.role === 'tutor' && user.status === 'pending' && (
                          <>
                            <Tooltip title="Approve">
                              <IconButton size="small" color="success" onClick={() => handleApproveTutor(user.id)}>
                                <CheckCircle />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Reject">
                              <IconButton size="small" color="error" onClick={() => handleRejectTutor(user.id)}>
                                <Cancel />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                        <Tooltip title="Delete User">
                          <IconButton size="small" color="error" onClick={() => handleDeleteUser(user.id)}>
                            <Delete />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Booking Management Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5">Booking Management</Typography>
            <Button variant="contained" startIcon={<Schedule />}>
              View All Bookings
            </Button>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <TableContainer component={Paper} elevation={1}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell>Tutor</TableCell>
                      <TableCell>Subject</TableCell>
                      <TableCell>Date & Time</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>{booking.student}</TableCell>
                        <TableCell>{booking.tutor}</TableCell>
                        <TableCell>{booking.subject}</TableCell>
                        <TableCell>
                          {booking.date} at {booking.time}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={booking.status}
                            color={getStatusColor(booking.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>${booking.amount}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card elevation={1}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Quick Actions
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          <VideoCall />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary="Active Sessions"
                        secondary={`${mockStats.activeSessions} ongoing`}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'warning.main' }}>
                          <Schedule />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary="Pending Bookings"
                        secondary="12 awaiting confirmation"
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Analytics Tab */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h5" gutterBottom>Platform Analytics</Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card elevation={1}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Popular Subjects</Typography>
                  {mockAnalytics.popularSubjects.map((subject, index) => (
                    <Box key={index} sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">{subject.subject}</Typography>
                        <Typography variant="body2" color="primary">
                          ${subject.revenue}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(subject.bookings / 156) * 100}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {subject.bookings} bookings
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card elevation={1}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Platform Growth</Typography>
                  <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="h3" color="success.main">
                      +{mockStats.monthlyGrowth}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Monthly user growth
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h6">{mockStats.totalTutors}</Typography>
                      <Typography variant="body2" color="text.secondary">Active Tutors</Typography>
                    </Box>
                    <Box>
                      <Typography variant="h6">{mockStats.totalStudents}</Typography>
                      <Typography variant="body2" color="text.secondary">Students</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Platform Settings Tab */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="h5" gutterBottom>Platform Settings</Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card elevation={1}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>General Settings</Typography>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Enable new user registrations"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Require tutor approval"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="Maintenance mode"
                  />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card elevation={1}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Security Settings</Typography>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Two-factor authentication"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Email verification required"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="Force password change"
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
      </Paper>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Name"
                    defaultValue={selectedUser.name}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email"
                    defaultValue={selectedUser.email}
                    variant="outlined"
                    type="email"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Role</InputLabel>
                    <Select defaultValue={selectedUser.role} label="Role">
                      <MenuItem value="student">Student</MenuItem>
                      <MenuItem value="tutor">Tutor</MenuItem>
                      <MenuItem value="admin">Admin</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select defaultValue={selectedUser.status} label="Status">
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="blocked">Blocked</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleSaveUser}
            variant="contained"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
