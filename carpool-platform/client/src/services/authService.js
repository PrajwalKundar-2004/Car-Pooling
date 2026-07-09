const API_URL = 'http://localhost:5000/api/auth/';

// Register user
const register = async (userData) => {
  const response = await fetch(API_URL + 'register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Login user
const login = async (userData) => {
  const response = await fetch(API_URL + 'login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Login Admin (using cookies)
const adminLogin = async (credentialsData) => {
  const response = await fetch('http://localhost:5000/api/admin/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentialsData),
    credentials: 'include', // THIS IS CRUCIAL FOR SECURE COOKIES
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Admin login failed');
  }

  return data;
};

// Logout Admin
const adminLogout = async () => {
  const response = await fetch('http://localhost:5000/api/admin/logout', {
    method: 'POST',
    credentials: 'include',
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Admin logout failed');
  }

  return data;
};

const getAllUsers = async (token) => {
  const response = await fetch('http://localhost:5000/api/users/all', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}` // Though admin might use cookies, sending token is safe if stored
    },
    credentials: 'include',
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch users');
  }

  return data;
};

const authService = {
  register,
  login,
  adminLogin,
  adminLogout,
  getAllUsers
};

export default authService;
