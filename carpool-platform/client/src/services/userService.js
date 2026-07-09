const API_URL = 'http://localhost:5000/api/users/';

const verifyDriver = async (driverData, token) => {
  const response = await fetch(API_URL + 'verify-driver', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(driverData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Verification failed');
  }

  return data;
};

const userService = {
  verifyDriver,
};

export default userService;
