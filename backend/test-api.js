const axios = require('axios');

const BASE_URL = 'http://localhost:4000/api';

async function testAPI() {
  try {
    console.log('Testing API endpoints...\n');

    // Test getting tutors
    console.log('1. Testing GET /users/tutors');
    const tutorsResponse = await axios.get(`${BASE_URL}/users/tutors`);
    console.log('✅ Tutors endpoint working');
    console.log(`Found ${tutorsResponse.data.totalTutors} tutors`);
    console.log(`Total pages: ${tutorsResponse.data.totalPages}`);
    console.log(`First tutor: ${tutorsResponse.data.data[0]?.name || 'No tutors found'}\n`);

    // Test getting a specific tutor
    if (tutorsResponse.data.data.length > 0) {
      const firstTutorId = tutorsResponse.data.data[0]._id;
      console.log('2. Testing GET /users/tutors/:id');
      const tutorResponse = await axios.get(`${BASE_URL}/users/tutors/${firstTutorId}`);
      console.log('✅ Single tutor endpoint working');
      console.log(`Tutor name: ${tutorResponse.data.name}`);
      console.log(`Subjects: ${tutorResponse.data.subjects.join(', ')}\n`);
    }

    // Test search functionality
    console.log('3. Testing search functionality');
    const searchResponse = await axios.get(`${BASE_URL}/users/tutors?search=Mathematics`);
    console.log('✅ Search endpoint working');
    console.log(`Found ${searchResponse.data.totalTutors} tutors matching "Mathematics"\n`);

    // Test filtering by subject
    console.log('4. Testing subject filter');
    const filterResponse = await axios.get(`${BASE_URL}/users/tutors?subject=Computer Science`);
    console.log('✅ Subject filter working');
    console.log(`Found ${filterResponse.data.totalTutors} tutors in Computer Science\n`);

    console.log('🎉 All API tests passed!');

  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
}

testAPI();
