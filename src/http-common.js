import axios from "axios";

export default axios.create({
  baseURL: `${process.env.BACKEND_URL}/api/todos`,
  headers: {
    "Content-Type": "application/json"
  }
});

