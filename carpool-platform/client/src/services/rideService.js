const API_URL = 'http://localhost:5000/api/rides/';

const createRide = async (rideData, token) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(rideData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to create ride');
  }

  return data;
};

const getAllRides = async (searchParams = {}) => {
  // Build query string
  const query = new URLSearchParams();
  if (searchParams.origin) query.append('origin', searchParams.origin);
  if (searchParams.destination) query.append('destination', searchParams.destination);
  if (searchParams.date) query.append('date', searchParams.date);

  const url = `${API_URL}?${query.toString()}`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch rides');
  }

  return data; // Array of rides
};

const bookRide = async (rideId, token) => {
  const response = await fetch(`${API_URL}${rideId}/book`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to book ride');
  }

  return data;
};

const getMyRides = async (token) => {
  const response = await fetch(`${API_URL}my-trips`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch your trips');
  }

  return data;
};

const cancelRide = async (rideId, token) => {
  const response = await fetch(`${API_URL}${rideId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to cancel ride');
  }

  return data;
};

const cancelBooking = async (rideId, token) => {
  const response = await fetch(`${API_URL}${rideId}/book`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to cancel booking');
  }

  return data;
};

const verifyTripCode = async (rideId, code, token) => {
  const response = await fetch(`${API_URL}${rideId}/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ code }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to verify trip code');
  }

  return data;
};

const processPayment = async (rideId, token) => {
  const response = await fetch(`${API_URL}${rideId}/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to process payment');
  }

  return data;
};

const rideService = {
  createRide,
  getAllRides,
  bookRide,
  getMyRides,
  cancelRide,
  cancelBooking,
  verifyTripCode,
  processPayment,
};

export default rideService;
