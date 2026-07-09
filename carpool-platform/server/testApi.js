const axios = require('axios');

async function runTest() {
  try {
    const email = `test${Date.now()}@test.com`;
    const regRes = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Test User',
      email: email,
      password: 'password123',
      role: 'passenger',
      phoneNumber: '9999999999'
    });
    
    const token = regRes.data.token;

    try {
      const verifyRes = await axios.post('http://localhost:5000/api/users/verify-driver', {
        drivingLicense: 'KA0120230001234',
        carModel: 'Toyota Swift',
        carRegistrationNumber: 'KA19AB1234'
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log('Success:', verifyRes.data);
    } catch (err) {
      console.log('Verify Error Status:', err.response?.status);
      console.log('Verify Error Data:', err.response?.data);
    }
  } catch (error) {
    console.error('Register Error Data:', error.response?.data);
  }
}

runTest();
