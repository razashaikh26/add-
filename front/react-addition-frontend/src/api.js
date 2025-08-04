import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000",   // adjust if the backend runs elsewhere
  headers: { "Content-Type": "application/json" }
});
