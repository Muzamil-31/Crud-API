import axios from "axios";

const API_URL = "http://localhost:3000/users";

// Read users
export async function getUsers() {
  const response = await axios.get(API_URL);
  return response.data;
}

// Create user
export async function addUser(user) {
  const response = await axios.post(API_URL, user);
  return response.data;
}

// Update user
export async function updateUser(id, user) {
  const response = await axios.put(`${API_URL}/${id}`, user);
  return response.data;
}

// Delete user
export async function deleteUser(id) {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
}