import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Box,
  TextField,
  InputAdornment,
  Button,
  Chip,
  Pagination,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
} from '@mui/material';
import { Search, School, Star, StarBorder } from '@mui/icons-material';
import { useGetTutorsQuery } from '../../features/api/tutorApi';

const TutorListPage = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    subject: '',
    minRating: 0,
    sortBy: 'rating',
  });
  
  const { data: tutors, isLoading, isError, error } = useGetTutorsQuery({
    page,
    search: searchTerm,
    ...filters,
  });
  
  const navigate = useNavigate();
  
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); // Reset to first page on new search
  };
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value,
    }));
    setPage(1); // Reset to first page on filter change
  };
  
  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Mock subjects - in a real app, this would come from an API
  const subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Computer Science',
    'English',
    'History',
    'Geography',
  ];
  
  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>Loading tutors...</Typography>
      </Container>
    );
  }
  
  if (isError) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography color="error" variant="h6">
          Error loading tutors: {error?.data?.message || 'Something went wrong'}
        </Typography>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Find a Tutor
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Browse our expert tutors and find the perfect match for your learning needs.
        </Typography>
      </Box>
      
      {/* Search and Filters */}
      <Box sx={{ mb: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search tutors by name, subject, or expertise..."
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Subject</InputLabel>
              <Select
                name="subject"
                value={filters.subject}
                onChange={handleFilterChange}
                label="Subject"
              >
                <MenuItem value="">All Subjects</MenuItem>
                {subjects.map((subject) => (
                  <MenuItem key={subject} value={subject}>
                    {subject}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Minimum Rating</InputLabel>
              <Select
                name="minRating"
                value={filters.minRating}
                onChange={handleFilterChange}
                label="Minimum Rating"
              >
                <MenuItem value={0}>Any Rating</MenuItem>
                <MenuItem value={3}>3+ Stars</MenuItem>
                <MenuItem value={4}>4+ Stars</MenuItem>
                <MenuItem value={4.5}>4.5+ Stars</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Sort By</InputLabel>
              <Select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
                label="Sort By"
              >
                <MenuItem value="rating">Highest Rated</MenuItem>
                <MenuItem value="price_low">Price: Low to High</MenuItem>
                <MenuItem value="price_high">Price: High to Low</MenuItem>
                <MenuItem value="newest">Newest First</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} sm={2}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  subject: '',
                  minRating: 0,
                  sortBy: 'rating',
                });
              }}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </Box>
      
      {/* Tutor Grid */}
      {tutors?.data && tutors.data.length > 0 ? (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {tutors.data.map((tutor) => (
              <Grid item key={tutor._id} xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardActionArea 
                    onClick={() => navigate(`/tutors/${tutor._id}`)}
                    sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={tutor.profileImage || '/default-avatar.png'}
                      alt={tutor.name}
                      sx={{ width: '100%', objectFit: 'cover' }}
                    />
                    <CardContent sx={{ width: '100%' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="h6" component="div">
                          {tutor.name}
                        </Typography>
                        <Chip 
                          label={`$${tutor.hourlyRate}/hr`} 
                          color="primary" 
                          size="small" 
                          variant="outlined"
                        />
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Rating
                          value={tutor.rating || 0}
                          precision={0.5}
                          readOnly
                          size="small"
                          emptyIcon={<StarBorder fontSize="inherit" />}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                          {tutor.rating ? `(${tutor.reviewCount})` : 'No reviews'}
                        </Typography>
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <School fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                        {tutor.subjects?.join(', ') || 'No subjects listed'}
                      </Typography>
                      
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          minHeight: '4.5em',
                        }}
                      >
                        {tutor.bio || 'No bio available'}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                  <Box sx={{ p: 2, pt: 0, mt: 'auto' }}>
                    <Button 
                      fullWidth 
                      variant="contained"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/book/new/${tutor._id}`);
                      }}
                    >
                      Book Now
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          {/* Pagination */}
          {tutors?.totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={tutors.totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                showFirstButton
                showLastButton
              />
            </Box>
          )}
        </>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No tutors found matching your criteria.
          </Typography>
          <Button 
            variant="outlined" 
            sx={{ mt: 2 }}
            onClick={() => {
              setSearchTerm('');
              setFilters({
                subject: '',
                minRating: 0,
                sortBy: 'rating',
              });
            }}
          >
            Clear all filters
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default TutorListPage;
