import axios from "axios";

const API = axios.create({
  baseURL: "http://13.207.43.35:5000/api",
});

export default API;