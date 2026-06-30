import axios from "axios";

const API = axios.create({
  // baseURL: "http://localhost:5000/api"
  baseURL: "http://65.2.74.118:5000/api",
  // baseURL: "http://13.207.43.35:5000/api",
});

export default API;