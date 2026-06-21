import axios from "axios";

const API = axios.create({
//   baseURL: "http://localhost:5000/api",
 baseURL: "http://13.233.244.164:5000/api",
});

export default API;