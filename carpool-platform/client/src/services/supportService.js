const API_URL = 'http://localhost:5000/api/support/';

const createTicket = async (ticketData, token) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(ticketData),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to create ticket');
  }
  return data;
};

const getMyTickets = async (token) => {
  const response = await fetch(`${API_URL}my-tickets`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch tickets');
  }
  return data;
};

const getAllTickets = async (token) => {
  const response = await fetch(`${API_URL}all`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    credentials: 'include', // Needed for Admin httpOnly cookies
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch all tickets');
  }
  return data;
};

const replyToTicket = async (ticketId, replyMessage, token) => {
  const response = await fetch(`${API_URL}${ticketId}/reply`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    credentials: 'include', // Needed for Admin httpOnly cookies
    body: JSON.stringify({ replyMessage }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to reply to ticket');
  }
  return data;
};

const supportService = {
  createTicket,
  getMyTickets,
  getAllTickets,
  replyToTicket,
};

export default supportService;
